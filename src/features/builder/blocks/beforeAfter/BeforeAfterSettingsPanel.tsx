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
  RotateCcw,
  Trash2,
} from 'lucide-react';
import type { BeforeAfterSide } from '../../../../../core/BeforeAfterSection';
import {
  BEFORE_AFTER_ACCENT_COLORS,
  createNewBeforeAfterItem,
} from '../../../../../core/beforeAfterDefaults';
import { cx } from '../../../../../core/cx';
import { isValidHexColor, normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  BeforeAfterBlock,
  BeforeAfterContentWidth,
  BeforeAfterItem,
  BeforeAfterTextId,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  BEFORE_AFTER_PRESETS,
  buildBeforeAfterPresetPatch,
  findBeforeAfterPreset,
} from './presets';
import styles from './BeforeAfterSettings.module.css';

interface Props {
  block: BeforeAfterBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

interface BeforeAfterItemEditorProps {
  blockId: string;
  side: BeforeAfterSide;
  item: BeforeAfterItem;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function BeforeAfterItemEditor({
  blockId,
  side,
  item,
  index,
  total,
  expanded,
  onToggle,
  onMove,
  onRemove,
}: BeforeAfterItemEditorProps) {
  const updateBeforeAfterItem = useBuilderStore((s) => s.updateBeforeAfterItem);
  const titlePreview = stripHtmlText(item.text) || `Пункт ${index + 1}`;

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
            title="Удалить пункт"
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
            <span className={styles.itemLabel}>Текст</span>
            <RichField
              key={`${blockId}:${side}:${item.id}:text`}
              value={item.text}
              onChange={(html) =>
                updateBeforeAfterItem(
                  blockId,
                  side,
                  item.id,
                  html,
                  `beforeAfter:item:${side}:${blockId}:${item.id}`,
                )
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function BeforeAfterSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [expandedLeftId, setExpandedLeftId] = useState<string | null>(
    block.leftItems[0]?.id ?? null,
  );
  const [expandedRightId, setExpandedRightId] = useState<string | null>(
    block.rightItems[0]?.id ?? null,
  );

  const activePreset = findBeforeAfterPreset(block);
  const localAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: BeforeAfterTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const moveItem = (side: BeforeAfterSide, index: number, dir: -1 | 1) => {
    const list = side === 'left' ? block.leftItems : block.rightItems;
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= list.length) return;
    const next = [...list];
    [next[index], next[nextIdx]] = [next[nextIdx], next[index]];
    updateBlock(block.id, side === 'left' ? { leftItems: next } : { rightItems: next });
  };

  const removeItem = (side: BeforeAfterSide, itemId: string) => {
    if (side === 'left') {
      updateBlock(block.id, {
        leftItems: block.leftItems.filter((item) => item.id !== itemId),
      });
      if (expandedLeftId === itemId) setExpandedLeftId(null);
    } else {
      updateBlock(block.id, {
        rightItems: block.rightItems.filter((item) => item.id !== itemId),
      });
      if (expandedRightId === itemId) setExpandedRightId(null);
    }
  };

  const addItem = (side: BeforeAfterSide) => {
    if (side === 'left') {
      const created = createNewBeforeAfterItem('left', block.leftItems.length + 1);
      updateBlock(block.id, { leftItems: [...block.leftItems, created] });
      setExpandedLeftId(created.id);
    } else {
      const created = createNewBeforeAfterItem('right', block.rightItems.length + 1);
      updateBlock(block.id, { rightItems: [...block.rightItems, created] });
      setExpandedRightId(created.id);
    }
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Columns3 size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>До / после</h2>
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

      <Section title={`Вариации блока · ${BEFORE_AFTER_PRESETS.length}`}>
        <div className={styles.presets}>
          {BEFORE_AFTER_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildBeforeAfterPresetPatch(p))}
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
            {BEFORE_AFTER_ACCENT_COLORS.map((swatch) => {
              const normalized = normalizeHexColor(swatch.hex);
              const isActive = localAccent !== '' && localAccent === normalized;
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

      <Section title="Заголовок секции">
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">
          <div className={styles.multilineRich}>{richField('subtitle')}</div>
        </Field>
      </Section>

      <Section title="Колонки">
        <Field label="Заголовок слева">{richField('leftTitle')}</Field>
        <Field label="Заголовок справа">{richField('rightTitle')}</Field>
      </Section>

      <Section title={`Слева (было) · ${block.leftItems.length}`}>
        <div className={styles.itemStack}>
          {block.leftItems.map((item, index) => (
            <BeforeAfterItemEditor
              key={item.id}
              blockId={block.id}
              side="left"
              item={item}
              index={index}
              total={block.leftItems.length}
              expanded={expandedLeftId === item.id}
              onToggle={() =>
                setExpandedLeftId(expandedLeftId === item.id ? null : item.id)
              }
              onMove={(dir) => moveItem('left', index, dir)}
              onRemove={() => removeItem('left', item.id)}
            />
          ))}
        </div>

        <button type="button" className={styles.addBtn} onClick={() => addItem('left')}>
          <Plus size={15} /> Добавить пункт
        </button>
      </Section>

      <Section title={`Справа (стало) · ${block.rightItems.length}`}>
        <div className={styles.itemStack}>
          {block.rightItems.map((item, index) => (
            <BeforeAfterItemEditor
              key={item.id}
              blockId={block.id}
              side="right"
              item={item}
              index={index}
              total={block.rightItems.length}
              expanded={expandedRightId === item.id}
              onToggle={() =>
                setExpandedRightId(expandedRightId === item.id ? null : item.id)
              }
              onMove={(dir) => moveItem('right', index, dir)}
              onRemove={() => removeItem('right', item.id)}
            />
          ))}
        </div>

        <button type="button" className={styles.addBtn} onClick={() => addItem('right')}>
          <Plus size={15} /> Добавить пункт
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<BeforeAfterContentWidth>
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
