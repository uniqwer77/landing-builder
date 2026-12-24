import { useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { Check, EyeOff } from 'lucide-react';
import leadCheckSvg from './assets/lead-check.svg?inline';
import leadSparkleSvg from './assets/lead-sparkle.svg?inline';
import {
  formatRussianPhone,
  validateLeadFormSubmission,
} from './leadFormRuntime';
import { buildSiteStyleVars } from './siteStyle';
import type {
  LeadFormBlock,
  LeadFormElementId,
  LeadFormFieldType,
  LeadFormTextId,
  SiteStyle,
} from './types';
import './leadForm.css';

export interface LeadFormSlots {
  renderText?: (id: LeadFormTextId, className: string) => ReactNode;
  renderPerkText?: (index: number, html: string, className: string) => ReactNode;
  renderElement?: (
    id: LeadFormElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  /** В режиме редактора отключает фокус инпутов на холсте, чтобы карточка свободно перетаскивалась */
  editorMode?: boolean;
  /** Предпросмотр экрана успешной отправки прямо на холсте редактора */
  forceSuccessPreview?: boolean;
}

interface Props extends LeadFormSlots {
  block: LeadFormBlock;
}

function getInputType(fieldType: LeadFormFieldType): 'text' | 'tel' | 'email' {
  if (fieldType === 'phone') return 'tel';
  if (fieldType === 'email') return 'email';
  return 'text';
}

function getAutoComplete(fieldType: LeadFormFieldType): string | undefined {
  if (fieldType === 'name') return 'name';
  if (fieldType === 'phone') return 'tel';
  if (fieldType === 'email') return 'email';
  return undefined;
}

export function LeadFormSection({
  block,
  renderText,
  renderPerkText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
  forceSuccessPreview = false,
}: Props) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [checkedConsents, setCheckedConsents] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(block.consents.map((c) => [c.id, c.defaultChecked])),
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [consentErrors, setConsentErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const text =
    renderText ??
    ((id: LeadFormTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const perkText =
    renderPerkText ??
    ((_index: number, html: string, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
    ));

  const item =
    renderElement ??
    ((id: LeadFormElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="lf-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="lf-item-box"
            data-full={extra?.fullWidth ? 'true' : undefined}
            style={boxStyle}
          >
            {node}
          </div>
        </div>
      );
    });

  const enabledFields = block.fields.filter((f) => f.enabled);
  const enabledConsents = block.consents.filter((c) => c.enabled);
  const showSuccess = forceSuccessPreview || (!editorMode && submitted);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editorMode) return;

    const result = validateLeadFormSubmission(
      block.fields,
      block.consents,
      values,
      checkedConsents,
    );
    setFieldErrors(result.fieldErrors);
    setConsentErrors(result.consentErrors);

    if (!result.valid) return;

    if (block.redirectUrl.trim()) {
      window.open(block.redirectUrl.trim(), '_blank', 'noopener,noreferrer');
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setValues({});
    setCheckedConsents(
      Object.fromEntries(block.consents.map((c) => [c.id, c.defaultChecked])),
    );
    setFieldErrors({});
    setConsentErrors({});
    setSubmitted(false);
  };

  return (
    <section
      className="lf-block"
      style={siteStyle ? buildSiteStyleVars(siteStyle) : undefined}
      data-block-id={block.id}
      data-block-type="leadForm"
      data-theme={block.theme ?? 'auto'}
      data-layout={block.layout}
      data-spacing={block.spacing}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="lf-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="lf-glow" aria-hidden="true" />

      <div className="lf-wrap">
        <div className="lf-grid">
          <div className="lf-info">
            {block.showEyebrow &&
              item(
                'eyebrow',
                <div className="lf-eyebrow">
                  <span className="lf-eyebrow-icon">
                    <img src={leadSparkleSvg} alt="" width={15} height={15} draggable={false} />
                  </span>
                  {text('eyebrow', 'lf-eyebrow-text')}
                </div>,
              )}

            {item('title', text('title', 'lf-title'))}
            {item('subtitle', text('subtitle', 'lf-subtitle'))}

            {block.showPerks &&
              block.perks.length > 0 &&
              item(
                'perks',
                <div className="lf-perks">
                  {block.perks.map((perkHtml, index) => (
                    <div key={index} className="lf-perk">
                      <span className="lf-perk-icon">
                        <img src={leadCheckSvg} alt="" width={15} height={15} draggable={false} />
                      </span>
                      {perkText(index, perkHtml, 'lf-perk-text')}
                    </div>
                  ))}
                </div>,
              )}
          </div>

          <div className="lf-card-slot">
            {item(
              'formCard',
              <div
                className="lf-card"
                data-lf-card
                data-editor-mode={editorMode ? 'true' : undefined}
              >
                <form
                  className="lf-form"
                  data-lf-form
                  data-redirect-url={block.redirectUrl.trim() || undefined}
                  noValidate
                  hidden={showSuccess || undefined}
                  onSubmit={handleSubmit}
                >
                  <div className="lf-form-head">
                    {text('formTitle', 'lf-form-title')}
                    {text('formSubtitle', 'lf-form-subtitle')}
                  </div>

                  {enabledFields.length > 0 && (
                    <div className="lf-fields">
                      {enabledFields.map((field) => {
                        const inputId = `lf-${block.id}-${field.id}`;
                        const err = fieldErrors[field.id];
                        const val = values[field.id] ?? '';

                        return (
                          <div
                            key={field.id}
                            className="lf-field"
                            data-lf-field
                            data-invalid={err ? 'true' : undefined}
                          >
                            <label className="lf-label" htmlFor={inputId}>
                              {field.label}
                              {field.required && <span className="lf-req"> *</span>}
                            </label>

                            {field.type === 'textarea' ? (
                              <textarea
                                id={inputId}
                                name={field.id}
                                className="lf-input lf-textarea"
                                placeholder={field.placeholder}
                                required={field.required}
                                tabIndex={editorMode ? -1 : undefined}
                                readOnly={editorMode || undefined}
                                data-lf-input
                                data-field-type={field.type}
                                data-required={field.required ? 'true' : 'false'}
                                value={editorMode ? undefined : val}
                                onChange={
                                  editorMode
                                    ? undefined
                                    : (e) => {
                                        const nextVal = e.target.value;
                                        setValues((prev) => ({ ...prev, [field.id]: nextVal }));
                                        if (err) {
                                          setFieldErrors((prev) => {
                                            const copy = { ...prev };
                                            delete copy[field.id];
                                            return copy;
                                          });
                                        }
                                      }
                                }
                              />
                            ) : (
                              <input
                                id={inputId}
                                name={field.id}
                                type={getInputType(field.type)}
                                autoComplete={getAutoComplete(field.type)}
                                className="lf-input"
                                placeholder={field.placeholder}
                                required={field.required}
                                tabIndex={editorMode ? -1 : undefined}
                                readOnly={editorMode || undefined}
                                data-lf-input
                                data-field-type={field.type}
                                data-required={field.required ? 'true' : 'false'}
                                value={editorMode ? undefined : val}
                                onChange={
                                  editorMode
                                    ? undefined
                                    : (e) => {
                                        const raw = e.target.value;
                                        const nextVal =
                                          field.type === 'phone'
                                            ? raw === '+' || raw === '+7'
                                              ? ''
                                              : formatRussianPhone(raw)
                                            : raw;
                                        setValues((prev) => ({ ...prev, [field.id]: nextVal }));
                                        if (err) {
                                          setFieldErrors((prev) => {
                                            const copy = { ...prev };
                                            delete copy[field.id];
                                            return copy;
                                          });
                                        }
                                      }
                                }
                              />
                            )}

                            <div
                              className="lf-field-error"
                              data-lf-field-error
                              hidden={!err || undefined}
                            >
                              {err ?? ''}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {enabledConsents.length > 0 && (
                    <div className="lf-consents">
                      {enabledConsents.map((consent) => {
                        const err = consentErrors[consent.id];
                        const isChecked = checkedConsents[consent.id] ?? consent.defaultChecked;

                        return (
                          <div
                            key={consent.id}
                            className="lf-consent-wrap"
                            data-lf-consent
                            data-invalid={err ? 'true' : undefined}
                          >
                            <label className="lf-consent">
                              <input
                                type="checkbox"
                                className="lf-checkbox"
                                tabIndex={editorMode ? -1 : undefined}
                                defaultChecked={editorMode ? consent.defaultChecked : undefined}
                                checked={editorMode ? undefined : isChecked}
                                data-lf-checkbox
                                data-required={consent.required ? 'true' : 'false'}
                                onChange={
                                  editorMode
                                    ? undefined
                                    : (e) => {
                                        const checked = e.target.checked;
                                        setCheckedConsents((prev) => ({
                                          ...prev,
                                          [consent.id]: checked,
                                        }));
                                        if (err) {
                                          setConsentErrors((prev) => {
                                            const copy = { ...prev };
                                            delete copy[consent.id];
                                            return copy;
                                          });
                                        }
                                      }
                                }
                              />
                              <span className="lf-consent-text">
                                {consent.text}
                                {consent.linkText.trim() ? (
                                  <>
                                    {' '}
                                    <a
                                      href={consent.linkHref.trim() || '#'}
                                      className="lf-consent-link"
                                      target={
                                        consent.linkHref.trim().startsWith('http')
                                          ? '_blank'
                                          : undefined
                                      }
                                      rel={
                                        consent.linkHref.trim().startsWith('http')
                                          ? 'noopener noreferrer'
                                          : undefined
                                      }
                                      onClick={(e) => {
                                        if (
                                          editorMode ||
                                          !consent.linkHref.trim() ||
                                          consent.linkHref.trim().startsWith('#')
                                        ) {
                                          e.preventDefault();
                                        }
                                        e.stopPropagation();
                                      }}
                                    >
                                      {consent.linkText}
                                    </a>
                                  </>
                                ) : null}
                              </span>
                            </label>
                            <div
                              className="lf-consent-error"
                              data-lf-consent-error
                              hidden={!err || undefined}
                            >
                              {err ?? ''}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <button
                    type={editorMode ? 'button' : 'submit'}
                    className="lf-submit"
                    tabIndex={editorMode ? -1 : undefined}
                  >
                    {text('submitButton', 'lf-submit-text')}
                  </button>

                  {block.showPrivacyNote && text('privacyNote', 'lf-privacy')}
                </form>

                <div
                  className="lf-success"
                  data-lf-success
                  hidden={!showSuccess || undefined}
                >
                  <div className="lf-success-badge" aria-hidden="true">
                    <Check size={28} strokeWidth={2.6} />
                  </div>
                  <h3 className="lf-success-title">
                    {block.successTitle.trim() || 'Заявка отправлена!'}
                  </h3>
                  <p className="lf-success-msg">
                    {block.successMessage.trim() ||
                      'Спасибо! Менеджер свяжется с вами в ближайшее время.'}
                  </p>
                  {!editorMode && (
                    <button
                      type="button"
                      className="lf-reset-btn"
                      data-lf-reset
                      onClick={handleReset}
                    >
                      Отправить ещё заявку
                    </button>
                  )}
                </div>
              </div>,
              { fullWidth: true },
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
