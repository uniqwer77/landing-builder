import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  MoveHorizontal,
  Plus,
  RotateCcw,
  Table,
  Trash2,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import {
  createNewPricingTablePlan,
  createNewPricingTableRow,
  PRICING_TABLE_ACCENT_COLORS,
} from '../../../../../core/pricingTableDefaults';
import { isValidHexColor, normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  PricingTableBlock,
  PricingTableContentWidth,
  PricingTableTextId,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildPricingTablePresetPatch,
  findPricingTablePreset,
  PRICING_TABLE_PRESETS,
} from './presets';
import styles from './PricingTableSettings.module.css';

interface Props {
  block: PricingTableBlock;
}

export function PricingTableSettingsPanel({ block }: Props) {
  const siteStyle = useBuilderStore((s) => s.siteStyle);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updatePricingTablePlan = useBuilderStore((s) => s.updatePricingTablePlan);
  const updatePricingTableRow = useBuilderStore((s) => s.updatePricingTableRow);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [activeTab, setActiveTab] = useState<'plans' | 'rows'>('plans');
  const [expandedPlanId, setExpandedPlanId] = useState<string | null>(
    block.plans[0]?.id ?? null,
  );
  const [accentDraft, setAccentDraft] = useState(block.accentColor);

  useEffect(() => {
    setAccentDraft(block.accentColor);
  }, [block.id, block.accentColor]);

  const activePreset = findPricingTablePreset(block);
  const hasCustomAccent = Boolean(block.accentColor && isValidHexColor(block.accentColor));
  const normalizedAccent = hasCustomAccent ? normalizeHexColor(block.accentColor) : '';
  const pickerHex = normalizedAccent || normalizeHexColor(siteStyle.accentColor);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: PricingTableTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const movePlan = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= block.plans.length) return;
    const nextPlans = [...block.plans];
    [nextPlans[index], nextPlans[target]] = [nextPlans[target], nextPlans[index]];

    const nextRows = block.rows.map((row) => {
      const vals = block.plans.map((_, idx) => row.values[idx] ?? '—');
      [vals[index], vals[target]] = [vals[target], vals[index]];
      return { ...row, values: vals };
    });

    updateBlock(block.id, { plans: nextPlans, rows: nextRows });
  };

  const removePlan = (index: number) => {
    if (block.plans.length <= 1) return;
    const removed = block.plans[index];
    const nextPlans = block.plans.filter((_, idx) => idx !== index);
    const nextRows = block.rows.map((row) => ({
      ...row,
      values: row.values.filter((_, idx) => idx !== index),
    }));
    updateBlock(block.id, { plans: nextPlans, rows: nextRows });
    if (expandedPlanId === removed?.id) {
      setExpandedPlanId(nextPlans[0]?.id ?? null);
    }
  };

  const addPlan = () => {
    const newPlan = createNewPricingTablePlan(block.plans.length);
    const nextPlans = [...block.plans, newPlan];
    const nextRows = block.rows.map((row) => ({
      ...row,
      values: [...block.plans.map((_, idx) => row.values[idx] ?? '—'), '✓'],
    }));
    updateBlock(block.id, { plans: nextPlans, rows: nextRows });
    setExpandedPlanId(newPlan.id);
  };

  const removeRow = (rowId: string) => {
    updateBlock(block.id, {
      rows: block.rows.filter((r) => r.id !== rowId),
    });
  };

  const addRow = () => {
    updateBlock(block.id, {
      rows: [...block.rows, createNewPricingTableRow(block.plans.length)],
    });
  };

  const handleAccentInputChange = (raw: string) => {
    setAccentDraft(raw);
    const trimmed = raw.trim();
    if (trimmed === '' || trimmed.toLowerCase() === 'transparent') {
      updateBlock(block.id, { accentColor: '' }, `pt:accent:${block.id}`);
      return;
    }
    if (isValidHexColor(trimmed)) {
      updateBlock(
        block.id,
        { accentColor: normalizeHexColor(trimmed) },
        `pt:accent:${block.id}`,
      );
    }
  };

  const applySwatchColor = (hex: string) => {
    const normalized = normalizeHexColor(hex);
    setAccentDraft(normalized);
    updateBlock(block.id, { accentColor: normalized });
  };

  const toggleSwatchColor = (hex: string) => {
    const normalized = normalizeHexColor(hex);
    const nextAccent = normalizedAccent === normalized ? '' : normalized;
    setAccentDraft(nextAccent);
    updateBlock(block.id, { accentColor: nextAccent });
  };

  const clearAccentColor = () => {
    setAccentDraft('');
    updateBlock(block.id, { accentColor: '' });
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Table size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Таблица тарифов</h2>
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

      <Section title={`Вариации блока · ${PRICING_TABLE_PRESETS.length}`}>
        <div className={styles.presets}>
          {PRICING_TABLE_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildPricingTablePresetPatch(p))}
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

      <Section title="Заголовок секции">
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">
          <div className={styles.multilineRich}>{richField('subtitle')}</div>
        </Field>
      </Section>

      <div className={styles.tabsBar} role="tablist" aria-label="Настройки таблицы">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'plans'}
          className={cx(styles.tabBtn, activeTab === 'plans' && styles.tabBtnActive)}
          onClick={() => setActiveTab('plans')}
        >
          <span>Тарифы</span>
          <span className={styles.tabBadge}>{block.plans.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'rows'}
          className={cx(styles.tabBtn, activeTab === 'rows' && styles.tabBtnActive)}
          onClick={() => setActiveTab('rows')}
        >
          <span>Строки</span>
          <span className={styles.tabBadge}>{block.rows.length}</span>
        </button>
      </div>

      {activeTab === 'plans' ? (
        <div className={styles.tabContent}>
          <h4 className={styles.subSectionTitle}>Тарифы (колонки) · {block.plans.length}</h4>
          <div className={styles.planStack}>
            {block.plans.map((plan, index) => {
              const isOpen = expandedPlanId === plan.id;
              return (
                <div key={plan.id} className={styles.planCard}>
                  <div
                    className={styles.planHeader}
                    onClick={() => setExpandedPlanId(isOpen ? null : plan.id)}
                  >
                    <span className={styles.planIndex}>{index + 1}</span>
                    <span className={styles.planTitle}>
                      {plan.name.trim() || `Тариф ${index + 1}`}
                    </span>
                    <div className={styles.planTools} onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        className={styles.tinyBtn}
                        title="Выше"
                        disabled={index === 0}
                        onClick={() => movePlan(index, -1)}
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        className={styles.tinyBtn}
                        title="Ниже"
                        disabled={index === block.plans.length - 1}
                        onClick={() => movePlan(index, 1)}
                      >
                        <ArrowDown size={14} />
                      </button>
                      <button
                        type="button"
                        className={cx(styles.tinyBtn, styles.tinyDangerBtn)}
                        title="Удалить тариф"
                        disabled={block.plans.length <= 1}
                        onClick={() => removePlan(index)}
                      >
                        <Trash2 size={14} />
                      </button>
                      <button
                        type="button"
                        className={styles.tinyBtn}
                        title={isOpen ? 'Свернуть' : 'Развернуть'}
                        onClick={() => setExpandedPlanId(isOpen ? null : plan.id)}
                      >
                        {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className={styles.planBody}>
                      <div className={styles.fieldGroup}>
                        <span className={styles.fieldLabel}>Название</span>
                        <input
                          type="text"
                          className={styles.textInput}
                          value={plan.name}
                          onChange={(e) =>
                            updatePricingTablePlan(
                              block.id,
                              plan.id,
                              { name: e.target.value },
                              `pt:plan:name:${block.id}:${plan.id}`,
                            )
                          }
                        />
                      </div>

                      <div className={styles.fieldGroup}>
                        <span className={styles.fieldLabel}>Цена</span>
                        <input
                          type="text"
                          className={styles.textInput}
                          value={plan.price}
                          onChange={(e) =>
                            updatePricingTablePlan(
                              block.id,
                              plan.id,
                              { price: e.target.value },
                              `pt:plan:price:${block.id}:${plan.id}`,
                            )
                          }
                        />
                      </div>

                      <div className={styles.fieldGroup}>
                        <span className={styles.fieldLabel}>Период</span>
                        <input
                          type="text"
                          className={styles.textInput}
                          value={plan.period}
                          onChange={(e) =>
                            updatePricingTablePlan(
                              block.id,
                              plan.id,
                              { period: e.target.value },
                              `pt:plan:period:${block.id}:${plan.id}`,
                            )
                          }
                        />
                      </div>

                      <div className={styles.fieldGroup}>
                        <span className={styles.fieldLabel}>Кнопка</span>
                        <input
                          type="text"
                          className={styles.textInput}
                          value={plan.buttonText}
                          onChange={(e) =>
                            updatePricingTablePlan(
                              block.id,
                              plan.id,
                              { buttonText: e.target.value },
                              `pt:plan:buttonText:${block.id}:${plan.id}`,
                            )
                          }
                        />
                      </div>

                      <label className={styles.featuredRow}>
                        <span className={styles.featuredLabel}>Выделить как популярный</span>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={plan.featured}
                          aria-label={`Выделить тариф ${plan.name || index + 1} как популярный`}
                          className={cx(
                            styles.darkSwitch,
                            plan.featured && styles.darkSwitchOn,
                          )}
                          onClick={() =>
                            updatePricingTablePlan(block.id, plan.id, {
                              featured: !plan.featured,
                            })
                          }
                        >
                          <i />
                        </button>
                      </label>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button type="button" className={styles.addBtn} onClick={addPlan}>
            <Plus size={15} /> Добавить тариф
          </button>
        </div>
      ) : (
        <div className={styles.tabContent}>
          <h4 className={styles.subSectionTitle}>Строки сравнения</h4>
          <p className={styles.rowsHint}>
            <Check size={14} className={styles.rowsHintIcon} />
            <span>Введите «✓» или «+» для галочки, «—» для прочерка, либо любой текст.</span>
          </p>

          <div className={styles.rowStack}>
            {block.rows.map((row) => (
              <div key={row.id} className={styles.rowCard}>
                <div className={styles.rowTop}>
                  <input
                    type="text"
                    className={styles.rowLabelInput}
                    aria-label="Название строки"
                    value={row.label}
                    onChange={(e) =>
                      updatePricingTableRow(
                        block.id,
                        row.id,
                        { label: e.target.value },
                        `pt:row:label:${block.id}:${row.id}`,
                      )
                    }
                  />
                  <button
                    type="button"
                    className={cx(styles.tinyBtn, styles.tinyDangerBtn)}
                    title="Удалить строку"
                    onClick={() => removeRow(row.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div
                  className={styles.rowValuesGrid}
                  style={{
                    gridTemplateColumns: `repeat(${Math.max(block.plans.length, 1)}, minmax(0, 1fr))`,
                  }}
                >
                  {block.plans.map((plan, planIndex) => (
                    <input
                      key={plan.id}
                      type="text"
                      className={styles.rowValInput}
                      title={plan.name || `Тариф ${planIndex + 1}`}
                      aria-label={`${row.label} — ${plan.name || `Тариф ${planIndex + 1}`}`}
                      value={row.values[planIndex] ?? ''}
                      onChange={(e) => {
                        const nextValues = block.plans.map((_, idx) =>
                          idx === planIndex ? e.target.value : (row.values[idx] ?? '—'),
                        );
                        updatePricingTableRow(
                          block.id,
                          row.id,
                          { values: nextValues },
                          `pt:row:val:${block.id}:${row.id}:${planIndex}`,
                        );
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button type="button" className={styles.addBtn} onClick={addRow}>
            <Plus size={15} /> Добавить строку
          </button>
        </div>
      )}

      <section className={styles.accentSection}>
        <span className={styles.accentLabel}>Акцент таблицы (пусто — цвет сайта)</span>
        <div className={styles.colorInputRow}>
          <label className={styles.colorPreviewWrap} title="Выбрать цвет">
            {hasCustomAccent && (
              <span
                className={styles.colorPreviewFill}
                style={{ backgroundColor: normalizedAccent }}
              />
            )}
            <input
              type="color"
              className={styles.nativeColorInput}
              aria-label="Выбрать акцент таблицы"
              value={pickerHex}
              onChange={(e) => applySwatchColor(e.target.value)}
            />
          </label>
          <input
            type="text"
            className={styles.colorHexInput}
            placeholder="#000000 / transparent"
            value={accentDraft}
            onChange={(e) => handleAccentInputChange(e.target.value)}
            onBlur={() => setAccentDraft(block.accentColor)}
          />
          <button type="button" className={styles.clearColorBtn} onClick={clearAccentColor}>
            нет
          </button>
        </div>

        <div className={styles.swatches} role="radiogroup" aria-label="Быстрые цвета акцента">
          {PRICING_TABLE_ACCENT_COLORS.map((swatch) => {
            const normalized = normalizeHexColor(swatch.hex);
            const isActive = normalizedAccent === normalized;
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
                onClick={() => toggleSwatchColor(swatch.hex)}
              >
                <span
                  className={styles.swatchFill}
                  style={{ backgroundColor: swatch.hex }}
                />
              </button>
            );
          })}
        </div>
      </section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<PricingTableContentWidth>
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
