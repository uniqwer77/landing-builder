import {
  Copy,
  Eye,
  EyeOff,
  Gift,
  MoveHorizontal,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import { PROMO_ACCENT_COLORS } from '../../../../../core/promoDefaults';
import { normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  PromoBlock,
  PromoContentWidth,
  PromoTextId,
  PromoTheme,
  Spacing,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildPromoPresetPatch,
  findPromoPreset,
  PROMO_PRESETS,
} from './presets';
import styles from './PromoSettings.module.css';

interface Props {
  block: PromoBlock;
}

export function PromoSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findPromoPreset(block);
  const localAccent = block.accentColor ? normalizeHexColor(block.accentColor) : '';
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: PromoTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Gift size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Промокод</h2>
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

      <Section title={`Вариации блока · ${PROMO_PRESETS.length}`}>
        <div className={styles.presets}>
          {PROMO_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildPromoPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <section className={styles.bgSection}>
        <Field label="Фон">
          <div className={styles.compactSegmented}>
            <Segmented<PromoTheme>
              value={block.theme ?? 'auto'}
              options={[
                { value: 'auto', label: 'Стиль сайта' },
                { value: 'accent', label: 'Акцент' },
                { value: 'light', label: 'Светлый' },
                { value: 'dark', label: 'Тёмный' },
              ]}
              onChange={(theme) => updateBlock(block.id, { theme })}
            />
          </div>
        </Field>
        <Field label="Акцентный цвет">
          <div className={styles.swatches} role="radiogroup" aria-label="Акцентный цвет">
            {PROMO_ACCENT_COLORS.map((swatch) => {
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

      <Section title="Промокод">
        <Field label="Надзаголовок">{richField('eyebrow')}</Field>

        <Field label="Заголовок">{richField('title')}</Field>

        <Field label="Текст">
          <div className={styles.multilineRich}>{richField('description')}</div>
        </Field>

        <Field label="Код">
          <input
            type="text"
            className={styles.textInput}
            value={block.code}
            placeholder="START10"
            onChange={(e) => updateBlock(block.id, { code: e.target.value })}
          />
        </Field>

        <Field label="Примечание">
          <input
            type="text"
            className={styles.textInput}
            value={block.note}
            placeholder="Действует для новых учеников на любой курс"
            onChange={(e) => updateBlock(block.id, { note: e.target.value })}
          />
        </Field>

        <Field label="Кнопка (пусто — скрыть)">
          <input
            type="text"
            className={styles.textInput}
            value={block.copyLabel}
            placeholder="Копировать"
            onChange={(e) => updateBlock(block.id, { copyLabel: e.target.value })}
          />
        </Field>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<PromoContentWidth>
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
