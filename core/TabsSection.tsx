import { useState, type CSSProperties, type ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  SiteStyle,
  TabsBlock,
  TabsElementId,
  TabsItem,
  TabsTextId,
} from './types';
import './tabs.css';

export type TabsItemField = 'title' | 'text';

export interface TabsSlots {
  renderText?: (id: TabsTextId, className: string) => ReactNode;
  renderItemField?: (
    item: TabsItem,
    field: TabsItemField,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: TabsElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
  activeTabId?: string;
  onSelectTab?: (itemId: string) => void;
}

interface Props extends TabsSlots {
  block: TabsBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function TabsSection({
  block,
  renderText,
  renderItemField,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
  activeTabId: controlledActiveId,
  onSelectTab,
}: Props) {
  const [internalActiveId, setInternalActiveId] = useState<string>(
    block.items[0]?.id ?? '',
  );

  const requestedId = controlledActiveId ?? internalActiveId;
  const activeItem =
    block.items.find((item) => item.id === requestedId) ?? block.items[0] ?? null;
  const activeId = activeItem?.id ?? '';

  const handleSelectTab = (itemId: string) => {
    setInternalActiveId(itemId);
    onSelectTab?.(itemId);
  };

  const text =
    renderText ??
    ((id: TabsTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((item: TabsItem, field: TabsItemField, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: TabsElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
      const o = block.offsets[id];
      const s = block.sizes[id];
      const boxStyle: CSSProperties | undefined =
        o || s
          ? {
              ...(o ? { transform: `translate(${o.x}px, ${o.y}px)` } : {}),
              ...(s ? { width: `${s.width}px`, height: `${s.height}px` } : {}),
            }
          : undefined;
      return (
        <div className="tb-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="tb-item-box"
            data-full={extra?.fullWidth ? 'true' : undefined}
            style={boxStyle}
          >
            {node}
          </div>
        </div>
      );
    });

  const baseVars = siteStyle
    ? (buildSiteStyleVars(siteStyle) as Record<string, string | number>)
    : {};
  const customAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';
  const sectionStyle: CSSProperties | undefined =
    Object.keys(baseVars).length > 0 || customAccent
      ? ({
          ...baseVars,
          ...(customAccent
            ? {
                '--tb-accent-override': customAccent,
                '--tb-accent-fg-override': '#ffffff',
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;

  return (
    <section
      className="tb-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="tabs"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-show-image={block.showImage ? 'true' : 'false'}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="tb-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="tb-wrap">
        <div className="tb-inner">
          {showTitle && (
            <div className="tb-head">
              {slot('title', text('title', 'tb-title'), { fullWidth: true })}
            </div>
          )}

          {block.items.length > 0 &&
            slot(
              'tabs',
              <div className="tb-container">
                <div className="tb-list" role="tablist" aria-label="Вкладки">
                  {block.items.map((item, idx) => {
                    const isActive = item.id === activeId;
                    const labelText = item.label.trim() || `Вкладка ${idx + 1}`;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        className="tb-tab"
                        data-tb-tab={item.id}
                        data-active={isActive ? 'true' : undefined}
                        aria-selected={isActive}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectTab(item.id);
                        }}
                      >
                        {labelText}
                      </button>
                    );
                  })}
                </div>

                <div className="tb-panels">
                  {block.items.map((item) => {
                    const isActive = item.id === activeId;
                    const placeholderText = item.imagePlaceholder.trim() || 'иллюстрация';
                    return (
                      <div
                        key={item.id}
                        role="tabpanel"
                        className="tb-panel"
                        data-tb-panel={item.id}
                        data-active={isActive ? 'true' : undefined}
                        data-has-image={block.showImage ? 'true' : 'false'}
                      >
                        <div className="tb-text-col">
                          {itemField(item, 'title', 'tb-item-title')}
                          {itemField(item, 'text', 'tb-item-text')}
                        </div>

                        {block.showImage && (
                          <div className="tb-media" data-site-rect>
                            {item.image ? (
                              <img
                                className="tb-img"
                                src={item.image}
                                alt={placeholderText}
                              />
                            ) : (
                              <div className="tb-ph">
                                <span className="tb-ph-badge">{placeholderText}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>,
              { fullWidth: true },
            )}
        </div>
      </div>
    </section>
  );
}
