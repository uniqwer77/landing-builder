import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Columns3,
  Copy,
  Eye,
  EyeOff,
  MoveHorizontal,
  Plus,
  Quote,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import { createNewTextColsItem } from '../../../../../core/textColsDefaults';
import type {
  Spacing,
  TextColsAlign,
  TextColsBlock,
  TextColsContentWidth,
  TextColsItem,
  TextColsMode,
  TextColsQuoteSize,
  TextColsTextId,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented, Switch } from '../../ui/controls';
import {
  buildTextColsPresetPatch,
  findTextColsPreset,
  TEXT_COLS_PRESETS,
} from './presets';
import styles from './TextColsSettings.module.css';

interface Props {
  block: TextColsBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

interface ColItemEditorProps {
  blockId: string;
  item: TextColsItem;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function ColItemEditor({
  blockId,
  item,
  index,
  total,
  expanded,
  onToggle,
  onMove,
  onRemove,
}: ColItemEditorProps) {
  const updateTextColsItem = useBuilderStore((s) => s.updateTextColsItem);
  const titlePreview = stripHtmlText(item.title) || `Колонка ${index + 1}`;

  return (
    <div className={styles.itemCard} data-expanded={expanded ? 'true' : undefined}>
      <div className={styles.itemCardHead}>
        <button type="button" className={styles.itemToggle} onClick={onToggle}>
          <span className={styles.itemIndex}>{index + 1}</span>
          <span className={styles.itemTitlePreview}>{titlePreview}</span>
        </button>
        <div className={styles.itemHeadActions}>
          <button
            type="button"
            className={styles.tinyBtn}
            title="Переместить выше"
            disabled={index === 0}
            onClick={() => onMove(-1)}
          >
            <ArrowUp size={14} />
          </button>
          <button
            type="button"
            className={styles.tinyBtn}
            title="Переместить ниже"
            disabled={index === total - 1}
            onClick={() => onMove(1)}
          >
            <ArrowDown size={14} />
          </button>
          <button
            type="button"
            className={cx(styles.tinyBtn, styles.tinyDangerBtn)}
            title="Удалить колонку"
            disabled={total <= 1}
            onClick={onRemove}
          >
            <Trash2 size={14} />
          </button>
          <button
            type="button"
            className={styles.tinyBtn}
            title={expanded ? 'Свернуть' : 'Развернуть'}
            onClick={onToggle}
          >
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className={styles.itemBody}>
          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Заголовок</span>
            <RichField
              key={`${blockId}:${item.id}:title`}
              value={item.title}
              onChange={(html) =>
                updateTextColsItem(
                  blockId,
                  item.id,
                  { title: html },
                  `textCols:item:title:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Текст</span>
            <div className={styles.itemMultiline}>
              <RichField
                key={`${blockId}:${item.id}:text`}
                value={item.text}
                onChange={(html) =>
                  updateTextColsItem(
                    blockId,
                    item.id,
                    { text: html },
                    `textCols:item:text:${blockId}:${item.id}`,
                  )
                }
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function TextColsSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [expandedId, setExpandedId] = useState<string | null>(block.items[0]?.id ?? null);

  const activePreset = findTextColsPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: TextColsTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const moveItem = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= block.items.length) return;
    const next = [...block.items];
    [next[index], next[target]] = [next[target], next[index]];
    updateBlock(block.id, { items: next });
  };

  const removeItem = (itemId: string) => {
    if (block.items.length <= 1) return;
    const next = block.items.filter((it) => it.id !== itemId);
    updateBlock(block.id, { items: next });
    if (expandedId === itemId) {
      setExpandedId(next[0]?.id ?? null);
    }
  };

  const addItem = () => {
    const item = createNewTextColsItem(block.items.length + 1);
    updateBlock(block.id, {
      items: [...block.items, item],
    });
    setExpandedId(item.id);
  };

  const setMode = (mode: TextColsMode) => {
    if (mode === block.mode) return;
    updateBlock(block.id, { mode });
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Columns3 size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Текст в колонках</h2>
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

      <Section title={`Вариации блока · ${TEXT_COLS_PRESETS.length}`}>
        <div className={styles.presets}>
          {TEXT_COLS_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildTextColsPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <section className={styles.plainSection}>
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
      </section>

      <section className={styles.plainSection}>
        <Field label="Вариант">
          <div className={styles.modeSegmented}>
            <button
              type="button"
              className={cx(block.mode === 'cols' && styles.modeActive)}
              onClick={() => setMode('cols')}
            >
              <Columns3 size={14} /> Колонки
            </button>
            <button
              type="button"
              className={cx(block.mode === 'quote' && styles.modeActive)}
              onClick={() => setMode('quote')}
            >
              <Quote size={14} /> Цитата
            </button>
          </div>
        </Field>
      </section>

      {block.mode === 'cols' ? (
        <>
          <Section title="Заголовок секции">
            <Field label="Заголовок">{richField('title')}</Field>
            <Field label="Подзаголовок">
              <div className={styles.multilineRich}>{richField('subtitle')}</div>
            </Field>
          </Section>

          <Section title={`Колонки · ${block.items.length}`}>
            <div className={styles.itemStack}>
              {block.items.map((item, index) => (
                <ColItemEditor
                  key={item.id}
                  blockId={block.id}
                  item={item}
                  index={index}
                  total={block.items.length}
                  expanded={expandedId === item.id}
                  onToggle={() => setExpandedId((cur) => (cur === item.id ? null : item.id))}
                  onMove={(dir) => moveItem(index, dir)}
                  onRemove={() => removeItem(item.id)}
                />
              ))}
            </div>

            <button type="button" className={styles.addBtn} onClick={addItem}>
              <Plus size={15} /> Добавить колонку
            </button>
          </Section>

          <section className={styles.plainSection}>
            <Field label="Заголовок секции">
              <Segmented<TextColsAlign>
                value={block.headAlign}
                options={[
                  { value: 'left', label: 'Слева' },
                  { value: 'center', label: 'По центру' },
                ]}
                onChange={(headAlign) => updateBlock(block.id, { headAlign })}
              />
            </Field>
            <Switch
              label="Нумеровать колонки"
              checked={block.numbered}
              onChange={(numbered) => updateBlock(block.id, { numbered })}
            />
          </section>
        </>
      ) : (
        <>
          <Section title="Цитата">
            <Field label="Текст цитаты">
              <div className={styles.multilineRich}>{richField('quote')}</div>
            </Field>
            <Field label="Автор">{richField('authorName')}</Field>
            <Field label="Подпись">{richField('authorRole')}</Field>
          </Section>

          <section className={styles.plainSection}>
            <Field label="Выравнивание">
              <Segmented<TextColsAlign>
                value={block.quoteAlign}
                options={[
                  { value: 'left', label: 'Слева' },
                  { value: 'center', label: 'По центру' },
                ]}
                onChange={(quoteAlign) => updateBlock(block.id, { quoteAlign })}
              />
            </Field>
            <Field label="Размер текста">
              <Segmented<TextColsQuoteSize>
                value={block.quoteSize}
                options={[
                  { value: 'md', label: 'Обычный' },
                  { value: 'lg', label: 'Крупный' },
                ]}
                onChange={(quoteSize) => updateBlock(block.id, { quoteSize })}
              />
            </Field>
          </section>
        </>
      )}

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<TextColsContentWidth>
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
