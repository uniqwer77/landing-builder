import { useState, type CSSProperties } from 'react';
import { Copy, Eye, EyeOff, SeparatorHorizontal, Trash2 } from 'lucide-react';
import { cx } from '../../../../../core/cx';
import {
  clampDividerHeight,
  DIVIDER_ACCENT_COLOR,
  DIVIDER_DEFAULT_COLOR,
  DIVIDER_MAX_HEIGHT,
  DIVIDER_MIN_HEIGHT,
} from '../../../../../core/dividerDefaults';
import { normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  DividerBlock,
  DividerLineStyle,
  DividerWidth,
  Theme,
} from '../../../../../core/types';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented, Switch } from '../../ui/controls';
import {
  buildDividerPresetPatch,
  DIVIDER_PRESETS,
  findDividerPreset,
} from './presets';
import styles from './DividerSettings.module.css';

const COLOR_SWATCHES = [
  '#e5e5ea',
  '#c7c7d1',
  '#17171c',
  '#7c3aed',
  '#ff5c35',
] as const;

interface Props {
  block: DividerBlock;
}

export function DividerSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [colorDraft, setColorDraft] = useState(block.color);
  const [colorFocused, setColorFocused] = useState(false);

  const activePreset = findDividerPreset(block);
  const height = clampDividerHeight(block.height);
  const heightPct =
    ((height - DIVIDER_MIN_HEIGHT) / (DIVIDER_MAX_HEIGHT - DIVIDER_MIN_HEIGHT)) * 100;

  const normalizedBlockColor = normalizeHexColor(
    block.color,
    DIVIDER_DEFAULT_COLOR,
  ).toLowerCase();
  const displayColor = colorFocused ? colorDraft : block.color.toLowerCase();

  const commitColor = (raw: string) => {
    const trimmed = raw.trim();
    const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
    if (/^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/.test(withHash)) {
      const normalized = normalizeHexColor(withHash, block.color).toLowerCase();
      updateBlock(block.id, { color: normalized }, `divider:color:${block.id}`);
      setColorDraft(normalized);
    } else {
      setColorDraft(block.color.toLowerCase());
    }
  };

  const handleLineStyleChange = (lineStyle: DividerLineStyle) => {
    const nextColor =
      lineStyle === 'accent' && normalizedBlockColor === DIVIDER_DEFAULT_COLOR
        ? DIVIDER_ACCENT_COLOR
        : block.color;
    updateBlock(block.id, { lineStyle, color: nextColor });
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <SeparatorHorizontal size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Разделитель</h2>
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

      <Section title={`Вариации блока · ${DIVIDER_PRESETS.length}`}>
        <div className={styles.presets}>
          {DIVIDER_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={activePreset.id === p.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildDividerPresetPatch(p))}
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
        <div className={styles.rangeField}>
          <div className={styles.rangeHead}>
            <span className={styles.rangeLabel}>Высота</span>
            <span className={styles.rangeValue}>{height} px</span>
          </div>
          <input
            type="range"
            className={styles.range}
            min={DIVIDER_MIN_HEIGHT}
            max={DIVIDER_MAX_HEIGHT}
            step={4}
            value={height}
            style={{ ['--range-pct' as string]: `${heightPct}%` } as CSSProperties}
            aria-label="Высота разделителя"
            onChange={(e) =>
              updateBlock(
                block.id,
                { height: clampDividerHeight(Number(e.target.value)) },
                `divider:height:${block.id}`,
              )
            }
          />
        </div>

        <div className={styles.toggleWrap}>
          <Switch
            label="Показывать линию"
            checked={block.showLine}
            onChange={(showLine) => updateBlock(block.id, { showLine })}
          />
        </div>

        {block.showLine && (
          <div className={styles.lineControls}>
            <Field label="Стиль">
              <div className={styles.compactSegmented}>
                <Segmented<DividerLineStyle>
                  value={block.lineStyle}
                  options={[
                    { value: 'solid', label: 'Линия' },
                    { value: 'dashed', label: 'Пунктир' },
                    { value: 'dots', label: 'Точки' },
                    { value: 'accent', label: 'Акцент' },
                  ]}
                  onChange={handleLineStyleChange}
                />
              </div>
            </Field>

            <Field label="Цвет">
              <div className={styles.colorRow}>
                <label
                  className={styles.colorPickerWrap}
                  style={{ backgroundColor: normalizedBlockColor }}
                  title="Выбрать цвет"
                >
                  <input
                    type="color"
                    className={styles.colorPickerInput}
                    aria-label="Цвет разделителя — палитра"
                    value={normalizedBlockColor}
                    onChange={(e) => {
                      const hex = normalizeHexColor(
                        e.target.value,
                        block.color,
                      ).toLowerCase();
                      setColorDraft(hex);
                      updateBlock(block.id, { color: hex }, `divider:color:${block.id}`);
                    }}
                  />
                </label>
                <input
                  type="text"
                  className={styles.colorHexInput}
                  value={displayColor}
                  aria-label="Цвет разделителя — HEX"
                  spellCheck={false}
                  onFocus={() => {
                    setColorDraft(block.color.toLowerCase());
                    setColorFocused(true);
                  }}
                  onChange={(e) => setColorDraft(e.target.value)}
                  onBlur={() => {
                    setColorFocused(false);
                    commitColor(colorDraft);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      commitColor(colorDraft);
                      (e.target as HTMLInputElement).blur();
                    } else if (e.key === 'Escape') {
                      setColorDraft(block.color.toLowerCase());
                      setColorFocused(false);
                      (e.target as HTMLInputElement).blur();
                    }
                  }}
                />
              </div>

              <div className={styles.swatches}>
                {COLOR_SWATCHES.map((hex) => {
                  const isActive = normalizedBlockColor === hex;
                  return (
                    <button
                      key={hex}
                      type="button"
                      className={cx(styles.swatch, isActive && styles.swatchActive)}
                      title={hex}
                      aria-label={`Цвет ${hex}`}
                      aria-pressed={isActive}
                      onClick={() => {
                        setColorDraft(hex);
                        updateBlock(block.id, { color: hex });
                      }}
                    >
                      <span
                        className={styles.swatchFill}
                        style={{ backgroundColor: hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </Field>

            <Field label="Ширина">
              <div className={styles.compactSegmented}>
                <Segmented<DividerWidth>
                  value={block.width}
                  options={[
                    { value: 'narrow', label: 'Узкая' },
                    { value: 'normal', label: 'Обычная' },
                    { value: 'wide', label: 'Широкая' },
                    { value: 'full', label: 'Во всю' },
                  ]}
                  onChange={(width) => updateBlock(block.id, { width })}
                />
              </div>
            </Field>
          </div>
        )}
      </section>
    </aside>
  );
}
