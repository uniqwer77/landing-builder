import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import type { CtaBlock, CtaElementId, CtaTextId, SiteStyle } from './types';
import './cta.css';

export interface CtaSlots {
  renderText?: (id: CtaTextId, className: string) => ReactNode;
  renderElement?: (
    id: CtaElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  /** В режиме редактора отключает переход по CTA */
  editorMode?: boolean;
}

interface Props extends CtaSlots {
  block: CtaBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function CtaSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: CtaTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const item =
    renderElement ??
    ((id: CtaElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="cta-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="cta-item-box"
            data-full={extra?.fullWidth ? 'true' : undefined}
            style={boxStyle}
          >
            {node}
          </div>
        </div>
      );
    });

  const baseVars = siteStyle ? (buildSiteStyleVars(siteStyle) as Record<string, string>) : {};
  const customBtnBg =
    block.buttonColor && isValidHexColor(block.buttonColor)
      ? normalizeHexColor(block.buttonColor)
      : '';
  const customBtnFg = customBtnBg ? getContrastColor(customBtnBg) : '';

  const sectionStyle: CSSProperties | undefined =
    customBtnBg || siteStyle
      ? ({
          ...baseVars,
          ...(customBtnBg
            ? {
                '--cta-btn-bg': customBtnBg,
                '--cta-btn-fg': customBtnFg,
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;

  const handleCtaClick = () => {
    if (editorMode) return;
    try {
      window.dispatchEvent(
        new CustomEvent('lb:cta-click', {
          detail: { blockId: block.id },
        }),
      );
    } catch {
      // ignore
    }

    const leadSection = document.querySelector('[data-block-type="leadForm"]');
    if (leadSection && typeof leadSection.scrollIntoView === 'function') {
      leadSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const firstInput = leadSection.querySelector<HTMLElement>('[data-lf-input]');
      if (firstInput) {
        window.setTimeout(() => firstInput.focus(), 350);
      }
    }
  };

  return (
    <section
      className="cta-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="cta"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="cta-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="cta-wrap">
        <div className="cta-surface">
          <div className="cta-inner">
            {item('title', text('title', 'cta-title'))}
            {showSubtitle && item('subtitle', text('subtitle', 'cta-subtitle'))}
            {item(
              'button',
              <button
                type="button"
                className="cta-btn"
                data-cta-btn
                data-editor-mode={editorMode ? 'true' : undefined}
                tabIndex={editorMode ? -1 : undefined}
                onClick={handleCtaClick}
              >
                {text('buttonText', 'cta-btn-text')}
                <svg
                  className="cta-btn-arrow"
                  width={19}
                  height={19}
                  viewBox="0 0 19 19"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.95833 9.5H15.0417"
                    stroke="currentColor"
                    strokeWidth={1.50417}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10.2917 4.75L15.0417 9.5L10.2917 14.25"
                    stroke="currentColor"
                    strokeWidth={1.50417}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>,
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
