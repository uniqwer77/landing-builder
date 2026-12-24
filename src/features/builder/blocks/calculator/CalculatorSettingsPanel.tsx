import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Calculator,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  MoveHorizontal,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  CALCULATOR_ACCENT_COLORS,
  createNewCalculatorDiscount,
} from '../../../../../core/calculatorDefaults';
import { cx } from '../../../../../core/cx';
import { normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  CalculatorBlock,
  CalculatorContentWidth,
  CalculatorDiscount,
  CalculatorTextId,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildCalculatorPresetPatch,
  CALCULATOR_PRESETS,
  findCalculatorPreset,
} from './presets';
import styles from './CalculatorSettings.module.css';

interface Props {
  block: CalculatorBlock;
}

interface DiscountEditorProps {
  blockId: string;
  item: CalculatorDiscount;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function DiscountEditor({
  blockId,
  item,
  index,
  total,
  expanded,
  onToggle,
  onMove,
  onRemove,
}: DiscountEditorProps) {
  const updateCalculatorDiscount = useBuilderStore((s) => s.updateCalculatorDiscount);
  const titlePreview = `${item.from}`;

  const parseNonNegativeInt = (raw: string, fallback: number, max?: number) => {
    const num = Number(raw);
    if (!Number.isFinite(num)) return fallback;
    const clamped = Math.max(0, Math.round(num));
    return max !== undefined ? Math.min(max, clamped) : clamped;
  };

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
            title="Удалить порог"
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
            <span className={styles.itemLabel}>От (кол-во)</span>
            <input
              type="number"
              min={0}
              className={styles.textInput}
              value={item.from}
              onChange={(e) =>
                updateCalculatorDiscount(
                  blockId,
                  item.id,
                  { from: parseNonNegativeInt(e.target.value, 0) },
                  `calc:d:from:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Скидка, %</span>
            <input
              type="number"
              min={0}
              max={99}
              className={styles.textInput}
              value={item.percent}
              onChange={(e) =>
                updateCalculatorDiscount(
                  blockId,
                  item.id,
                  { percent: parseNonNegativeInt(e.target.value, 0, 99) },
                  `calc:d:pct:${blockId}:${item.id}`,
                )
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function CalculatorSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [expandedDiscountId, setExpandedDiscountId] = useState<string | null>(
    block.discounts[0]?.id ?? null,
  );

  const activePreset = findCalculatorPreset(block);
  const localAccent = block.accentColor ? normalizeHexColor(block.accentColor) : '';
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: CalculatorTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const parseIntField = (raw: string, fallback: number, minVal = 0) => {
    const n = Number(raw);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(minVal, Math.round(n));
  };

  const moveDiscount = (index: number, dir: -1 | 1) => {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= block.discounts.length) return;
    const next = [...block.discounts];
    [next[index], next[nextIdx]] = [next[nextIdx], next[index]];
    updateBlock(block.id, { discounts: next });
  };

  const removeDiscount = (itemId: string) => {
    updateBlock(block.id, {
      discounts: block.discounts.filter((item) => item.id !== itemId),
    });
    if (expandedDiscountId === itemId) {
      setExpandedDiscountId(null);
    }
  };

  const addDiscount = () => {
    const created = createNewCalculatorDiscount(block.discounts);
    updateBlock(block.id, {
      discounts: [...block.discounts, created],
    });
    setExpandedDiscountId(created.id);
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Calculator size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Калькулятор</h2>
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

      <Section title={`Вариации блока · ${CALCULATOR_PRESETS.length}`}>
        <div className={styles.presets}>
          {CALCULATOR_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildCalculatorPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <section className={styles.bgSection}>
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
            {CALCULATOR_ACCENT_COLORS.map((swatch) => {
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
      </section>

      <Section title="Заголовок секции">
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">
          <div className={styles.multilineRich}>{richField('subtitle')}</div>
        </Field>
      </Section>

      <Section title="Параметры">
        <Field label="Подпись ползунка">{richField('sliderLabel')}</Field>
        <Field label="Единица (занятий / часов)">
          <input
            type="text"
            className={styles.textInput}
            value={block.unit}
            placeholder="занятий"
            onChange={(e) =>
              updateBlock(block.id, { unit: e.target.value }, `calc:unit:${block.id}`)
            }
          />
        </Field>
        <div className={styles.tripleRow}>
          <Field label="Мин">
            <input
              type="number"
              min={0}
              className={styles.textInput}
              value={block.min}
              onChange={(e) =>
                updateBlock(
                  block.id,
                  { min: parseIntField(e.target.value, 0, 0) },
                  `calc:min:${block.id}`,
                )
              }
            />
          </Field>
          <Field label="Макс">
            <input
              type="number"
              min={1}
              className={styles.textInput}
              value={block.max}
              onChange={(e) =>
                updateBlock(
                  block.id,
                  { max: parseIntField(e.target.value, 1, 1) },
                  `calc:max:${block.id}`,
                )
              }
            />
          </Field>
          <Field label="Шаг">
            <input
              type="number"
              min={1}
              className={styles.textInput}
              value={block.step}
              onChange={(e) =>
                updateBlock(
                  block.id,
                  { step: parseIntField(e.target.value, 1, 1) },
                  `calc:step:${block.id}`,
                )
              }
            />
          </Field>
        </div>
        <Field label="По умолчанию">
          <input
            type="number"
            min={0}
            className={styles.textInput}
            value={block.defaultValue}
            onChange={(e) =>
              updateBlock(
                block.id,
                { defaultValue: parseIntField(e.target.value, block.min, 0) },
                `calc:def:${block.id}`,
              )
            }
          />
        </Field>
        <Field label="Цена за единицу, ₽">
          <input
            type="number"
            min={0}
            className={styles.textInput}
            value={block.pricePerUnit}
            onChange={(e) =>
              updateBlock(
                block.id,
                { pricePerUnit: parseIntField(e.target.value, 0, 0) },
                `calc:price:${block.id}`,
              )
            }
          />
        </Field>
        <Field label="Подпись результата">{richField('resultLabel')}</Field>
        <Field label="Кнопка">{richField('buttonText')}</Field>
      </Section>

      <Section title={`Скидки за объём · ${block.discounts.length}`}>
        <div className={styles.itemStack}>
          {block.discounts.map((item, idx) => (
            <DiscountEditor
              key={item.id}
              blockId={block.id}
              item={item}
              index={idx}
              total={block.discounts.length}
              expanded={expandedDiscountId === item.id}
              onToggle={() =>
                setExpandedDiscountId((cur) => (cur === item.id ? null : item.id))
              }
              onMove={(dir) => moveDiscount(idx, dir)}
              onRemove={() => removeDiscount(item.id)}
            />
          ))}
        </div>
        <button type="button" className={styles.addBtn} onClick={addDiscount}>
          <Plus size={15} />
          Добавить порог
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<CalculatorContentWidth>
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
            <RotateCcw size={13} />
            Сбросить положение и размер элементов
          </button>
        )}
      </Section>
    </aside>
  );
}
