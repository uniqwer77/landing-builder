import {
  Copy,
  Eye,
  EyeOff,
  MoveHorizontal,
  RotateCcw,
  Send,
  Trash2,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import {
  FLOATING_BUTTON_ACCENT_COLORS,
  FLOATING_BUTTON_DEFAULT_LABELS,
} from '../../../../../core/floatingButtonDefaults';
import { isValidHexColor, normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  FloatingButtonBlock,
  FloatingButtonChannel,
  FloatingButtonContentWidth,
  FloatingButtonPosition,
  Spacing,
} from '../../../../../core/types';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented, Switch } from '../../ui/controls';
import {
  buildFloatingButtonPresetPatch,
  findFloatingButtonPreset,
  FLOATING_BUTTON_PRESETS,
} from './presets';
import styles from './FloatingButtonSettings.module.css';

interface Props {
  block: FloatingButtonBlock;
}

const DEFAULT_LABEL_SET = new Set(Object.values(FLOATING_BUTTON_DEFAULT_LABELS));

export function FloatingButtonSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);

  const activePreset = findFloatingButtonPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;
  const localAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';

  const handleChannelChange = (channel: FloatingButtonChannel) => {
    const trimmed = block.label.trim();
    const shouldSwapLabel = trimmed === '' || DEFAULT_LABEL_SET.has(trimmed);
    updateBlock(block.id, {
      channel,
      ...(shouldSwapLabel ? { label: FLOATING_BUTTON_DEFAULT_LABELS[channel] } : {}),
    });
  };

  return (
    <aside className={styles.panel} aria-label="Настройки блока Плавающая кнопка">
      <header className={styles.header}>
        <div className={styles.icon}>
          <Send size={18} />
        </div>
        <div className={styles.headerMain}>
          <h2>Плавающая кнопка</h2>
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

      <Section title={`Вариации блока · ${FLOATING_BUTTON_PRESETS.length}`}>
        <div className={styles.presets}>
          {FLOATING_BUTTON_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildFloatingButtonPresetPatch(p))}
            >
              <b>{i + 1}</b>
              <span>{p.label}</span>
            </button>
          ))}
        </div>
      </Section>

      <Section title="Кнопка">
        <Field label="Канал">
          <div className={styles.compactSegmented}>
            <Segmented<FloatingButtonChannel>
              value={block.channel}
              options={[
                { value: 'telegram', label: 'Telegram' },
                { value: 'whatsapp', label: 'WhatsApp' },
                { value: 'max', label: 'MAX' },
                { value: 'phone', label: 'Звонок' },
              ]}
              onChange={handleChannelChange}
            />
          </div>
        </Field>

        <Field label="Подпись">
          <input
            type="text"
            className={styles.textInput}
            value={block.label}
            placeholder={FLOATING_BUTTON_DEFAULT_LABELS[block.channel]}
            onChange={(e) => updateBlock(block.id, { label: e.target.value })}
          />
        </Field>

        <Field label="Ссылка (https://t.me/... или tel:+7...)">
          <input
            type="text"
            className={styles.textInput}
            value={block.url}
            placeholder=""
            onChange={(e) => updateBlock(block.id, { url: e.target.value })}
          />
        </Field>

        <Field label="Положение">
          <Segmented<FloatingButtonPosition>
            value={block.position}
            options={[
              { value: 'left', label: 'Слева' },
              { value: 'right', label: 'Справа' },
            ]}
            onChange={(position) => updateBlock(block.id, { position })}
          />
        </Field>

        <Switch
          label="Только иконка"
          checked={block.iconOnly}
          onChange={(iconOnly) => updateBlock(block.id, { iconOnly })}
        />

        <Field label="Акцентный цвет">
          <div className={styles.swatches}>
            {FLOATING_BUTTON_ACCENT_COLORS.map((swatch) => {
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
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<FloatingButtonContentWidth>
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
