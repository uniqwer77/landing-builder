import { useState, type CSSProperties, type ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import {
  calculatePackagePrice,
  formatRubles,
  getPerUnitLabel,
} from './calculatorDefaults';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  CalculatorBlock,
  CalculatorElementId,
  CalculatorTextId,
  SiteStyle,
} from './types';
import './calculator.css';

export interface CalculatorSlots {
  renderText?: (id: CalculatorTextId, className: string) => ReactNode;
  renderElement?: (
    id: CalculatorElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends CalculatorSlots {
  block: CalculatorBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function CalculatorSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const [selection, setSelection] = useState<{ base: number; value: number }>({
    base: block.defaultValue,
    value: block.defaultValue,
  });
  const count = selection.base === block.defaultValue ? selection.value : block.defaultValue;
  const setCount = (value: number) => setSelection({ base: block.defaultValue, value });

  const calc = calculatePackagePrice(
    count,
    block.min,
    block.max,
    block.step,
    block.pricePerUnit,
    block.discounts,
  );

  const text =
    renderText ??
    ((id: CalculatorTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: CalculatorElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="cl-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="cl-item-box"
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
                '--cl-accent-override': customAccent,
                '--cl-accent-fg-override': '#ffffff',
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;
  const unitLabel = block.unit.trim();
  const perUnitSuffix = getPerUnitLabel(unitLabel);
  const discountsJson = JSON.stringify(
    block.discounts.map((d) => ({ id: d.id, from: d.from, percent: d.percent })),
  );

  const handleCtaClick = () => {
    if (editorMode) return;
    try {
      window.dispatchEvent(
        new CustomEvent('lb:calculator-submit', {
          detail: {
            blockId: block.id,
            count: calc.count,
            total: calc.total,
            baseTotal: calc.baseTotal,
            perUnit: calc.perUnit,
            discountPercent: calc.discountPercent,
          },
        }),
      );
    } catch {
      // ignore in non-browser environments
    }
    const leadForm = document.querySelector('[data-block-type="leadForm"]');
    if (leadForm && typeof leadForm.scrollIntoView === 'function') {
      leadForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const cardNode = (
    <div
      className="cl-card"
      data-site-rect
      data-cl-price={block.pricePerUnit}
      data-cl-unit={unitLabel}
      data-cl-discounts={discountsJson}
    >
      <div className="cl-controls">
        <div className="cl-lbl">
          {text('sliderLabel', 'cl-lbl-text')}
          <b className="cl-lbl-val" data-cl-val="">
            {unitLabel ? `${calc.count} ${unitLabel}` : calc.count}
          </b>
        </div>

        <input
          type="range"
          className="cl-range"
          data-cl-range=""
          min={calc.min}
          max={calc.max}
          step={calc.step}
          value={calc.count}
          aria-label={stripHtmlText(block.content.sliderLabel) || 'Количество'}
          style={{ '--cl-pct': `${calc.percentFill}%` } as CSSProperties}
          onChange={(e) => setCount(Number(e.target.value))}
        />

        <div className="cl-marks" aria-hidden="true">
          <span>{calc.min}</span>
          <span>{calc.max}</span>
        </div>

        {block.discounts.length > 0 && (
          <div className="cl-disc">
            {block.discounts.map((tier) => {
              const isActive = calc.activeDiscountId === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  className="cl-disc-pill"
                  data-cl-pill={tier.id}
                  data-cl-from={tier.from}
                  data-active={isActive ? 'true' : undefined}
                  onClick={() =>
                    setCount(Math.min(calc.max, Math.max(calc.min, Math.round(tier.from))))
                  }
                >
                  от {tier.from} — скидка {tier.percent}%
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="cl-res">
        {text('resultLabel', 'cl-res-label')}
        <div className="cl-res-sum-row">
          <span className="cl-res-sum" data-cl-sum="">
            {formatRubles(calc.total)}
          </span>
          <span
            className="cl-res-old"
            data-cl-old=""
            hidden={calc.discountPercent <= 0}
          >
            {formatRubles(calc.baseTotal)}
          </span>
        </div>
        <p className="cl-res-per" data-cl-per="">
          {formatRubles(calc.perUnit)} {perUnitSuffix}
          {calc.discountPercent > 0 ? ` · скидка ${calc.discountPercent}%` : ''}
        </p>
        <button
          type="button"
          className="cl-btn"
          data-cl-cta=""
          onClick={handleCtaClick}
        >
          {text('buttonText', 'cl-btn-label')}
        </button>
      </div>
    </div>
  );

  return (
    <section
      className="cl-block"
      data-block-id={block.id}
      data-block-type="calculator"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <div className="cl-hidden-badge">
          <EyeOff size={13} />
          Блок скрыт — не виден в превью и публикации
        </div>
      )}

      <div className="cl-wrap">
        <div className="cl-inner">
          <div className="cl-stack">
            {(showTitle || showSubtitle) && (
              <div className="cl-head">
                {showTitle && slot('title', text('title', 'cl-title'))}
                {showSubtitle && slot('subtitle', text('subtitle', 'cl-subtitle'))}
              </div>
            )}

            <div className="cl-card-wrap">
              {slot('card', cardNode, { fullWidth: true })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
