import {
  AlignJustify,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  MoveHorizontal,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import { PROMO_BAR_ACCENT_COLORS } from '../../../../../core/promoBarDefaults';
import { isValidHexColor, normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  PromoBarBlock,
  PromoBarContentWidth,
  Spacing,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented, Switch } from '../../ui/controls';
import {
  PROMO_BAR_PRESETS,
  buildPromoBarPresetPatch,
  findPromoBarPreset,
} from './presets';
import styles from './PromoBarSettings.module.css';

interface Props {
  block: PromoBarBlock;
}

export function PromoBarSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);

  const activePreset = findPromoBarPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;
  const localAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';

  return (
    <aside className={styles.panel} aria-label="Настройки блока Промо-полоса">
      <header className={styles.header}>
        <div className={styles.icon}>
          <AlignJustify size={18} />
        </div>
        <div className={styles.headerMain}>
          <h2>Промо-полоса</h2>
          <p>Двойной клик по тексту — правка · клик по фото — размер и положение</p>
        </div>
        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.headerActionBtn}
            data-active={block.hidden ? 'true' : undefined}
            title={block.hidden ? 'Показать блок' : 'Скрыть блок'}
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

      <Section title={`Вариации блока · ${PROMO_BAR_PRESETS.length}`}>
        <div className={styles.presets}>
          {PROMO_BAR_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildPromoBarPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Полоса">
        <Field label="Текст">
          <RichField
            value={block.content.text}
            onChange={(html) => updateContent(block.id, 'text', html)}
          />
        </Field>

        <Field label="Промокод / метка (необязательно)">
          <input
            type="text"
            className={styles.textInput}
            value={block.badge}
            placeholder="Например, START10"
            onChange={(e) => updateBlock(block.id, { badge: e.target.value })}
          />
        </Field>

        <Field label="Ссылка-кнопка">
          <input
            type="text"
            className={styles.textInput}
            value={block.ctaLabel}
            placeholder="Записаться"
            onChange={(e) => updateBlock(block.id, { ctaLabel: e.target.value })}
          />
        </Field>

        <Field label="URL">
          <input
            type="text"
            className={styles.textInput}
            value={block.ctaUrl}
            placeholder="#"
            onChange={(e) => updateBlock(block.id, { ctaUrl: e.target.value })}
          />
        </Field>

        <Switch
          label="Можно закрыть"
          checked={block.dismissible}
          onChange={(dismissible) => updateBlock(block.id, { dismissible })}
        />

        <Field label="Акцентный цвет">
          <div className={styles.swatches}>
            {PROMO_BAR_ACCENT_COLORS.map((swatch) => {
              const normalized = normalizeHexColor(swatch.hex);
              const isActive = localAccent === normalized;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  className={styles.swatchBtn}
                  data-active={isActive ? 'true' : undefined}
                  title={swatch.label}
                  onClick={() =>
                    updateBlock(block.id, {
                      accentColor: isActive ? '' : normalized,
                    })
                  }
                >
                  <span className={styles.swatchFill} style={{ background: swatch.hex }} />
                </button>
              );
            })}
          </div>
        </Field>

        <p className={styles.placementHint}>
          <ArrowUp size={13} className={styles.placementHintIcon} />
          <span>Ставьте этот блок первым — над меню.</span>
        </p>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<PromoBarContentWidth>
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
