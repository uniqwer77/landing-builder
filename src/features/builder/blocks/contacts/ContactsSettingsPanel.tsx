import {
  ArrowDown,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  MoveHorizontal,
  Phone,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  CONTACT_CHANNEL_BY_TYPE,
  CONTACT_CHANNELS,
  CONTACTS_ACCENT_COLORS,
  createNewContactItem,
  createNewContactNavLink,
} from '../../../../../core/contactsDefaults';
import { cx } from '../../../../../core/cx';
import { isValidHexColor, normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  ContactChannelType,
  ContactsBlock,
  ContactsColumns,
  ContactsContentWidth,
  ContactsItem,
  ContactsLayout,
  ContactsNavLink,
  ContactsTextId,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildContactsPresetPatch,
  CONTACTS_PRESETS,
  findContactsPreset,
} from './presets';
import styles from './ContactsSettings.module.css';

interface Props {
  block: ContactsBlock;
}

const LAYOUT_OPTIONS: { value: ContactsLayout; label: string }[] = [
  { value: 'cards', label: 'Карточки' },
  { value: 'bar', label: 'Полоска' },
  { value: 'inline', label: 'Строка' },
  { value: 'buttons', label: 'Кнопки' },
];

const COLUMNS_OPTIONS: ContactsColumns[] = [2, 3, 4];

interface ContactItemEditorProps {
  blockId: string;
  item: ContactsItem;
  index: number;
  total: number;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function ContactItemEditor({
  blockId,
  item,
  index,
  total,
  onMove,
  onRemove,
}: ContactItemEditorProps) {
  const updateContactsItem = useBuilderStore((s) => s.updateContactsItem);

  const handleChannelChange = (nextChannel: ContactChannelType) => {
    const prevMeta = CONTACT_CHANNEL_BY_TYPE[item.channel];
    const nextMeta = CONTACT_CHANNEL_BY_TYPE[nextChannel];
    const shouldReplaceLabel = !item.label.trim() || item.label === prevMeta?.label;
    updateContactsItem(blockId, item.id, {
      channel: nextChannel,
      ...(shouldReplaceLabel ? { label: nextMeta.label } : {}),
    });
  };

  return (
    <div className={styles.itemCard}>
      <div className={styles.itemCardHead}>
        <span className={styles.itemIndex}>#{index + 1}</span>
        <div className={styles.itemActions}>
          <button
            type="button"
            className={styles.tinyBtn}
            title="Переместить выше"
            aria-label="Переместить канал выше"
            disabled={index === 0}
            onClick={() => onMove(-1)}
          >
            <ArrowUp size={14} />
          </button>
          <button
            type="button"
            className={styles.tinyBtn}
            title="Переместить ниже"
            aria-label="Переместить канал ниже"
            disabled={index === total - 1}
            onClick={() => onMove(1)}
          >
            <ArrowDown size={14} />
          </button>
          <button
            type="button"
            className={cx(styles.tinyBtn, styles.tinyDangerBtn)}
            title="Удалить канал"
            aria-label="Удалить канал"
            disabled={total <= 1}
            onClick={onRemove}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Канал</span>
        <select
          className={styles.selectInput}
          value={item.channel}
          onChange={(e) => handleChannelChange(e.target.value as ContactChannelType)}
        >
          {CONTACT_CHANNELS.map((ch) => (
            <option key={ch.type} value={ch.type}>
              {ch.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Подпись</span>
        <input
          type="text"
          className={styles.textInput}
          value={item.label}
          placeholder="Телефон"
          onChange={(e) =>
            updateContactsItem(
              blockId,
              item.id,
              { label: e.target.value },
              `contacts:item:label:${blockId}:${item.id}`,
            )
          }
        />
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Значение (номер / ник)</span>
        <input
          type="text"
          className={styles.textInput}
          value={item.value}
          placeholder="+7 (342) 000-00-00"
          onChange={(e) =>
            updateContactsItem(
              blockId,
              item.id,
              { value: e.target.value },
              `contacts:item:value:${blockId}:${item.id}`,
            )
          }
        />
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Ссылка (href)</span>
        <input
          type="text"
          className={styles.textInput}
          value={item.href}
          placeholder="tel:+73420000000"
          onChange={(e) =>
            updateContactsItem(
              blockId,
              item.id,
              { href: e.target.value },
              `contacts:item:href:${blockId}:${item.id}`,
            )
          }
        />
      </div>
    </div>
  );
}

export function ContactsSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findContactsPreset(block);
  const localAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: ContactsTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const moveItem = (index: number, dir: -1 | 1) => {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= block.items.length) return;
    const next = [...block.items];
    [next[index], next[nextIdx]] = [next[nextIdx], next[index]];
    updateBlock(block.id, { items: next });
  };

  const removeItem = (itemId: string) => {
    if (block.items.length <= 1) return;
    updateBlock(block.id, {
      items: block.items.filter((it) => it.id !== itemId),
    });
  };

  const addItem = () => {
    updateBlock(block.id, {
      items: [...block.items, createNewContactItem('telegram')],
    });
  };

  const updateNavLink = (
    linkId: string,
    patch: Partial<Omit<ContactsNavLink, 'id'>>,
    coalesceKey?: string,
  ) => {
    updateBlock(
      block.id,
      {
        navLinks: block.navLinks.map((l) => (l.id === linkId ? { ...l, ...patch } : l)),
      },
      coalesceKey,
    );
  };

  const removeNavLink = (linkId: string) => {
    updateBlock(block.id, {
      navLinks: block.navLinks.filter((l) => l.id !== linkId),
    });
  };

  const addNavLink = () => {
    updateBlock(block.id, {
      navLinks: [...block.navLinks, createNewContactNavLink(block.navLinks.length + 1)],
    });
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Phone size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Контакты и соцсети</h2>
          <p>Двойной клик по тексту — правка · клик по фото — размер и положение</p>
        </div>
        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.headerActionBtn}
            title={block.hidden ? 'Показать блок' : 'Скрыть блок'}
            data-active={block.hidden ? 'true' : undefined}
            onClick={() => toggleBlockHidden(block.id)}
          >
            {block.hidden ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
          <button
            type="button"
            className={styles.headerActionBtn}
            title="Дублировать блок"
            onClick={() => duplicateBlock(block.id)}
          >
            <Copy size={16} />
          </button>
          <button
            type="button"
            className={cx(styles.headerActionBtn, styles.headerDangerBtn)}
            title="Удалить блок"
            onClick={() => removeBlock(block.id)}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </header>

      <Section title={`Вариации блока · ${CONTACTS_PRESETS.length}`}>
        <div className={styles.presets}>
          {CONTACTS_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildContactsPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Оформление">
        <Field label="Фон">
          <Segmented<Theme>
            value={block.theme ?? 'auto'}
            options={[
              { value: 'auto', label: 'Стиль сайта' },
              { value: 'light', label: 'Светлый' },
              { value: 'dark', label: 'Тёмный' },
            ]}
            onChange={(theme) => updateBlock(block.id, { theme })}
          />
        </Field>
        <Field label="Акцентный цвет">
          <div className={styles.swatches} role="radiogroup" aria-label="Акцентный цвет">
            {CONTACTS_ACCENT_COLORS.map((swatch) => {
              const normalized = normalizeHexColor(swatch.hex);
              const isActive = localAccent === normalized;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  aria-label={swatch.label}
                  title={swatch.label}
                  className={styles.swatchBtn}
                  data-active={isActive ? 'true' : undefined}
                  onClick={() =>
                    updateBlock(block.id, {
                      accentColor: isActive ? '' : normalized,
                    })
                  }
                >
                  <span
                    className={styles.swatchFill}
                    style={{ backgroundColor: swatch.hex }}
                  />
                </button>
              );
            })}
          </div>
        </Field>
      </Section>

      <Section title="Вид блока">
        <div className={styles.layoutGrid} role="radiogroup" aria-label="Вид блока">
          {LAYOUT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={block.layout === opt.value}
              className={block.layout === opt.value ? styles.layoutActive : undefined}
              onClick={() => updateBlock(block.id, { layout: opt.value })}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <p className={styles.sizeHint}>
          <Phone size={14} className={styles.sizeHintIcon} />
          <span>
            «Полоска» — компактная шапка с меню, логотипом и соцсетями (как в хедере сайта).
          </span>
        </p>
      </Section>

      {block.layout === 'bar' ? (
        <Section title="Шапка-полоска">
          <Field label="Название бренда">{richField('brandName')}</Field>
          <Field label="Подпись бренда">{richField('brandTagline')}</Field>
          <Field label={`Ссылки меню · ${block.navLinks.length}`}>
            <div className={styles.navStack}>
              {block.navLinks.map((link) => (
                <div key={link.id} className={styles.navRow}>
                  <input
                    type="text"
                    className={styles.textInput}
                    value={link.label}
                    placeholder="Название"
                    onChange={(e) =>
                      updateNavLink(
                        link.id,
                        { label: e.target.value },
                        `contacts:nav:label:${block.id}:${link.id}`,
                      )
                    }
                  />
                  <input
                    type="text"
                    className={styles.textInput}
                    value={link.href}
                    placeholder="#section"
                    onChange={(e) =>
                      updateNavLink(
                        link.id,
                        { href: e.target.value },
                        `contacts:nav:href:${block.id}:${link.id}`,
                      )
                    }
                  />
                  <button
                    type="button"
                    className={cx(styles.tinyBtn, styles.tinyDangerBtn)}
                    title="Удалить ссылку"
                    aria-label="Удалить ссылку"
                    onClick={() => removeNavLink(link.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              <button type="button" className={styles.addBtn} onClick={addNavLink}>
                <Plus size={15} /> Добавить ссылку
              </button>
            </div>
          </Field>
        </Section>
      ) : (
        <Section title="Секция">
          <Field label="Заголовок">{richField('title')}</Field>
          <Field label="Подзаголовок">
            <div className={styles.multilineRich}>{richField('subtitle')}</div>
          </Field>
          {block.layout === 'cards' && (
            <Field label="Колонок">
              <select
                className={styles.selectInput}
                value={block.columns}
                onChange={(e) =>
                  updateBlock(block.id, {
                    columns: Number(e.target.value) as ContactsColumns,
                  })
                }
              >
                {COLUMNS_OPTIONS.map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))}
              </select>
            </Field>
          )}
        </Section>
      )}

      <Section title={`Каналы связи · ${block.items.length}`}>
        <div className={styles.itemStack}>
          {block.items.map((item, index) => (
            <ContactItemEditor
              key={item.id}
              blockId={block.id}
              item={item}
              index={index}
              total={block.items.length}
              onMove={(dir) => moveItem(index, dir)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </div>

        <button type="button" className={styles.addBtn} onClick={addItem}>
          <Plus size={15} /> Добавить канал
        </button>

        <p className={styles.sizeHint}>
          <Phone size={14} className={styles.sizeHintIcon} />
          <span>
            В предпросмотре карточки кликабельны по ссылке: tel:, https://t.me/..., mailto: и т.д.
          </span>
        </p>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<ContactsContentWidth>
              value={block.contentWidth}
              options={[
                { value: 'narrow', label: 'Узкий' },
                { value: 'normal', label: 'Обычный' },
                { value: 'wide', label: 'Широкий' },
                { value: 'full', label: 'Во всю' },
              ]}
              onChange={(contentWidth) => updateBlock(block.id, { contentWidth })}
            />
          </div>
        </Field>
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
        <p className={styles.sizeHint}>
          <MoveHorizontal size={14} className={styles.sizeHintIcon} />
          <span>
            Размер меняется прямо на прототипе. На мобайле отступы адаптируются автоматически.
          </span>
        </p>
        {hasCustomBox && (
          <button
            type="button"
            className={styles.reset}
            onClick={() => updateBlock(block.id, { offsets: {}, sizes: {} })}
          >
            <RotateCcw size={14} /> Сбросить положение и размер элементов
          </button>
        )}
      </Section>
    </aside>
  );
}
