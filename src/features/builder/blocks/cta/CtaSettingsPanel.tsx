import { Copy, Eye, EyeOff, MoveHorizontal, Pipette, RotateCcw, Trash2, Zap } from 'lucide-react';
import { CTA_BUTTON_COLORS } from '../../../../../core/ctaDefaults';
import { cx } from '../../../../../core/cx';
import { isValidHexColor, normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  CtaBlock,
  CtaContentWidth,
  CtaTextId,
  CtaTheme,
  Spacing,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import { buildCtaPresetPatch, CTA_PRESETS, findCtaPreset } from './presets';
import styles from './CtaSettings.module.css';

interface Props {
  block: CtaBlock;
}

export function CtaSettingsPanel({ block }: Props) {
  const siteStyle = useBuilderStore((s) => s.siteStyle);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findCtaPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: CtaTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const defaultBtnColor =
    block.theme === 'accent' ? '#FFFFFF' : normalizeHexColor(siteStyle.accentColor);
  const hasCustomBtnColor = Boolean(block.buttonColor && isValidHexColor(block.buttonColor));
  const localBtnColor = hasCustomBtnColor ? normalizeHexColor(block.buttonColor) : '';
  const effectiveBtnColor = localBtnColor || defaultBtnColor;

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Zap size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Кнопка / CTA</h2>
          <p>Двойной клик по тексту — правка, перетаскивание — положение</p>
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

      <Section title={`Вариации блока · ${CTA_PRESETS.length}`}>
        <div className={styles.presets}>
          {CTA_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildCtaPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <section className={styles.bgSection}>
        <Field label="Фон">
          <Segmented<CtaTheme>
            value={block.theme ?? 'auto'}
            options={[
              { value: 'accent', label: 'Акцент' },
              { value: 'light', label: 'Светлый' },
              { value: 'dark', label: 'Тёмный' },
            ]}
            onChange={(theme) => updateBlock(block.id, { theme })}
          />
        </Field>
      </section>

      <Section title="Призыв к действию">
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Текст">
          <div className={styles.multilineRich}>{richField('subtitle')}</div>
        </Field>
        <Field label="Кнопка">{richField('buttonText')}</Field>
        <Field label="Цвет кнопки">
          <div className={styles.swatches} role="radiogroup" aria-label="Цвет кнопки">
            {CTA_BUTTON_COLORS.map((swatch) => {
              const isActive = localBtnColor === swatch.hex;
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
                    updateBlock(block.id, { buttonColor: isActive ? '' : swatch.hex })
                  }
                >
                  <span
                    className={styles.swatchFill}
                    data-light={swatch.hex === '#FFFFFF' ? 'true' : undefined}
                    style={{ backgroundColor: swatch.hex }}
                  />
                </button>
              );
            })}
            <label
              className={styles.colorPickerBtn}
              title="Свой цвет кнопки"
              data-active={
                hasCustomBtnColor &&
                !CTA_BUTTON_COLORS.some((s) => s.hex === effectiveBtnColor)
                  ? 'true'
                  : undefined
              }
            >
              <span
                className={styles.swatchFill}
                style={{ backgroundColor: effectiveBtnColor }}
              >
                <Pipette size={13} className={styles.pickerIcon} />
              </span>
              <input
                type="color"
                className={styles.colorPickerInput}
                aria-label="Свой цвет кнопки"
                value={effectiveBtnColor.toLowerCase()}
                onChange={(e) =>
                  updateBlock(
                    block.id,
                    { buttonColor: normalizeHexColor(e.target.value) },
                    `cta:btnColor:${block.id}`,
                  )
                }
              />
            </label>
          </div>
          {hasCustomBtnColor && (
            <button
              type="button"
              className={styles.resetInline}
              onClick={() => updateBlock(block.id, { buttonColor: '' })}
            >
              <RotateCcw size={12} /> По умолчанию
            </button>
          )}
        </Field>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<CtaContentWidth>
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
