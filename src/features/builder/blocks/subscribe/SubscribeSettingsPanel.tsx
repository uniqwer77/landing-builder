import {
  Copy,
  Eye,
  EyeOff,
  Mail,
  MoveHorizontal,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import { normalizeHexColor } from '../../../../../core/siteStyle';
import { SUBSCRIBE_ACCENT_COLORS } from '../../../../../core/subscribeDefaults';
import type {
  Spacing,
  SubscribeBandTone,
  SubscribeBlock,
  SubscribeContentWidth,
  SubscribeTextId,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildSubscribePresetPatch,
  findSubscribePreset,
  SUBSCRIBE_PRESETS,
} from './presets';
import styles from './SubscribeSettings.module.css';

interface Props {
  block: SubscribeBlock;
}

export function SubscribeSettingsPanel({ block }: Props) {
  const siteStyle = useBuilderStore((s) => s.siteStyle);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findSubscribePreset(block);
  const effectiveAccent = normalizeHexColor(block.accentColor || siteStyle.accentColor);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: SubscribeTextId) => (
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
          <Mail size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Подписка</h2>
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

      <Section title={`Вариации блока · ${SUBSCRIBE_PRESETS.length}`}>
        <div className={styles.presets}>
          {SUBSCRIBE_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildSubscribePresetPatch(p))}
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
      </section>

      <Section title="Текст">
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Описание">
          <div className={styles.multilineRich}>{richField('description')}</div>
        </Field>
        <Field label="Плейсхолдер поля">
          <input
            type="text"
            className={styles.textInput}
            value={block.placeholder}
            placeholder="Ваш email"
            onChange={(e) =>
              updateBlock(
                block.id,
                { placeholder: e.target.value },
                `subscribe:placeholder:${block.id}`,
              )
            }
          />
        </Field>
        <Field label="Кнопка">{richField('buttonText')}</Field>
        <Field label="Примечание">{richField('note')}</Field>
      </Section>

      <section className={styles.plainSection}>
        <Field label="Фон полосы">
          <Segmented<SubscribeBandTone>
            value={block.bandTone}
            options={[
              { value: 'accent', label: 'Акцент' },
              { value: 'dark', label: 'Тёмный' },
            ]}
            onChange={(bandTone) => updateBlock(block.id, { layout: 'band', bandTone })}
          />
        </Field>
        <Field label="Акцентный цвет">
          <div className={styles.swatches} role="radiogroup" aria-label="Акцентный цвет">
            {SUBSCRIBE_ACCENT_COLORS.map((swatch) => {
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
      </section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<SubscribeContentWidth>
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
