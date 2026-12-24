import { useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { Check, EyeOff } from 'lucide-react';
import { parseQuizOptions } from './quizDefaults';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import type {
  QuizBlock,
  QuizElementId,
  QuizTextId,
  SiteStyle,
} from './types';
import './quiz.css';

export interface QuizSlots {
  renderText?: (id: QuizTextId, className: string) => ReactNode;
  renderElement?: (
    id: QuizElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends QuizSlots {
  block: QuizBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function QuizSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [formError, setFormError] = useState('');

  const questions = block.questions;
  const totalQuestions = questions.length;
  const totalSegments = Math.max(totalQuestions + 1, 1);
  const safeStep = Math.min(step, totalQuestions + 1);

  const text =
    renderText ??
    ((id: QuizTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: QuizElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="qz-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="qz-item-box"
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
                '--qz-accent-override': customAccent,
                '--qz-accent-fg-override': customAccentFg,
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showEyebrow = editorMode || stripHtmlText(block.content.eyebrow).length > 0;
  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;
  const visibleBullets = block.bullets.filter((b) => b.text.trim().length > 0);

  const handleSelectOption = (qIdx: number, opt: string) => {
    setAnswers((prev) => ({ ...prev, [qIdx]: opt }));
  };

  const handleSubmitFinal = (e: FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) {
      setFormError('Укажите телефон, email или Telegram для связи');
      return;
    }
    setFormError('');
    setStep(totalQuestions + 1);
  };

  const handleReset = () => {
    setAnswers({});
    setName('');
    setContact('');
    setFormError('');
    setStep(0);
  };

  const quizCardNode = (
    <div className="qz-card" data-site-rect>
      <div className="qz-prog" aria-hidden="true">
        {Array.from({ length: totalSegments }).map((_, idx) => (
          <i
            key={idx}
            className="qz-prog-seg"
            data-qz-prog=""
            data-on={idx <= Math.min(safeStep, totalSegments - 1) ? 'true' : undefined}
          />
        ))}
      </div>

      {questions.map((q, qIdx) => {
        const opts = parseQuizOptions(q.options);
        const selectedOpt = answers[qIdx] ?? '';
        const isCurrent = safeStep === qIdx;

        return (
          <div
            key={q.id}
            className="qz-step"
            data-qz-step={qIdx}
            hidden={!isCurrent}
          >
            <div className="qz-qn">
              Вопрос {qIdx + 1} из {totalQuestions}
            </div>
            <h3 className="qz-q-title" data-site-heading>
              {q.question.trim() || `Вопрос ${qIdx + 1}`}
            </h3>

            <div className="qz-opts" role="radiogroup" aria-label={q.question || `Вопрос ${qIdx + 1}`}>
              {opts.map((opt, optIdx) => {
                const isSelected = selectedOpt === opt;
                return (
                  <button
                    key={`${q.id}-${optIdx}`}
                    type="button"
                    className="qz-opt"
                    data-qz-opt={opt}
                    data-selected={isSelected ? 'true' : undefined}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectOption(qIdx, opt)}
                  >
                    <span className="qz-opt-radio" aria-hidden="true" />
                    <span className="qz-opt-label">{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="qz-nav">
              {qIdx > 0 && (
                <button
                  type="button"
                  className="qz-btn-back"
                  data-qz-back=""
                  onClick={() => setStep(qIdx - 1)}
                >
                  Назад
                </button>
              )}
              <button
                type="button"
                className="qz-btn-next"
                data-qz-next=""
                disabled={!selectedOpt}
                onClick={() => setStep(qIdx + 1)}
              >
                Дальше
              </button>
            </div>
          </div>
        );
      })}

      <div
        className="qz-final"
        data-qz-final=""
        hidden={safeStep !== totalQuestions}
      >
        <div className="qz-qn">Последний шаг</div>
        {text('finalTitle', 'qz-q-title qz-final-title')}
        {text('finalText', 'qz-final-text')}

        <form className="qz-final-form" data-qz-form="" onSubmit={handleSubmitFinal} noValidate>
          <input
            type="text"
            className="qz-final-input"
            data-qz-name=""
            placeholder="Ваше имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            className="qz-final-input"
            data-qz-contact=""
            placeholder="Телефон, email или Telegram"
            value={contact}
            onChange={(e) => {
              setContact(e.target.value);
              if (formError) setFormError('');
            }}
          />
          <p className="qz-form-error" data-qz-error="" hidden={!formError}>
            {formError}
          </p>

          <div className="qz-nav">
            {totalQuestions > 0 && (
              <button
                type="button"
                className="qz-btn-back"
                data-qz-back=""
                onClick={() => setStep(totalQuestions - 1)}
              >
                Назад
              </button>
            )}
            <button type="submit" className="qz-btn-next qz-btn-submit">
              {text('finalButton', 'qz-btn-label')}
            </button>
          </div>
        </form>
      </div>

      <div
        className="qz-done"
        data-qz-done=""
        hidden={safeStep <= totalQuestions}
      >
        <span className="qz-done-badge" aria-hidden="true">
          <Check size={24} strokeWidth={2.4} />
        </span>
        {text('doneTitle', 'qz-q-title qz-final-title')}
        {text('doneText', 'qz-final-text')}
        <button
          type="button"
          className="qz-btn-back qz-btn-reset"
          data-qz-reset=""
          onClick={handleReset}
        >
          Пройти заново
        </button>
      </div>
    </div>
  );

  const isSplit = block.layout === 'split';

  return (
    <section
      className="qz-block"
      data-block-id={block.id}
      data-block-type="quiz"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <div className="qz-hidden-badge">
          <EyeOff size={13} />
          Блок скрыт — не виден в превью и публикации
        </div>
      )}

      <div className="qz-wrap">
        <div className="qz-inner">
          {isSplit ? (
            <div className="qz-split">
              <div className="qz-side">
                {showEyebrow && slot('eyebrow', text('eyebrow', 'qz-eyebrow'))}
                {showTitle && slot('title', text('title', 'qz-title qz-title-split'))}
                {showSubtitle && slot('subtitle', text('subtitle', 'qz-subtitle qz-subtitle-split'))}

                {visibleBullets.length > 0 &&
                  slot(
                    'bullets',
                    <ul className="qz-bullets">
                      {visibleBullets.map((b) => (
                        <li key={b.id} className="qz-bullet">
                          <span className="qz-bullet-icon" aria-hidden="true">
                            <Check size={14} strokeWidth={2.2} />
                          </span>
                          <span className="qz-bullet-text">{b.text}</span>
                        </li>
                      ))}
                    </ul>,
                    { fullWidth: true },
                  )}
              </div>

              <div className="qz-card-col">
                {slot('card', quizCardNode, { fullWidth: true })}
              </div>
            </div>
          ) : (
            <div className="qz-stack">
              {(showEyebrow || showTitle || showSubtitle) && (
                <div className="qz-head">
                  {showEyebrow && slot('eyebrow', text('eyebrow', 'qz-eyebrow'))}
                  {showTitle && slot('title', text('title', 'qz-title'))}
                  {showSubtitle && slot('subtitle', text('subtitle', 'qz-subtitle'))}
                </div>
              )}

              <div className="qz-card-wrap">
                {slot('card', quizCardNode, { fullWidth: true })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
