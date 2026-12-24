import {
  ArrowDown,
  ArrowUp,
  BarChart2,
  Copy,
  Eye,
  EyeOff,
  MoveHorizontal,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import { normalizeHexColor } from '../../../../../core/siteStyle';
import {
  createNewStatsMetric,
  STATS_ACCENT_COLORS,
} from '../../../../../core/statsDefaults';
import type {
  Spacing,
  StatsBlock,
  StatsContentWidth,
  StatsTextId,
  StatsTheme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildStatsPresetPatch,
  findStatsPreset,
  STATS_PRESETS,
} from './presets';
import styles from './StatsSettings.module.css';

interface Props {
  block: StatsBlock;
}

export function StatsSettingsPanel({ block }: Props) {
  const siteStyle = useBuilderStore((s) => s.siteStyle);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateStatsMetric = useBuilderStore((s) => s.updateStatsMetric);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findStatsPreset(block);
  const effectiveAccent = normalizeHexColor(block.accentColor || siteStyle.accentColor);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: StatsTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const moveMetric = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= block.metrics.length) return;
    const next = [...block.metrics];
    [next[index], next[target]] = [next[target], next[index]];
    updateBlock(block.id, { metrics: next });
  };

  const removeMetric = (metricId: string) => {
    if (block.metrics.length <= 1) return;
    updateBlock(block.id, {
      metrics: block.metrics.filter((m) => m.id !== metricId),
    });
  };

  const addMetric = () => {
    updateBlock(block.id, {
      metrics: [...block.metrics, createNewStatsMetric()],
    });
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <BarChart2 size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Числа / достижения</h2>
          <p>Двойной клик по тексту — правка · перетаскивание — размер и положение</p>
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

      <Section title={`Вариации блока · ${STATS_PRESETS.length}`}>
        <div className={styles.presets}>
          {STATS_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildStatsPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Секция">
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">
          <div className={styles.multilineRich}>{richField('subtitle')}</div>
        </Field>
        <Field label="Фон">
          <div className={styles.compactSegmented}>
            <Segmented<StatsTheme>
              value={block.theme ?? 'auto'}
              options={[
                { value: 'auto', label: 'Сайт' },
                { value: 'accent', label: 'Акцент' },
                { value: 'dark', label: 'Тёмный' },
                { value: 'light', label: 'Светлый' },
              ]}
              onChange={(theme) => updateBlock(block.id, { theme })}
            />
          </div>
        </Field>
        <Field label="Акцентный цвет">
          <div className={styles.swatches} role="radiogroup" aria-label="Акцентный цвет">
            {STATS_ACCENT_COLORS.map((swatch) => {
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
      </Section>

      <Section title={`Метрики · ${block.metrics.length}`}>
        <div className={styles.metricStack}>
          {block.metrics.map((metric, index) => (
            <div key={metric.id} className={styles.metricCard}>
              <div className={styles.metricCardHead}>
                <span className={styles.metricIndex}>#{index + 1}</span>
                <div className={styles.metricTools}>
                  <button
                    type="button"
                    className={styles.tinyBtn}
                    title="Выше"
                    disabled={index === 0}
                    onClick={() => moveMetric(index, -1)}
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    type="button"
                    className={styles.tinyBtn}
                    title="Ниже"
                    disabled={index === block.metrics.length - 1}
                    onClick={() => moveMetric(index, 1)}
                  >
                    <ArrowDown size={14} />
                  </button>
                  <button
                    type="button"
                    className={cx(styles.tinyBtn, styles.tinyDangerBtn)}
                    title="Удалить метрику"
                    disabled={block.metrics.length <= 1}
                    onClick={() => removeMetric(metric.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div className={styles.metricRow}>
                <div className={styles.metricField}>
                  <span className={styles.metricLabel}>Значение</span>
                  <RichField
                    key={`${block.id}:${metric.id}:value`}
                    value={metric.value}
                    onChange={(html) =>
                      updateStatsMetric(
                        block.id,
                        metric.id,
                        { value: html },
                        `stats:metric:value:${block.id}:${metric.id}`,
                      )
                    }
                  />
                </div>
                <div className={styles.metricField}>
                  <span className={styles.metricLabel}>Суффикс</span>
                  <RichField
                    key={`${block.id}:${metric.id}:suffix`}
                    value={metric.suffix}
                    onChange={(html) =>
                      updateStatsMetric(
                        block.id,
                        metric.id,
                        { suffix: html },
                        `stats:metric:suffix:${block.id}:${metric.id}`,
                      )
                    }
                  />
                </div>
              </div>

              <div className={styles.metricField}>
                <span className={styles.metricLabel}>Подпись</span>
                <RichField
                  key={`${block.id}:${metric.id}:label`}
                  value={metric.label}
                  onChange={(html) =>
                    updateStatsMetric(
                      block.id,
                      metric.id,
                      { label: html },
                      `stats:metric:label:${block.id}:${metric.id}`,
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>

        <button type="button" className={styles.addMetricBtn} onClick={addMetric}>
          <Plus size={15} /> Добавить метрику
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<StatsContentWidth>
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
