import type { CSSProperties, ReactNode } from 'react';
import {
  Award,
  Check,
  EyeOff,
  GraduationCap,
  Rocket,
  Shield,
  Star,
  Trophy,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import type {
  MeritsBlock,
  MeritsElementId,
  MeritsIconId,
  MeritsItem,
  MeritsTextId,
  SiteStyle,
} from './types';
import './merits.css';

export const MERITS_ICON_COMPONENTS: Record<MeritsIconId, LucideIcon> = {
  award: Award,
  shield: Shield,
  trophy: Trophy,
  star: Star,
  zap: Zap,
  check: Check,
  rocket: Rocket,
  cap: GraduationCap,
};

export interface MeritsSlots {
  renderText?: (id: MeritsTextId, className: string) => ReactNode;
  renderItemField?: (
    item: MeritsItem,
    field: 'heading' | 'text',
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: MeritsElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean; align?: 'left' | 'center' },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
  editingKey?: string | null;
}

interface Props extends MeritsSlots {
  block: MeritsBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function MeritsSection({
  block,
  renderText,
  renderItemField,
  renderElement,
  toolbar,
  siteStyle,
  editingKey,
}: Props) {
  const text =
    renderText ??
    ((id: MeritsTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((merit: MeritsItem, field: 'heading' | 'text', className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: merit[field] }} />
    ));

  const element =
    renderElement ??
    ((
      id: MeritsElementId,
      node: ReactNode,
      extra?: { fullWidth?: boolean; align?: 'left' | 'center' },
    ) => {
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
        <div
          className="merits-item-slot"
          data-cv-el={id}
          data-align={extra?.align ?? 'left'}
          data-resized={s ? 'true' : undefined}
        >
          <div
            className="merits-item-box"
            data-full={extra?.fullWidth ? 'true' : undefined}
            style={boxStyle}
          >
            {node}
          </div>
        </div>
      );
    });

  const baseVars = siteStyle ? (buildSiteStyleVars(siteStyle) as Record<string, string>) : {};
  const customAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';

  const sectionStyle: CSSProperties | undefined =
    customAccent || siteStyle
      ? ({
          ...baseVars,
          ...(customAccent
            ? {
                '--merits-accent': customAccent,
                '--merits-accent-fg': getContrastColor(customAccent),
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const isTopTitle = block.titlePosition === 'top';
  const titleAlign = isTopTitle ? 'center' : 'left';
  const showSubtitle =
    editingKey === 'subtitle' || stripHtmlText(block.content.subtitle).length > 0;
  const showLogosLabel =
    editingKey === 'logosLabel' || stripHtmlText(block.content.logosLabel).length > 0;
  const iconSize = block.cardStyle === 'tiles' ? 26 : 24;

  const listNode = block.items.length > 0 && (
    <div className="merits-list-wrap">
      {element(
        'list',
        <div className="merits-list">
          {block.items.map((merit) => {
            const Icon = MERITS_ICON_COMPONENTS[merit.icon] ?? Award;
            const hasHeading =
              editingKey === `merit:${merit.id}:heading` ||
              stripHtmlText(merit.heading).length > 0;
            const hasText =
              editingKey === `merit:${merit.id}:text` ||
              stripHtmlText(merit.text).length > 0;

            return (
              <div key={merit.id} className="merits-item">
                <div className="merits-item-icon" aria-hidden="true">
                  <Icon size={iconSize} strokeWidth={2} />
                </div>
                <div className="merits-item-body">
                  {hasHeading && itemField(merit, 'heading', 'merits-item-heading')}
                  {hasText &&
                    itemField(
                      merit,
                      'text',
                      hasHeading ? 'merits-item-text merits-item-text-sub' : 'merits-item-text',
                    )}
                </div>
              </div>
            );
          })}
        </div>,
        { fullWidth: true, align: 'left' },
      )}
    </div>
  );

  const logosNode = block.showLogos && (block.logos.length > 0 || showLogosLabel) && (
    <div className="merits-logos-wrap">
      {element(
        'logos',
        <div className="merits-logos-row">
          {showLogosLabel && (
            <div className="merits-logos-label-col">
              {text('logosLabel', 'merits-logos-label')}
            </div>
          )}
          <div className="merits-logos-list">
            {block.logos.map((logo) => (
              <div key={logo.id} className="merits-logo-card">
                {logo.image ? (
                  <img
                    src={logo.image}
                    alt={logo.name || 'Логотип компании'}
                    className="merits-logo-img"
                  />
                ) : (
                  <span className="merits-logo-name">{logo.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>,
        { fullWidth: true, align: 'left' },
      )}
    </div>
  );

  return (
    <section
      className="merits-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="merits"
      data-theme={block.theme ?? 'auto'}
      data-card-style={block.cardStyle}
      data-icon-style={block.iconStyle}
      data-title-pos={block.titlePosition}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="merits-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="merits-wrap">
        <div className="merits-inner">
          <div className="merits-main">
            <div className="merits-head">
              {element('title', text('title', 'merits-title'), { align: titleAlign })}
              {showSubtitle &&
                element('subtitle', text('subtitle', 'merits-subtitle'), { align: titleAlign })}
            </div>
            {listNode}
          </div>

          {logosNode}
        </div>
      </div>
    </section>
  );
}
