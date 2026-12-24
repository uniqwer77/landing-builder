import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, EyeOff } from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import type {
  FullImageBlock,
  FullImageElementId,
  FullImageTextId,
  SiteStyle,
} from './types';
import './fullImage.css';

export interface FullImageSlots {
  renderText?: (id: FullImageTextId, className: string) => ReactNode;
  renderElement?: (
    id: FullImageElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends FullImageSlots {
  block: FullImageBlock;
}

function hasVisibleHtml(html: string): boolean {
  return html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim().length > 0;
}

function SparkleIcon() {
  return (
    <svg
      className="fi-eyebrow-icon"
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7.5 1.875L8.4375 5L11.875 5.9375L8.4375 6.875L7.5 10L6.5625 6.875L3.125 5.9375L6.5625 5L7.5 1.875Z"
        fill="currentColor"
      />
      <path
        d="M11.875 9.375L12.3125 10.8125L13.75 11.25L12.3125 11.6875L11.875 13.125L11.4375 11.6875L10 11.25L11.4375 10.8125L11.875 9.375Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function FullImageSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: FullImageTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: FullImageElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
          className="fi-item-slot"
          data-cv-el={id}
          data-full={extra?.fullWidth ? 'true' : undefined}
          data-resized={s ? 'true' : undefined}
        >
          <div className="fi-item-box" style={boxStyle}>
            {node}
          </div>
        </div>
      );
    });

  const baseVars = siteStyle
    ? (buildSiteStyleVars(siteStyle) as Record<string, string | number>)
    : {};
  const sectionStyle: CSSProperties | undefined =
    Object.keys(baseVars).length > 0 ? (baseVars as CSSProperties) : undefined;

  const showEyebrow = hasVisibleHtml(block.content.eyebrow);
  const showTitle = editorMode || hasVisibleHtml(block.content.title);
  const showSubtitle = hasVisibleHtml(block.content.subtitle);
  const showButton = hasVisibleHtml(block.content.buttonText);

  const placeholderLabel = block.imagePlaceholder.trim() || 'фото-баннер · загрузите фото';

  const buttonNode = editorMode ? (
    <div className="fi-btn">
      {text('buttonText', 'fi-btn-text')}
      <ArrowRight size={18} strokeWidth={1.75} className="fi-btn-arrow" aria-hidden="true" />
    </div>
  ) : (
    <a href="#lead-form" className="fi-btn">
      {text('buttonText', 'fi-btn-text')}
      <ArrowRight size={18} strokeWidth={1.75} className="fi-btn-arrow" aria-hidden="true" />
    </a>
  );

  return (
    <section
      className="fi-block"
      data-block-id={block.id}
      data-block-type="fullImage"
      data-theme={block.theme ?? 'auto'}
      data-height={block.height}
      data-align={block.align}
      data-scrim={block.scrim ? 'true' : 'false'}
      data-spacing={block.spacing}
      data-editor={editorMode ? 'true' : undefined}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <div className="fi-hidden-badge">
          <EyeOff size={12} />
          Скрыт
        </div>
      )}

      <div className="fi-banner">
        <div className="fi-media">
          {block.image ? (
            <img className="fi-img" src={block.image} alt="" draggable={false} />
          ) : (
            <div className="fi-ph">
              <span className="fi-ph-badge">{placeholderLabel}</span>
            </div>
          )}
        </div>

        <div className="fi-cap">
          <div className="fi-cap-inner">
            {showEyebrow &&
              slot(
                'eyebrow',
                <div className="fi-eyebrow">
                  <SparkleIcon />
                  {text('eyebrow', 'fi-eyebrow-text')}
                </div>,
              )}

            {showTitle &&
              slot('title', text('title', 'fi-title'), { fullWidth: true })}

            {showSubtitle &&
              slot('subtitle', text('subtitle', 'fi-subtitle'), { fullWidth: true })}

            {showButton && slot('button', buttonNode)}
          </div>
        </div>
      </div>
    </section>
  );
}
