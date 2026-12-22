import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import { computeTimerParts, pluralizeRu } from './timerDefaults';
import type { SiteStyle, TimerBlock, TimerElementId, TimerTextId } from './types';
import './timer.css';

export interface TimerSlots {
  renderText?: (id: TimerTextId, className: string) => ReactNode;
  renderElement?: (
    id: TimerElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  /** В режиме редактора отключает переход по CTA */
  editorMode?: boolean;
}

interface Props extends TimerSlots {
  block: TimerBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function TimerSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const parts = computeTimerParts(block.targetDate, nowMs);

  const text =
    renderText ??
    ((id: TimerTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const item =
    renderElement ??
    ((id: TimerElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="tm-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="tm-item-box"
            data-full={extra?.fullWidth ? 'true' : undefined}
            style={boxStyle}
          >
            {node}
          </div>
        </div>
      );
    });

  const sectionStyle = siteStyle ? buildSiteStyleVars(siteStyle) : undefined;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;
  const showButton = editorMode || stripHtmlText(block.content.buttonText).length > 0;

  const handleCtaClick = () => {
    if (editorMode) return;
    try {
      window.dispatchEvent(
        new CustomEvent('lb:timer-cta-click', {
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

  const cells = block.showDays
    ? [
        {
          unit: 'days',
          value: String(parts.days),
          label: pluralizeRu(parts.days, ['день', 'дня', 'дней']),
        },
        {
          unit: 'hours',
          value: String(parts.hours).padStart(2, '0'),
          label: pluralizeRu(parts.hours, ['час', 'часа', 'часов']),
        },
        {
          unit: 'minutes',
          value: String(parts.minutes).padStart(2, '0'),
          label: pluralizeRu(parts.minutes, ['минута', 'минуты', 'минут']),
        },
        {
          unit: 'seconds',
          value: String(parts.seconds).padStart(2, '0'),
          label: pluralizeRu(parts.seconds, ['секунда', 'секунды', 'секунд']),
        },
      ]
    : [
        {
          unit: 'hours',
          value: String(parts.totalHours).padStart(2, '0'),
          label: pluralizeRu(parts.totalHours, ['час', 'часа', 'часов']),
        },
        {
          unit: 'minutes',
          value: String(parts.minutes).padStart(2, '0'),
          label: pluralizeRu(parts.minutes, ['минута', 'минуты', 'минут']),
        },
        {
          unit: 'seconds',
          value: String(parts.seconds).padStart(2, '0'),
          label: pluralizeRu(parts.seconds, ['секунда', 'секунды', 'секунд']),
        },
      ];

  return (
    <section
      className="tm-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="timer"
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-timer-target={block.targetDate}
      data-timer-show-days={block.showDays ? 'true' : 'false'}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="tm-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="tm-wrap">
        {item('title', text('title', 'tm-title'))}
        {showSubtitle && item('subtitle', text('subtitle', 'tm-subtitle'))}

        {item(
          'timer',
          <div className="tm-stage">
            <div
              className="tm-row"
              data-timer-row
              data-cols={block.showDays ? '4' : '3'}
              hidden={parts.expired}
            >
              {cells.map((cell) => (
                <div key={cell.unit} className="tm-cell" data-timer-cell={cell.unit}>
                  <b className="tm-num" data-timer-num={cell.unit}>
                    {cell.value}
                  </b>
                  <span className="tm-unit" data-timer-unit={cell.unit}>
                    {cell.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="tm-expired" data-timer-expired hidden={!parts.expired}>
              {text('expiredText', 'tm-expired-text')}
            </div>
          </div>,
          { fullWidth: true },
        )}

        {showButton &&
          item(
            'button',
            <button
              type="button"
              className="tm-btn"
              data-timer-btn
              data-editor-mode={editorMode ? 'true' : undefined}
              tabIndex={editorMode ? -1 : undefined}
              onClick={handleCtaClick}
            >
              {text('buttonText', 'tm-btn-text')}
            </button>,
          )}
      </div>
    </section>
  );
}
