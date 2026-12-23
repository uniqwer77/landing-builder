import type { CSSProperties, ReactNode } from 'react';
import { Check, EyeOff } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  CertificateBlock,
  CertificateElementId,
  CertificatePoint,
  CertificateTextId,
  SiteStyle,
} from './types';
import './certificate.css';

export interface CertificateSlots {
  renderText?: (id: CertificateTextId, className: string) => ReactNode;
  renderPoint?: (point: CertificatePoint, className: string) => ReactNode;
  renderElement?: (
    id: CertificateElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean; align?: 'start' | 'center' },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends CertificateSlots {
  block: CertificateBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function CertificateSection({
  block,
  renderText,
  renderPoint,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const isCentered = block.layout === 'center';

  const text =
    renderText ??
    ((id: CertificateTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const pointText =
    renderPoint ??
    ((point: CertificatePoint, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: point.text }} />
    ));

  const slot =
    renderElement ??
    ((
      id: CertificateElementId,
      node: ReactNode,
      extra?: { fullWidth?: boolean; align?: 'start' | 'center' },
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
          className="ce-item-slot"
          data-cv-el={id}
          data-align={extra?.align ?? 'start'}
          data-resized={s ? 'true' : undefined}
        >
          <div
            className="ce-item-box"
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
                '--ce-accent-override': customAccent,
                '--ce-accent-fg-override': '#ffffff',
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showEyebrow = editorMode || stripHtmlText(block.content.eyebrow).length > 0;
  const showDescription = editorMode || stripHtmlText(block.content.description).length > 0;
  const placeholderText = block.imagePlaceholder.trim() || 'сертификат · образец';

  const mediaNode = (
    <div className="ce-media" data-site-rect>
      {block.image ? (
        <img className="ce-img" src={block.image} alt={placeholderText} />
      ) : (
        <div className="ce-ph">
          <span className="ce-ph-badge">{placeholderText}</span>
        </div>
      )}
    </div>
  );

  return (
    <section
      className="ce-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="certificate"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="ce-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="ce-wrap">
        <div className="ce-inner">
          <div className="ce-grid">
            <div className="ce-text-col">
              {showEyebrow &&
                slot('eyebrow', text('eyebrow', 'ce-eyebrow'), {
                  align: isCentered ? 'center' : 'start',
                })}
              {slot('title', text('title', 'ce-title'), {
                fullWidth: true,
                align: isCentered ? 'center' : 'start',
              })}
              {showDescription &&
                slot('description', text('description', 'ce-desc'), {
                  fullWidth: true,
                  align: isCentered ? 'center' : 'start',
                })}
              {block.points.length > 0 &&
                slot(
                  'points',
                  <ul className="ce-points">
                    {block.points.map((point) => (
                      <li key={point.id} className="ce-point">
                        <span className="ce-check" aria-hidden="true">
                          <Check size={14} strokeWidth={2.4} />
                        </span>
                        {pointText(point, 'ce-point-text')}
                      </li>
                    ))}
                  </ul>,
                  { fullWidth: true, align: 'start' },
                )}
            </div>

            <div className="ce-media-col">
              {slot('media', mediaNode, {
                fullWidth: true,
                lockAspectRatio: true,
                align: isCentered ? 'center' : 'start',
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
