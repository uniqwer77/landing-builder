import { useState, type CSSProperties, type ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import carouselNextSvg from './assets/carousel-next.svg?inline';
import carouselPrevSvg from './assets/carousel-prev.svg?inline';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import type {
  SiteStyle,
  StepsBlock,
  StepsElementId,
  StepsItem,
  StepsTextId,
} from './types';
import './steps.css';

export interface StepsSlots {
  renderText?: (id: StepsTextId, className: string) => ReactNode;
  renderItemField?: (
    item: StepsItem,
    field: 'title' | 'description',
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: StepsElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
  editingKey?: string | null;
  activeSlideIndex?: number;
  onActiveSlideIndexChange?: (index: number) => void;
}

interface Props extends StepsSlots {
  block: StepsBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function StepsSection({
  block,
  renderText,
  renderItemField,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
  editingKey = null,
  activeSlideIndex,
  onActiveSlideIndexChange,
}: Props) {
  const [internalSlide, setInternalSlide] = useState(0);
  const items = block.items;
  const count = items.length;
  const currentSlide = count > 0 ? Math.min(Math.max(activeSlideIndex ?? internalSlide, 0), count - 1) : 0;

  const setSlide = (next: number) => {
    if (count <= 0) return;
    const wrapped = ((next % count) + count) % count;
    if (onActiveSlideIndexChange) {
      onActiveSlideIndexChange(wrapped);
    } else {
      setInternalSlide(wrapped);
    }
  };

  const text =
    renderText ??
    ((id: StepsTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((step: StepsItem, field: 'title' | 'description', className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: step[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: StepsElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="st-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="st-item-box"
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
                '--st-accent': customAccent,
                '--st-accent-fg': getContrastColor(customAccent),
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showEyebrow = editorMode || stripHtmlText(block.content.eyebrow).length > 0;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;

  const renderCardMedia = (step: StepsItem, index: number) => {
    const label = stripHtmlText(step.title) || `Шаг ${index + 1}`;
    return (
      <div className="st-card-media">
        {step.image ? (
          <img src={step.image} alt={label} className="st-card-img" />
        ) : (
          <div className="st-ph">
            <span className="st-ph-label">{label}</span>
          </div>
        )}
        <span className="st-card-badge" aria-hidden="true">
          {index + 1}
        </span>
      </div>
    );
  };

  const renderVerticalCard = (step: StepsItem, index: number, isClone = false) => (
    <article className="st-card">
      {renderCardMedia(step, index)}
      <div className="st-card-body">
        <span className="st-card-num" aria-hidden="true">
          {index + 1}
        </span>
        {isClone ? (
          <>
            <div className="st-card-title" dangerouslySetInnerHTML={{ __html: step.title }} />
            <div className="st-card-desc" dangerouslySetInnerHTML={{ __html: step.description }} />
          </>
        ) : (
          <>
            {itemField(step, 'title', 'st-card-title')}
            {itemField(step, 'description', 'st-card-desc')}
          </>
        )}
      </div>
    </article>
  );

  const renderStepsBody = () => {
    if (block.layout === 'timeline') {
      const tlCols = Math.min(Math.max(items.length, 1), 4);
      return (
        <div
          className="st-timeline"
          style={{ '--st-tl-cols': String(tlCols) } as CSSProperties}
        >
          {items.map((step, index) => (
            <div key={step.id} className="st-tl-item">
              <div className="st-tl-top">
                <span className="st-tl-num" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="st-tl-line" aria-hidden="true" />
              </div>
              <div className="st-tl-body">
                {itemField(step, 'title', 'st-tl-title')}
                {itemField(step, 'description', 'st-tl-desc')}
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (block.layout === 'cards') {
      return (
        <div
          className="st-cards"
          style={{ '--st-cols': String(block.columns) } as CSSProperties}
        >
          {items.map((step, index) => (
            <div key={step.id}>{renderVerticalCard(step, index)}</div>
          ))}
        </div>
      );
    }

    if (block.layout === 'carousel') {
      return (
        <div className="st-car" data-st-car>
          <div className="st-car-stage">
            <div className="st-car-view" data-st-vp>
              <div
                className="st-car-track"
                data-st-track
                style={{ '--st-index': String(currentSlide) } as CSSProperties}
              >
                {items.map((step, index) => (
                  <div key={step.id} className="st-car-slide" data-st-slide>
                    <article className="st-car-card">
                      {renderCardMedia(step, index)}
                      <div className="st-car-body">
                        <span className="st-card-num" aria-hidden="true">
                          {index + 1}
                        </span>
                        {itemField(step, 'title', 'st-car-title')}
                        {itemField(step, 'description', 'st-car-desc')}
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            {count > 1 && (
              <>
                <button
                  type="button"
                  className="st-car-nav st-car-nav-prev"
                  data-st-prev
                  aria-label="Назад"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlide(currentSlide - 1);
                  }}
                >
                  <img src={carouselPrevSvg} alt="" width={22} height={22} />
                </button>
                <button
                  type="button"
                  className="st-car-nav st-car-nav-next"
                  data-st-next
                  aria-label="Вперёд"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlide(currentSlide + 1);
                  }}
                >
                  <img src={carouselNextSvg} alt="" width={22} height={22} />
                </button>
              </>
            )}
          </div>

          {count > 1 && (
            <div className="st-car-dots" role="tablist" aria-label="Этапы обучения">
              {items.map((step, idx) => (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  className="st-dot"
                  data-st-dot={String(idx)}
                  data-active={idx === currentSlide ? 'true' : undefined}
                  aria-selected={idx === currentSlide}
                  aria-label={stripHtmlText(step.title) || `Шаг ${idx + 1}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlide(idx);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      );
    }

    // layout === 'auto' (бесконечная лента)
    const durationSec = Math.max(14, items.length * 7);
    return (
      <div
        className="st-auto-rail"
        data-paused={editingKey ? 'true' : undefined}
      >
        <div
          className="st-auto-track"
          style={{ '--st-marquee-dur': `${durationSec}s` } as CSSProperties}
        >
          {items.map((step, index) => (
            <div key={step.id} className="st-auto-item">
              {renderVerticalCard(step, index, false)}
            </div>
          ))}
          {items.map((step, index) => (
            <div key={`${step.id}-dup`} className="st-auto-item" aria-hidden="true">
              {renderVerticalCard(step, index, true)}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      className="st-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="steps"
      data-theme={block.theme ?? 'auto'}
      data-layout={block.layout}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="st-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="st-wrap">
        <div className="st-inner">
          <div className="st-head">
            {showEyebrow && slot('eyebrow', text('eyebrow', 'st-eyebrow'))}
            {slot('title', text('title', 'st-title'))}
            {showSubtitle && slot('subtitle', text('subtitle', 'st-subtitle'))}
          </div>

          {block.layout !== 'auto' &&
            slot('steps', renderStepsBody(), { fullWidth: true })}
        </div>
      </div>

      {block.layout === 'auto' &&
        slot('steps', renderStepsBody(), { fullWidth: true })}
    </section>
  );
}
