import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  FileText,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import type {
  LeadFormBlock,
  LeadFormConsent,
  LeadFormField,
  LeadFormFieldType,
  LeadFormLayout,
  LeadFormTextId,
  LeadFormTheme,
  Spacing,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented, Switch } from '../../ui/controls';
import {
  buildLeadFormPresetPatch,
  findLeadFormPreset,
  LEAD_FORM_PRESETS,
} from './presets';
import styles from './LeadFormSettings.module.css';

const FIELD_TYPE_OPTIONS: { value: LeadFormFieldType; label: string }[] = [
  { value: 'name', label: 'Имя' },
  { value: 'phone', label: 'Телефон (маска +7)' },
  { value: 'email', label: 'Email' },
  { value: 'text', label: 'Текстовое поле' },
  { value: 'textarea', label: 'Комментарий (многострочное)' },
];

const DEFAULT_PLACEHOLDER_BY_TYPE: Record<LeadFormFieldType, string> = {
  name: 'Как к вам обращаться?',
  phone: '+7 (___) ___-__-__',
  email: 'you@example.com',
  text: 'Введите значение',
  textarea: 'Ваш вопрос или комментарий',
};

interface Props {
  block: LeadFormBlock;
}

export function LeadFormSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateLeadFormPerk = useBuilderStore((s) => s.updateLeadFormPerk);
  const successPreviewBlockId = useBuilderStore((s) => s.successPreviewBlockId);
  const setSuccessPreviewBlockId = useBuilderStore((s) => s.setSuccessPreviewBlockId);

  const [openFieldId, setOpenFieldId] = useState<string | null>(null);
  const [openConsentId, setOpenConsentId] = useState<string | null>(null);

  const activePreset = findLeadFormPreset(block);
  const isSuccessPreview = successPreviewBlockId === block.id;

  const richField = (key: LeadFormTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const updateFieldItem = (fieldId: string, patch: Partial<LeadFormField>, coalesceKey?: string) => {
    updateBlock(
      block.id,
      {
        fields: block.fields.map((f) => (f.id === fieldId ? { ...f, ...patch } : f)),
      },
      coalesceKey,
    );
  };

  const moveFieldItem = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= block.fields.length) return;
    const next = [...block.fields];
    [next[index], next[target]] = [next[target], next[index]];
    updateBlock(block.id, { fields: next });
  };

  const removeFieldItem = (fieldId: string) => {
    if (block.fields.length <= 1) return;
    updateBlock(block.id, {
      fields: block.fields.filter((f) => f.id !== fieldId),
    });
    if (openFieldId === fieldId) setOpenFieldId(null);
  };

  const addFieldItem = () => {
    const newField: LeadFormField = {
      id: `field-${crypto.randomUUID().slice(0, 8)}`,
      type: 'text',
      label: 'Комментарий',
      placeholder: 'Удобное время для связи',
      required: false,
      enabled: true,
    };
    updateBlock(block.id, { fields: [...block.fields, newField] });
    setOpenFieldId(newField.id);
  };

  const updateConsentItem = (
    consentId: string,
    patch: Partial<LeadFormConsent>,
    coalesceKey?: string,
  ) => {
    updateBlock(
      block.id,
      {
        consents: block.consents.map((c) => (c.id === consentId ? { ...c, ...patch } : c)),
      },
      coalesceKey,
    );
  };

  const removeConsentItem = (consentId: string) => {
    updateBlock(block.id, {
      consents: block.consents.filter((c) => c.id !== consentId),
    });
    if (openConsentId === consentId) setOpenConsentId(null);
  };

  const addConsentItem = () => {
    const newConsent: LeadFormConsent = {
      id: `consent-${crypto.randomUUID().slice(0, 8)}`,
      text: 'Я ознакомлен(а) и принимаю',
      linkText: 'условия оферты',
      linkHref: '#offer',
      required: false,
      enabled: true,
      defaultChecked: false,
    };
    updateBlock(block.id, { consents: [...block.consents, newConsent] });
    setOpenConsentId(newConsent.id);
  };

  const addPerk = () => {
    updateBlock(block.id, {
      showPerks: true,
      perks: [...block.perks, '<p>Индивидуальная обратная связь</p>'],
    });
  };

  const removePerk = (index: number) => {
    updateBlock(block.id, {
      perks: block.perks.filter((_, i) => i !== index),
    });
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <FileText size={18} />
        </span>
        <div>
          <h2>Лид-форма</h2>
          <p>Двойной клик по тексту — правка, перетаскивание — положение</p>
        </div>
      </header>

      <Section title={`Вариации блока · ${LEAD_FORM_PRESETS.length}`}>
        <div className={styles.presets}>
          {LEAD_FORM_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildLeadFormPresetPatch(block, p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <section className={styles.bgSection}>
        <Field label="Фон">
          <Segmented<LeadFormTheme>
            value={block.theme ?? 'auto'}
            options={[
              { value: 'auto', label: 'Стиль сайта' },
              { value: 'light', label: 'Светлый' },
              { value: 'dark', label: 'Тёмный' },
            ]}
            onChange={(theme) => updateBlock(block.id, { theme })}
          />
        </Field>
      </section>

      <Section title="Содержание">
        <div className={styles.topSwitchWrap}>
          <Switch
            label="Надзаголовок"
            checked={block.showEyebrow}
            onChange={(showEyebrow) => updateBlock(block.id, { showEyebrow })}
          />
        </div>
        {block.showEyebrow && <Field label="Текст надзаголовка">{richField('eyebrow')}</Field>}
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">{richField('subtitle')}</Field>
      </Section>

      <Section title="Преимущества">
        <div className={styles.topSwitchWrap}>
          <Switch
            label="Список преимуществ"
            checked={block.showPerks}
            onChange={(showPerks) => updateBlock(block.id, { showPerks })}
          />
        </div>

        {block.showPerks && (
          <>
            <div className={styles.listStack}>
              {block.perks.map((perkHtml, idx) => (
                <div key={`${block.id}:perk:${idx}:${block.perks.length}`} className={styles.perkRow}>
                  <RichField
                    value={perkHtml}
                    onChange={(html) => updateLeadFormPerk(block.id, idx, html)}
                  />
                  <div className={styles.perkActions}>
                    <button
                      type="button"
                      className={`${styles.iconBtn} ${styles.dangerBtn}`}
                      title="Удалить преимущество"
                      onClick={() => removePerk(idx)}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button type="button" className={styles.addBtn} onClick={addPerk}>
              <Plus size={14} /> Добавить преимущество
            </button>
          </>
        )}
      </Section>

      <Section title="Карточка и кнопка">
        <Field label="Заголовок карточки">{richField('formTitle')}</Field>
        <Field label="Подзаголовок карточки">{richField('formSubtitle')}</Field>
        <Field label="Текст кнопки">{richField('submitButton')}</Field>
        <Switch
          label="Подпись под кнопкой"
          checked={block.showPrivacyNote}
          onChange={(showPrivacyNote) => updateBlock(block.id, { showPrivacyNote })}
        />
        {block.showPrivacyNote && (
          <div style={{ marginTop: 10 }}>
            <Field label="Текст подписи">{richField('privacyNote')}</Field>
          </div>
        )}
      </Section>

      <Section title={`Поля формы · ${block.fields.filter((f) => f.enabled).length}`}>
        <div className={styles.listStack} style={{ marginTop: 0 }}>
          {block.fields.map((field, index) => {
            const isOpen = openFieldId === field.id;
            return (
              <div
                key={field.id}
                className={styles.itemCard}
                data-disabled={!field.enabled ? 'true' : undefined}
              >
                <div className={styles.itemHead}>
                  <input
                    type="checkbox"
                    className={styles.miniToggle}
                    checked={field.enabled}
                    title={field.enabled ? 'Скрыть поле' : 'Показать поле'}
                    onChange={(e) =>
                      updateFieldItem(field.id, { enabled: e.target.checked })
                    }
                  />
                  <button
                    type="button"
                    className={styles.itemTitleBtn}
                    onClick={() => setOpenFieldId(isOpen ? null : field.id)}
                  >
                    <span className={styles.itemTitleText}>
                      {field.label.trim() || 'Поле без названия'}
                    </span>
                    {field.required && <span className={styles.reqBadge}>*</span>}
                  </button>
                  <div className={styles.itemTools}>
                    <button
                      type="button"
                      className={styles.tinyBtn}
                      title="Выше"
                      disabled={index === 0}
                      onClick={() => moveFieldItem(index, -1)}
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      type="button"
                      className={styles.tinyBtn}
                      title="Ниже"
                      disabled={index === block.fields.length - 1}
                      onClick={() => moveFieldItem(index, 1)}
                    >
                      <ArrowDown size={13} />
                    </button>
                    <button
                      type="button"
                      className={styles.tinyBtn}
                      title="Удалить поле"
                      disabled={block.fields.length <= 1}
                      onClick={() => removeFieldItem(field.id)}
                    >
                      <Trash2 size={13} />
                    </button>
                    <button
                      type="button"
                      className={styles.tinyBtn}
                      aria-label="Настройки поля"
                      onClick={() => setOpenFieldId(isOpen ? null : field.id)}
                    >
                      <ChevronDown
                        size={14}
                        className={styles.chevron}
                        data-open={isOpen ? 'true' : undefined}
                      />
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className={styles.itemBody}>
                    <div className={styles.subField}>
                      <span className={styles.subLabel}>Тип поля</span>
                      <select
                        className={styles.selectInput}
                        value={field.type}
                        onChange={(e) => {
                          const nextType = e.target.value as LeadFormFieldType;
                          const prevDefault = DEFAULT_PLACEHOLDER_BY_TYPE[field.type];
                          const nextPlaceholder =
                            !field.placeholder || field.placeholder === prevDefault
                              ? DEFAULT_PLACEHOLDER_BY_TYPE[nextType]
                              : field.placeholder;
                          updateFieldItem(field.id, {
                            type: nextType,
                            placeholder: nextPlaceholder,
                          });
                        }}
                      >
                        {FIELD_TYPE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className={styles.subField}>
                      <span className={styles.subLabel}>Название</span>
                      <input
                        type="text"
                        className={styles.textInput}
                        value={field.label}
                        onChange={(e) =>
                          updateFieldItem(
                            field.id,
                            { label: e.target.value },
                            `lf:field:label:${block.id}:${field.id}`,
                          )
                        }
                      />
                    </div>

                    <div className={styles.subField}>
                      <span className={styles.subLabel}>Подсказка (плейсхолдер)</span>
                      <input
                        type="text"
                        className={styles.textInput}
                        value={field.placeholder}
                        onChange={(e) =>
                          updateFieldItem(
                            field.id,
                            { placeholder: e.target.value },
                            `lf:field:ph:${block.id}:${field.id}`,
                          )
                        }
                      />
                    </div>

                    <div className={styles.compactSwitch}>
                      <Switch
                        label="Обязательное поле"
                        checked={field.required}
                        onChange={(required) => updateFieldItem(field.id, { required })}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button type="button" className={styles.addBtn} onClick={addFieldItem}>
          <Plus size={14} /> Добавить поле
        </button>
      </Section>

      <Section title={`Согласия · ${block.consents.filter((c) => c.enabled).length}`}>
        <div className={styles.listStack} style={{ marginTop: 0 }}>
          {block.consents.map((consent) => {
            const isOpen = openConsentId === consent.id;
            const summary = consent.linkText.trim() || consent.text.trim() || 'Согласие';
            return (
              <div
                key={consent.id}
                className={styles.itemCard}
                data-disabled={!consent.enabled ? 'true' : undefined}
              >
                <div className={styles.itemHead}>
                  <input
                    type="checkbox"
                    className={styles.miniToggle}
                    checked={consent.enabled}
                    title={consent.enabled ? 'Скрыть согласие' : 'Показать согласие'}
                    onChange={(e) =>
                      updateConsentItem(consent.id, { enabled: e.target.checked })
                    }
                  />
                  <button
                    type="button"
                    className={styles.itemTitleBtn}
                    onClick={() => setOpenConsentId(isOpen ? null : consent.id)}
                  >
                    <span className={styles.itemTitleText}>{summary}</span>
                    {consent.required && <span className={styles.reqBadge}>*</span>}
                  </button>
                  <div className={styles.itemTools}>
                    <button
                      type="button"
                      className={styles.tinyBtn}
                      title="Удалить согласие"
                      onClick={() => removeConsentItem(consent.id)}
                    >
                      <Trash2 size={13} />
                    </button>
                    <button
                      type="button"
                      className={styles.tinyBtn}
                      aria-label="Настройки согласия"
                      onClick={() => setOpenConsentId(isOpen ? null : consent.id)}
                    >
                      <ChevronDown
                        size={14}
                        className={styles.chevron}
                        data-open={isOpen ? 'true' : undefined}
                      />
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className={styles.itemBody}>
                    <div className={styles.subField}>
                      <span className={styles.subLabel}>Текст согласия</span>
                      <input
                        type="text"
                        className={styles.textInput}
                        value={consent.text}
                        onChange={(e) =>
                          updateConsentItem(
                            consent.id,
                            { text: e.target.value },
                            `lf:consent:text:${block.id}:${consent.id}`,
                          )
                        }
                      />
                    </div>

                    <div className={styles.subField}>
                      <span className={styles.subLabel}>Текст ссылки</span>
                      <input
                        type="text"
                        className={styles.textInput}
                        value={consent.linkText}
                        onChange={(e) =>
                          updateConsentItem(
                            consent.id,
                            { linkText: e.target.value },
                            `lf:consent:link:${block.id}:${consent.id}`,
                          )
                        }
                      />
                    </div>

                    <div className={styles.subField}>
                      <span className={styles.subLabel}>URL ссылки</span>
                      <input
                        type="text"
                        className={styles.textInput}
                        placeholder="https://... или #privacy"
                        value={consent.linkHref}
                        onChange={(e) =>
                          updateConsentItem(
                            consent.id,
                            { linkHref: e.target.value },
                            `lf:consent:href:${block.id}:${consent.id}`,
                          )
                        }
                      />
                    </div>

                    <div className={styles.compactSwitch}>
                      <Switch
                        label="Обязательное согласие"
                        checked={consent.required}
                        onChange={(required) => updateConsentItem(consent.id, { required })}
                      />
                    </div>

                    <div className={styles.compactSwitch}>
                      <Switch
                        label="Отмечено по умолчанию"
                        checked={consent.defaultChecked}
                        onChange={(defaultChecked) =>
                          updateConsentItem(consent.id, { defaultChecked })
                        }
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button type="button" className={styles.addBtn} onClick={addConsentItem}>
          <Plus size={14} /> Добавить согласие
        </button>
      </Section>

      <Section title="После отправки">
        <Field label="Заголовок успеха">
          <input
            type="text"
            className={styles.textInput}
            value={block.successTitle}
            onChange={(e) =>
              updateBlock(
                block.id,
                { successTitle: e.target.value },
                `lf:successTitle:${block.id}`,
              )
            }
          />
        </Field>
        <Field label="Текст сообщения">
          <textarea
            className={styles.textareaInput}
            value={block.successMessage}
            onChange={(e) =>
              updateBlock(
                block.id,
                { successMessage: e.target.value },
                `lf:successMsg:${block.id}`,
              )
            }
          />
        </Field>
        <Field label="Перенаправление (URL)">
          <input
            type="url"
            className={styles.textInput}
            placeholder="Необязательно, например https://t.me/..."
            value={block.redirectUrl}
            onChange={(e) =>
              updateBlock(
                block.id,
                { redirectUrl: e.target.value },
                `lf:redirect:${block.id}`,
              )
            }
          />
        </Field>
        <Switch
          label="Показать экран успеха на холсте"
          checked={isSuccessPreview}
          onChange={(on) => setSuccessPreviewBlockId(on ? block.id : null)}
        />
      </Section>

      <Section title="Внешний вид">
        <Field label="Раскладка">
          <Segmented<LeadFormLayout>
            value={block.layout}
            options={[
              { value: 'split', label: 'Сплит' },
              { value: 'card', label: 'Карточка' },
            ]}
            onChange={(layout) => updateBlock(block.id, { layout })}
          />
        </Field>
        <Field label="Тема">
          <Segmented<LeadFormTheme>
            value={block.theme}
            options={[
              { value: 'dark', label: 'Тёмная' },
              { value: 'light', label: 'Светлая' },
              { value: 'accent', label: 'Акцент' },
            ]}
            onChange={(theme) => updateBlock(block.id, { theme })}
          />
        </Field>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Вертикальные отступы">
          <Segmented<Spacing>
            value={block.spacing}
            options={[
              { value: 'compact', label: 'Плотно' },
              { value: 'normal', label: 'Обычно' },
              { value: 'spacious', label: 'Просторно' },
            ]}
            onChange={(spacing) => updateBlock(block.id, { spacing })}
          />
        </Field>
        <button
          type="button"
          className={styles.reset}
          onClick={() => updateBlock(block.id, { offsets: {}, sizes: {} })}
        >
          <RotateCcw size={14} /> Сбросить положение и размер элементов
        </button>
      </Section>
    </aside>
  );
}
