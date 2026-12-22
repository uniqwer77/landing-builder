import {
  Copy,
  Eye,
  EyeOff,
  MoveHorizontal,
  RotateCcw,
  Timer,
  Trash2,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import type {
  Spacing,
  Theme,
  TimerBlock,
  TimerTextId,
  TimerTheme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildTimerPresetPatch,
  findTimerPreset,
  TIMER_PRESETS,
} from './presets';
import styles from './TimerSettings.module.css';

interface Props {
  block: TimerBlock;
}

export function TimerSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findTimerPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: TimerTextId) => (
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
          <Timer size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Таймер</h2>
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

      <Section title={`Вариации блока · ${TIMER_PRESETS.length}`}>
        <div className={styles.presets}>
          {TIMER_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildTimerPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <section className={styles.plainSection}>
        <Field label="Фон">
          <Segmented<Theme>
            value={(block.theme === 'accent' ? '' : (block.theme ?? 'auto')) as Theme}
            options={[
              { value: 'auto', label: 'Стиль сайта' },
              { value: 'light', label: 'Светлый' },
              { value: 'dark', label: 'Тёмный' },
            ]}
            onChange={(theme) => updateBlock(block.id, { theme })}
          />
        </Field>
      </section>

      <Section title="Дата окончания">
        <input
          type="datetime-local"
          className={styles.dateInput}
          value={block.targetDate}
          onChange={(e) =>
            updateBlock(block.id, { targetDate: e.target.value }, `timer:date:${block.id}`)
          }
        />

        <label className={styles.toggleRow}>
          <span className={styles.toggleText}>
            <span className={styles.toggleTitle}>Показывать дни</span>
            <span className={styles.toggleHint}>Иначе — только часы</span>
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={block.showDays}
            className={cx(styles.switch, block.showDays && styles.switchOn)}
            onClick={() => updateBlock(block.id, { showDays: !block.showDays })}
          >
            <i />
          </button>
        </label>
      </Section>

      <Section title="Заголовок секции">
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">
          <div className={styles.multilineRich}>{richField('subtitle')}</div>
        </Field>
      </Section>

      <section className={styles.plainSection}>
        <Field label="Кнопка">{richField('buttonText')}</Field>
        <Field label="Текст после окончания">
          <div className={styles.multilineRich}>{richField('expiredText')}</div>
        </Field>
        <Field label="Тема">
          <Segmented<TimerTheme>
            value={block.theme ?? 'dark'}
            options={[
              { value: 'dark', label: 'Тёмная' },
              { value: 'light', label: 'Светлая' },
              { value: 'accent', label: 'Цветная' },
            ]}
            onChange={(theme) => updateBlock(block.id, { theme })}
          />
        </Field>
      </section>

      <Section title="Размер и отступы">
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
