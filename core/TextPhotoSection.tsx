import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import type {
  SiteStyle,
  TextPhotoBlock,
  TextPhotoElementId,
  TextPhotoFact,
  TextPhotoTextId,
} from './types';
import './textPhoto.css';

export type TextPhotoFactField = 'value' | 'label';

export interface TextPhotoSlots {
  renderText?: (id: TextPhotoTextId, className: string) => ReactNode;
  renderFactField?: (
    fact: TextPhotoFact,
    field: TextPhotoFactField,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: TextPhotoElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends TextPhotoSlots {
  block: TextPhotoBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function TextPhotoSection({
  block,
  renderText,
  renderFactField,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: TextPhotoTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const factField =
    renderFactField ??
    ((fact: TextPhotoFact, field: TextPhotoFactField, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: fact[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: TextPhotoElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="tp-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="tp-item-box"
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
  const customAccentFg = customAccent ? getContrastColor(customAccent) : '';
  const sectionStyle: CSSProperties | undefined =
    Object.keys(baseVars).length > 0 || customAccent
      ? ({
          ...baseVars,
          ...(customAccent
            ? {
                '--tp-accent-override': customAccent,
                '--tp-accent-fg-override': customAccentFg,
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showEyebrow = editorMode || stripHtmlText(block.content.eyebrow).length > 0;
  const showDescription = editorMode || stripHtmlText(block.content.description).length > 0;
  const showButton = stripHtmlText(block.content.buttonText).length > 0;
  const placeholderText = block.imagePlaceholder.trim() || 'фото школы';

  const mediaNode = (
    <div className="tp-media" data-site-rect>
      {block.image ? (
        <img className="tp-img" src={block.image} alt={placeholderText} />
      ) : (
        <div className="tp-ph">
          <span className="tp-ph-badge">{placeholderText}</span>
        </div>
      )}
    </div>
  );

  const buttonNode = editorMode ? (
    <div className="tp-btn cv-btn" role="button" tabIndex={0}>
      {text('buttonText', 'tp-btn-text')}
    </div>
  ) : (
    <button type="button" className="tp-btn cv-btn">
      {text('buttonText', 'tp-btn-text')}
    </button>
  );

  return (
    <section
      className="tp-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="textPhoto"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="tp-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="tp-wrap">
        <div className="tp-inner">
          <div className="tp-grid">
            <div className="tp-text-col">
              {showEyebrow && slot('eyebrow', text('eyebrow', 'tp-eyebrow'))}
              {slot('title', text('title', 'tp-title'), { fullWidth: true })}
              {showDescription &&
                slot('description', text('description', 'tp-desc'), { fullWidth: true })}
              {block.facts.length > 0 &&
                slot(
                  'facts',
                  <div className="tp-facts">
                    {block.facts.map((fact) => (
                      <div key={fact.id} className="tp-fact">
                        {factField(fact, 'value', 'tp-fact-val')}
                        {factField(fact, 'label', 'tp-fact-label')}
                      </div>
                    ))}
                  </div>,
                  { fullWidth: true },
                )}
              {showButton && slot('button', buttonNode)}
            </div>

            <div className="tp-media-col">
              {slot('media', mediaNode, { fullWidth: true, lockAspectRatio: true })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
