import { useState, type CSSProperties } from 'react';
import {
  AlignJustify,
  ArrowDown,
  ArrowUp,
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
import { cx } from '../../../../../core/cx';
import {
  clampMarqueeSpeed,
  createNewMarqueeItem,
  MARQUEE_ACCENT_COLORS,
  MARQUEE_MAX_SPEED,
  MARQUEE_MIN_SPEED,
} from '../../../../../core/marqueeDefaults';
import { normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  MarqueeBlock,
  MarqueeContentWidth,
  Spacing,
} from '../../../../../core/types';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildMarqueePresetPatch,
  findMarqueePreset,
  MARQUEE_PRESETS,
} from './presets';
import styles from './MarqueeSettings.module.css';

interface Props {
  block: MarqueeBlock;
}

export function MarqueeSettingsPanel({ block }: Props) {
  const siteStyle = useBuilderStore((s) => s.siteStyle);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateMarqueeItem = useBuilderStore((s) => s.updateMarqueeItem);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [expandedId, setExpandedId] = useState<string | null>(block.items[0]?.id ?? null);

  const activePreset = findMarqueePreset(block);
  const effectiveAccent = normalizeHexColor(block.accentColor || siteStyle.accentColor);
  const speed = clampMarqueeSpeed(block.speed);
  const speedPct =
    ((speed - MARQUEE_MIN_SPEED) / (MARQUEE_MAX_SPEED - MARQUEE_MIN_SPEED)) * 100;
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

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
      items: block.items.filter((item) => item.id !== itemId),
    });
    if (expandedId === itemId) {
      setExpandedId(null);
    }
  };

  const addItem = () => {
    const created = createNewMarqueeItem(block.items.length + 1);
    updateBlock(block.id, {
      items: [...block.items, created],
    });
    setExpandedId(created.id);
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <AlignJustify size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Бегущая строка</h2>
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

      <Section title={`Вариации блока · ${MARQUEE_PRESETS.length}`}>
        <div className={styles.presets}>
          {MARQUEE_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildMarqueePresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title={`Тезисы · ${block.items.length}`}>
        <div className={styles.itemStack}>
          {block.items.map((item, index) => {
            const expanded = expandedId === item.id;
            const preview = item.text.trim() || `Тезис ${index + 1}`;
            return (
              <div
                key={item.id}
                className={styles.itemCard}
                data-expanded={expanded ? 'true' : undefined}
              >
                <div className={styles.itemCardHead}>
                  <button
                    type="button"
                    className={styles.itemToggle}
                    onClick={() => setExpandedId(expanded ? null : item.id)}
                  >
                    <span className={styles.itemIndex}>{index + 1}</span>
                    <span className={styles.itemTitlePreview}>{preview}</span>
                  </button>
                  <div className={styles.itemHeadActions}>
                    <button
                      type="button"
                      className={styles.tinyBtn}
                      title="Переместить выше"
                      disabled={index === 0}
                      onClick={() => moveItem(index, -1)}
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      className={styles.tinyBtn}
                      title="Переместить ниже"
                      disabled={index === block.items.length - 1}
                      onClick={() => moveItem(index, 1)}
                    >
                      <ArrowDown size={14} />
                    </button>
                    <button
                      type="button"
                      className={cx(styles.tinyBtn, styles.tinyDangerBtn)}
                      title="Удалить тезис"
                      disabled={block.items.length <= 1}
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                    <button
                      type="button"
                      className={styles.tinyBtn}
                      title={expanded ? 'Свернуть' : 'Развернуть'}
                      onClick={() => setExpandedId(expanded ? null : item.id)}
                    >
                      {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  </div>
                </div>

                {expanded && (
                  <div className={styles.itemBody}>
                    <div className={styles.itemField}>
                      <span className={styles.itemLabel}>Текст</span>
                      <input
                        type="text"
                        className={styles.textInput}
                        value={item.text}
                        placeholder={`Тезис ${index + 1}`}
                        onChange={(e) =>
                          updateMarqueeItem(
                            block.id,
                            item.id,
                            e.target.value,
                            `marquee:item:${block.id}:${item.id}`,
                          )
                        }
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button type="button" className={styles.addBtn} onClick={addItem}>
          <Plus size={15} /> Добавить тезис
        </button>
      </Section>

      <section className={styles.plainSection}>
        <div className={styles.rangeField}>
          <div className={styles.rangeHead}>
            <span className={styles.rangeLabel}>Скорость</span>
            <span className={styles.rangeValue}>{speed}</span>
          </div>
          <input
            type="range"
            className={styles.range}
            min={MARQUEE_MIN_SPEED}
            max={MARQUEE_MAX_SPEED}
            step={1}
            value={speed}
            style={{ ['--range-pct' as string]: `${speedPct}%` } as CSSProperties}
            aria-label="Скорость бегущей строки"
            onChange={(e) =>
              updateBlock(
                block.id,
                { speed: clampMarqueeSpeed(Number(e.target.value)) },
                `marquee:speed:${block.id}`,
              )
            }
          />
        </div>

        <div className={styles.accentWrap}>
          <Field label="Акцентный цвет">
            <div className={styles.swatches} role="radiogroup" aria-label="Акцентный цвет">
              {MARQUEE_ACCENT_COLORS.map((swatch) => {
                const isActive = effectiveAccent === swatch.hex;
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
                    onClick={() => updateBlock(block.id, { accentColor: swatch.hex })}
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
        </div>
      </section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<MarqueeContentWidth>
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
