import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { parseCourseGridAges } from './courseGridDefaults';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  CourseGridBlock,
  CourseGridCard,
  CourseGridElementId,
  CourseGridTextId,
  SiteStyle,
} from './types';
import './courseGrid.css';

export type CourseGridEditableCardField = 'title' | 'description' | 'name' | 'price';

export interface CourseGridSlots {
  renderText?: (id: CourseGridTextId, className: string) => ReactNode;
  renderCardField?: (
    card: CourseGridCard,
    field: CourseGridEditableCardField,
    className: string,
    style?: CSSProperties,
  ) => ReactNode;
  renderElement?: (
    id: CourseGridElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  /** В режиме редактора отключает скролл к лид-форме по клику на карточку */
  editorMode?: boolean;
}

interface Props extends CourseGridSlots {
  block: CourseGridBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function CourseGridSection({
  block,
  renderText,
  renderCardField,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: CourseGridTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const cardField =
    renderCardField ??
    ((
      card: CourseGridCard,
      field: CourseGridEditableCardField,
      className: string,
      style?: CSSProperties,
    ) => {
      if (field === 'title') {
        return (
          <h3 className={className} style={style}>
            {card.title}
          </h3>
        );
      }
      if (field === 'description') {
        return (
          <p className={className} style={style}>
            {card.description}
          </p>
        );
      }
      return (
        <span className={className} style={style}>
          {card[field]}
        </span>
      );
    });

  const item =
    renderElement ??
    ((id: CourseGridElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="cg-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="cg-item-box"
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
            ? { '--cg-accent': customAccent, '--cg-accent-text': customAccent }
            : {}),
        } as CSSProperties)
      : undefined;

  const showEyebrow = editorMode || stripHtmlText(block.content.eyebrow).length > 0;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;
  const brandText = block.brand.trim();
  const cols = block.columns === 2 || block.columns === 3 || block.columns === 4 ? block.columns : 4;

  const handleCardClick = (card: CourseGridCard) => {
    if (editorMode) return;
    try {
      window.dispatchEvent(
        new CustomEvent('lb:grid-course-click', {
          detail: {
            blockId: block.id,
            cardId: card.id,
            courseName: card.name || card.title,
            price: card.price,
          },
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
        window.setTimeout(() => {
          try {
            firstInput.focus({ preventScroll: true });
          } catch {
            firstInput.focus();
          }
        }, 350);
      }
    }
  };

  return (
    <section
      className="cg-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="grid"
      data-theme={block.theme ?? 'light'}
      data-cols={String(cols)}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="cg-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="cg-wrap">
        <div className="cg-inner">
          <div className="cg-head">
            {showEyebrow && item('eyebrow', text('eyebrow', 'cg-eyebrow'))}
            {item('title', text('title', 'cg-title'))}
            {showSubtitle && item('subtitle', text('subtitle', 'cg-subtitle'))}
          </div>

          {block.cards.length > 0 && (
            <div className="cg-grid-wrap">
              {item(
                'grid',
                <div
                  className="cg-grid"
                  style={{ '--cg-cols': String(cols) } as CSSProperties}
                >
                  {block.cards.map((card) => {
                    const ages = parseCourseGridAges(card.ages);
                    const titleColor = isValidHexColor(card.titleColor)
                      ? normalizeHexColor(card.titleColor, '#17171C')
                      : '#17171C';

                    return (
                      <article
                        key={card.id}
                        className="cg-card"
                        data-cg-card
                        data-cg-card-id={card.id}
                        data-cg-course-name={card.name || card.title}
                        data-cg-course-price={card.price}
                        role={editorMode ? undefined : 'button'}
                        tabIndex={editorMode ? undefined : 0}
                        onClick={() => handleCardClick(card)}
                        onKeyDown={
                          editorMode
                            ? undefined
                            : (e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  handleCardClick(card);
                                }
                              }
                        }
                      >
                        <div className="cg-cover">
                          {card.image ? (
                            <img
                              className="cg-photo"
                              src={card.image}
                              alt={card.title}
                              draggable={false}
                            />
                          ) : (
                            <div className="cg-ph">
                              <span className="cg-ph-label">{card.title || 'Обложка курса'}</span>
                            </div>
                          )}

                          <div className="cg-overlay">
                            {brandText !== '' && <span className="cg-brand">{brandText}</span>}

                            {ages.length > 0 && (
                              <div className="cg-ages">
                                {ages.map((age, ageIdx) => (
                                  <span key={`${card.id}-age-${ageIdx}`} className="cg-age">
                                    {age}
                                  </span>
                                ))}
                              </div>
                            )}

                            {(editorMode || card.title.trim() !== '') &&
                              cardField(card, 'title', 'cg-card-title', { color: titleColor })}

                            {(editorMode || card.description.trim() !== '') &&
                              cardField(card, 'description', 'cg-card-desc')}
                          </div>
                        </div>

                        <div className="cg-foot">
                          {(editorMode || card.name.trim() !== '') &&
                            cardField(card, 'name', 'cg-name')}
                          {(editorMode || card.price.trim() !== '') &&
                            cardField(card, 'price', 'cg-price')}
                        </div>
                      </article>
                    );
                  })}
                </div>,
                { fullWidth: true },
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
