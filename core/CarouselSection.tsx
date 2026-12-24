import { useCallback, useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { EyeOff } from 'lucide-react';
import carouselNextSvg from './assets/carousel-next.svg?inline';
import carouselPrevSvg from './assets/carousel-prev.svg?inline';
import { clampCarouselSpeed } from './carouselDefaults';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import type {
  CarouselBlock,
  CarouselCourse,
  CarouselElementId,
  CarouselTextId,
  SiteStyle,
} from './types';
import './carousel.css';

export type CarouselEditableCourseField =
  | 'title'
  | 'age'
  | 'description'
  | 'price'
  | 'lessons'
  | 'duration';

export interface CarouselSlots {
  renderText?: (id: CarouselTextId, className: string) => ReactNode;
  renderCourseField?: (
    course: CarouselCourse,
    field: CarouselEditableCourseField,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: CarouselElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  /** В режиме редактора отключает автопрокрутку и открытие модалки кликом */
  editorMode?: boolean;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
}

interface Props extends CarouselSlots {
  block: CarouselBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

function serializeForScriptTag(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function CarouselSection({
  block,
  renderText,
  renderCourseField,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
  activeIndex: controlledIndex,
  onActiveIndexChange,
}: Props) {
  const [internalIndex, setInternalIndex] = useState(0);
  const [modalCourseId, setModalCourseId] = useState<string | null>(null);
  const [selectedTariffId, setSelectedTariffId] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);

  const count = block.courses.length;
  const rawIndex = controlledIndex ?? internalIndex;
  const safeIndex = count > 0 ? Math.min(Math.max(rawIndex, 0), count - 1) : 0;

  const setActiveIndex = useCallback(
    (next: number) => {
      const clamped = count > 0 ? Math.min(Math.max(next, 0), count - 1) : 0;
      if (onActiveIndexChange) {
        onActiveIndexChange(clamped);
      } else {
        setInternalIndex(clamped);
      }
    },
    [count, onActiveIndexChange],
  );

  const speedSec = clampCarouselSpeed(block.autoplaySpeed);
  const modalCourse = !editorMode && modalCourseId
    ? block.courses.find((c) => c.id === modalCourseId) ?? null
    : null;

  useEffect(() => {
    if (editorMode || !block.autoplay || count <= 1 || hovered || modalCourse) return;
    const timer = window.setInterval(() => {
      setActiveIndex((safeIndex + 1) % count);
    }, speedSec * 1000);
    return () => window.clearInterval(timer);
  }, [editorMode, block.autoplay, count, hovered, modalCourse, safeIndex, setActiveIndex, speedSec]);

  useEffect(() => {
    if (!modalCourse) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setModalCourseId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [modalCourse]);

  const text =
    renderText ??
    ((id: CarouselTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const courseField =
    renderCourseField ??
    ((course: CarouselCourse, field: CarouselEditableCourseField, className: string) => {
      if (field === 'title') return <h3 className={className}>{course.title}</h3>;
      return <span className={className}>{course[field]}</span>;
    });

  const item =
    renderElement ??
    ((id: CarouselElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="cr-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="cr-item-box"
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

  const accentStyleVars: Record<string, string> = customAccent
    ? {
        '--cr-accent': customAccent,
        '--cr-accent-fg': getContrastColor(customAccent),
      }
    : {};

  const sectionStyle: CSSProperties | undefined =
    customAccent || siteStyle
      ? ({
          ...baseVars,
          ...accentStyleVars,
        } as CSSProperties)
      : undefined;

  const showEyebrow = editorMode || stripHtmlText(block.content.eyebrow).length > 0;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;

  const handlePrev = () => {
    if (safeIndex <= 0) return;
    setActiveIndex(safeIndex - 1);
  };

  const handleNext = () => {
    if (safeIndex >= count - 1) return;
    setActiveIndex(safeIndex + 1);
  };

  const handleCardClick = (index: number, course: CarouselCourse) => {
    if (index !== safeIndex) {
      setActiveIndex(index);
      return;
    }
    if (!editorMode) {
      setSelectedTariffId(null);
      setModalCourseId(course.id);
    }
  };

  const handleModalCtaClick = () => {
    if (!modalCourse) return;
    const activeTariff =
      modalCourse.tariffs.find((t) => t.id === selectedTariffId) ?? modalCourse.tariffs[0];
    try {
      window.dispatchEvent(
        new CustomEvent('lb:carousel-cta-click', {
          detail: {
            blockId: block.id,
            courseId: modalCourse.id,
            courseTitle: modalCourse.title,
            tariffName: activeTariff?.name ?? '',
            price: activeTariff?.price ?? modalCourse.price,
          },
        }),
      );
    } catch {
      // ignore
    }
    setModalCourseId(null);

    const leadSection = document.querySelector('[data-block-type="leadForm"]');
    if (leadSection && typeof leadSection.scrollIntoView === 'function') {
      leadSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const firstInput = leadSection.querySelector<HTMLElement>('[data-lf-input]');
      if (firstInput) {
        window.setTimeout(() => firstInput.focus(), 350);
      }
    }
  };

  const runtimeData = serializeForScriptTag({
    blockId: block.id,
    courses: block.courses,
  });

  const modalNode =
    modalCourse && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="cr-modal-overlay"
            data-open="true"
            data-cr-modal
            style={sectionStyle}
            role="dialog"
            aria-modal="true"
            aria-label={modalCourse.title}
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalCourseId(null);
            }}
          >
            <div className="cr-modal">
              <div className="cr-modal-head">
                <div>
                  <h3 className="cr-modal-title">{modalCourse.title}</h3>
                  {modalCourse.age.trim() !== '' && (
                    <p className="cr-modal-age">{modalCourse.age}</p>
                  )}
                </div>
                <button
                  type="button"
                  className="cr-modal-close"
                  aria-label="Закрыть"
                  onClick={() => setModalCourseId(null)}
                >
                  ×
                </button>
              </div>

              <div className="cr-modal-cover">
                {modalCourse.image ? (
                  <img src={modalCourse.image} alt={modalCourse.title} />
                ) : (
                  <div className="cr-ph">
                    <span className="cr-ph-label">
                      {modalCourse.imagePlaceholder || `«${modalCourse.title}» · обложка`}
                    </span>
                  </div>
                )}
              </div>

              {modalCourse.stats.length > 0 && (
                <div
                  className="cr-modal-stats"
                  style={
                    {
                      '--cr-stat-cols': String(Math.min(Math.max(modalCourse.stats.length, 1), 4)),
                    } as CSSProperties
                  }
                >
                  {modalCourse.stats.map((st) => (
                    <div key={st.id} className="cr-modal-stat">
                      <span className="cr-modal-stat-label">{st.label}</span>
                      <span className="cr-modal-stat-value">{st.value}</span>
                    </div>
                  ))}
                </div>
              )}

              {modalCourse.tariffs.length > 0 && (
                <div
                  className="cr-modal-tariffs"
                  style={
                    {
                      '--cr-tariff-cols': String(
                        Math.min(Math.max(modalCourse.tariffs.length, 1), 3),
                      ),
                    } as CSSProperties
                  }
                >
                  {modalCourse.tariffs.map((tariff) => {
                    const isSelected = selectedTariffId === tariff.id;
                    return (
                      <div
                        key={tariff.id}
                        className="cr-modal-tariff"
                        data-selected={isSelected ? 'true' : undefined}
                        role="button"
                        tabIndex={0}
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedTariffId((prev) => (prev === tariff.id ? null : tariff.id))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedTariffId((prev) =>
                              prev === tariff.id ? null : tariff.id,
                            );
                          }
                        }}
                      >
                        <div className="cr-modal-tariff-head">
                          <span className="cr-modal-tariff-name">{tariff.name}</span>
                          {tariff.discount.trim() !== '' && (
                            <span className="cr-modal-tariff-disc">{tariff.discount}</span>
                          )}
                        </div>
                        <div className="cr-modal-tariff-prices">
                          <span className="cr-modal-tariff-price">{tariff.price}</span>
                          {tariff.oldPrice.trim() !== '' && (
                            <span className="cr-modal-tariff-old">{tariff.oldPrice}</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                className="cr-modal-cta"
                onClick={handleModalCtaClick}
              >
                Оставить заявку
              </button>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <section
      className="cr-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="carousel"
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-autoplay={block.autoplay ? 'true' : 'false'}
      data-autoplay-speed={String(speedSec)}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="cr-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <script
        type="application/json"
        data-cr-data
        dangerouslySetInnerHTML={{ __html: runtimeData }}
      />

      <div className="cr-wrap">
        <div className="cr-head-wrap">
          <div className="cr-head">
            {showEyebrow && item('eyebrow', text('eyebrow', 'cr-eyebrow'))}
            {item('title', text('title', 'cr-title'))}
            {showSubtitle && item('subtitle', text('subtitle', 'cr-subtitle'))}
          </div>
        </div>

        {count > 0 && (
          <div className="cr-car-wrap">
            {item(
              'carousel',
              <div
                className="cr-car"
                data-cr-car
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
              >
                <div className="cr-car-stage">
                  <div className="cr-car-vp" data-cr-vp>
                    <div
                      className="cr-car-track"
                      data-cr-track
                      style={{ '--cr-index': String(safeIndex) } as CSSProperties}
                    >
                      {block.courses.map((course, idx) => {
                        const isActive = idx === safeIndex;
                        return (
                          <article
                            key={course.id}
                            className="cr-card"
                            data-cr-card
                            data-cr-index={String(idx)}
                            data-cr-course-id={course.id}
                            data-active={isActive ? 'true' : undefined}
                            tabIndex={editorMode ? undefined : 0}
                            onClick={() => handleCardClick(idx, course)}
                            onKeyDown={
                              editorMode
                                ? undefined
                                : (e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                      e.preventDefault();
                                      handleCardClick(idx, course);
                                    }
                                  }
                            }
                          >
                            <div className="cr-card-img">
                              {course.image ? (
                                <img
                                  className="cr-card-photo"
                                  src={course.image}
                                  alt={course.title}
                                  draggable={false}
                                />
                              ) : (
                                <div className="cr-ph">
                                  <span className="cr-ph-label">
                                    {course.imagePlaceholder || `«${course.title}» · обложка`}
                                  </span>
                                </div>
                              )}

                              {(course.category.trim() !== '' || course.ageBadge.trim() !== '') && (
                                <div className="cr-card-badges">
                                  {course.category.trim() !== '' && (
                                    <span className="cr-badge cr-badge-cat">
                                      {course.category}
                                    </span>
                                  )}
                                  {course.ageBadge.trim() !== '' && (
                                    <span className="cr-badge cr-badge-age">
                                      {course.ageBadge}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>

                            <div className="cr-card-body">
                              {courseField(course, 'title', 'cr-card-title')}
                              {(editorMode || course.age.trim() !== '') &&
                                courseField(course, 'age', 'cr-card-age')}
                              {(editorMode || course.description.trim() !== '') &&
                                courseField(course, 'description', 'cr-card-desc')}

                              <div className="cr-card-foot">
                                {courseField(course, 'price', 'cr-card-price')}
                                <div className="cr-pills">
                                  {(editorMode || course.lessons.trim() !== '') &&
                                    courseField(course, 'lessons', 'cr-pill')}
                                  {(editorMode || course.duration.trim() !== '') &&
                                    courseField(course, 'duration', 'cr-pill')}
                                </div>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>

                  {count > 1 && (
                    <>
                      <button
                        type="button"
                        className="cr-nav cr-nav-prev"
                        data-cr-prev
                        aria-label="Назад"
                        disabled={safeIndex <= 0}
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePrev();
                        }}
                      >
                        <img
                          src={carouselPrevSvg}
                          alt=""
                          width={22}
                          height={22}
                          className="cr-nav-icon"
                          draggable={false}
                        />
                      </button>

                      <button
                        type="button"
                        className="cr-nav cr-nav-next"
                        data-cr-next
                        aria-label="Вперёд"
                        disabled={safeIndex >= count - 1}
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNext();
                        }}
                      >
                        <img
                          src={carouselNextSvg}
                          alt=""
                          width={22}
                          height={22}
                          className="cr-nav-icon"
                          draggable={false}
                        />
                      </button>
                    </>
                  )}
                </div>

                {count > 1 && (
                  <div className="cr-dots" data-cr-dots role="tablist" aria-label="Слайды курсов">
                    {block.courses.map((course, idx) => {
                      const isActive = idx === safeIndex;
                      return (
                        <button
                          key={course.id}
                          type="button"
                          role="tab"
                          className="cr-dot"
                          data-cr-dot
                          data-cr-index={String(idx)}
                          data-active={isActive ? 'true' : undefined}
                          aria-label={`Курс ${idx + 1}: ${course.title}`}
                          aria-selected={isActive}
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveIndex(idx);
                          }}
                        />
                      );
                    })}
                  </div>
                )}
              </div>,
              { fullWidth: true },
            )}
          </div>
        )}
      </div>

      {modalNode}
    </section>
  );
}
