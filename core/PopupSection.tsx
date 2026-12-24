import type { HTMLAttributes, ReactNode } from 'react';
import { clampPopupDelay } from './popupDefaults';
import type { PopupBlock, PopupTextId, PopupTrigger } from './types';

export interface PopupSectionProps {
  block: PopupBlock;
  /** В режиме редактора рендерит превью-карточку на холсте, в превью/экспорте — модальное окно. */
  editorMode?: boolean;
  renderText?: (id: PopupTextId, className: string) => ReactNode;
  wrapperProps?: HTMLAttributes<HTMLElement>;
  children?: ReactNode;
}

function getTriggerDescription(trigger: PopupTrigger, delaySec: number): string {
  if (trigger === 'exit') {
    return 'Не занимает места на странице. В предпросмотре появится при попытке уйти со страницы.';
  }
  if (trigger === 'immediate') {
    return 'Не занимает места на странице. В предпросмотре появится сразу после открытия.';
  }
  return `Не занимает места на странице. В предпросмотре появится через ${delaySec} сек после открытия.`;
}

function getTriggerTag(trigger: PopupTrigger, delaySec: number): string {
  if (trigger === 'exit') return 'при уходе';
  if (trigger === 'immediate') return 'сразу';
  return `таймер · ${delaySec} с`;
}

function PopupWindowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2.25"
        y="3.75"
        width="13.5"
        height="10.5"
        rx="2.25"
        stroke="currentColor"
        strokeWidth="1.45"
      />
      <path
        d="M5.5 7.5H12.5M5.5 10.5H10"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PopupSection({
  block,
  editorMode = false,
  renderText,
  wrapperProps,
  children,
}: PopupSectionProps) {
  const delaySec = clampPopupDelay(block.delaySec);
  const hasImage = Boolean(block.image && block.image.trim().length > 0);
  const placeholder = block.placeholder.trim() || 'Телефон';

  const text =
    renderText ??
    ((id: PopupTextId, className: string) => (
      <div
        className={className}
        dangerouslySetInnerHTML={{ __html: block.content[id] }}
      />
    ));

  const cardNode = (
    <div
      className="pp-card"
      data-variant={block.variant}
      data-has-image={hasImage ? 'true' : undefined}
    >
      {!editorMode && (
        <button
          type="button"
          className="pp-close"
          data-pp-close
          aria-label="Закрыть окно"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M3 3L11 11M11 3L3 11"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}

      {hasImage && (
        <div className="pp-media">
          <img src={block.image} alt="" />
        </div>
      )}

      <div className="pp-body">
        <div data-pp-form-wrap>
          <div className="pp-title">{text('title', 'pp-title-inner')}</div>
          <div className="pp-text">{text('text', 'pp-text-inner')}</div>

          <form
            className="pp-form"
            data-pp-form
            onSubmit={editorMode ? (e) => e.preventDefault() : undefined}
          >
            <input
              className="pp-input"
              type="text"
              name="contact"
              placeholder={placeholder}
              data-pp-input
              readOnly={editorMode}
              tabIndex={editorMode ? -1 : undefined}
            />
            <button
              type={editorMode ? 'button' : 'submit'}
              className="pp-submit"
              tabIndex={editorMode ? -1 : undefined}
            >
              {text('buttonText', 'pp-submit-inner')}
            </button>
          </form>

          {!editorMode && (
            <p className="pp-error" data-pp-error hidden />
          )}

          <div className="pp-note">{text('note', 'pp-note-inner')}</div>
        </div>

        {!editorMode && (
          <div className="pp-success" data-pp-success hidden>
            <span className="pp-success-badge" aria-hidden="true">✓</span>
            <h3 className="pp-success-title">Заявка отправлена</h3>
            <p className="pp-success-desc">
              Спасибо! Мы получили ваш контакт и скоро свяжемся с вами.
            </p>
            <button type="button" className="pp-submit" data-pp-close>
              Закрыть
            </button>
          </div>
        )}
      </div>
    </div>
  );

  if (!editorMode) {
    return (
      <div
        className="pp-modal"
        data-pp-modal
        data-block-id={block.id}
        data-block-type="popup"
        data-trigger={block.trigger}
        data-delay={delaySec}
        data-open="false"
        aria-hidden="true"
        role="dialog"
        aria-modal="true"
      >
        <div className="pp-backdrop" data-pp-close />
        {cardNode}
      </div>
    );
  }

  return (
    <section
      className="pp-block"
      data-block-id={block.id}
      data-block-type="popup"
      data-theme={block.theme ?? 'auto'}
      data-variant={block.variant}
      {...wrapperProps}
    >
      {children}
      <div className="pp-editor-wrap">
        <div className="pp-meta">
          <h4 className="pp-meta-head">
            <span className="pp-meta-icon">
              <PopupWindowIcon />
            </span>
            <span>Pop-up окно</span>
          </h4>
          <p className="pp-meta-desc">
            {getTriggerDescription(block.trigger, delaySec)}
          </p>
          <span className="pp-tag">{getTriggerTag(block.trigger, delaySec)}</span>
        </div>

        <div className="pp-preview-stage">{cardNode}</div>
      </div>
    </section>
  );
}
