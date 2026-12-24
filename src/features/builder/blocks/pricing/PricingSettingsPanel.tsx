import { Fragment } from 'react';
import {
  AppWindow,
  ArrowDown,
  ArrowUp,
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
  createNewPricingPackage,
  PRICING_ACCENT_COLORS,
} from '../../../../../core/pricingDefaults';
import { normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  PricingBlock,
  PricingContentWidth,
  PricingTextId,
  PricingTheme,
  Spacing,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildPricingPresetPatch,
  findPricingPreset,
  PRICING_PRESETS,
} from './presets';
import styles from './PricingSettings.module.css';

interface Props {
  block: PricingBlock;
}

export function PricingSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updatePricingStat = useBuilderStore((s) => s.updatePricingStat);
  const updatePricingPackage = useBuilderStore((s) => s.updatePricingPackage);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findPricingPreset(block);
  const localAccent = block.accentColor ? normalizeHexColor(block.accentColor) : '';
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: PricingTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const movePackage = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= block.packages.length) return;
    const next = [...block.packages];
    [next[index], next[target]] = [next[target], next[index]];
    updateBlock(block.id, { packages: next });
  };

  const removePackage = (pkgId: string) => {
    if (block.packages.length <= 1) return;
    updateBlock(block.id, {
      packages: block.packages.filter((p) => p.id !== pkgId),
    });
  };

  const addPackage = () => {
    updateBlock(block.id, {
      packages: [...block.packages, createNewPricingPackage()],
    });
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <AppWindow size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Пакеты цен</h2>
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

      <Section title={`Вариации блока · ${PRICING_PRESETS.length}`}>
        <div className={styles.presets}>
          {PRICING_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildPricingPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <section className={styles.bgSection}>
        <Field label="Фон">
          <Segmented<PricingTheme>
            value={block.theme ?? 'auto'}
            options={[
              { value: 'auto', label: 'Стиль сайта' },
              { value: 'light', label: 'Светлый' },
              { value: 'dark', label: 'Тёмный' },
            ]}
            onChange={(theme) => updateBlock(block.id, { theme })}
          />
        </Field>
        <Field label="Акцентный цвет">
          <div className={styles.swatches} role="radiogroup" aria-label="Акцентный цвет">
            {PRICING_ACCENT_COLORS.map((swatch) => {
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

      <Section title="Секция">
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">
          <div className={styles.multilineRich}>{richField('subtitle')}</div>
        </Field>
        <Field label="Кнопка">{richField('buttonText')}</Field>
        <Field label="Примечание под кнопкой">{richField('buttonNote')}</Field>
      </Section>

      <section className={styles.statsSection}>
        <label className={styles.statsHeader}>
          <div>
            <span className={styles.statsTitle}>Строка статистики</span>
            <span className={styles.statsSubtitle}>Всего / длительность / в месяц</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={block.showStats}
            aria-label="Строка статистики"
            className={cx(styles.darkSwitch, block.showStats && styles.darkSwitchOn)}
            onClick={() => updateBlock(block.id, { showStats: !block.showStats })}
          >
            <i />
          </button>
        </label>

        {block.showStats && (
          <div className={styles.statsGrid}>
            <span className={styles.statsColHead}>Метка</span>
            <span className={styles.statsColHead}>Значение</span>
            {block.stats.map((stat) => (
              <Fragment key={stat.id}>
                <input
                  type="text"
                  className={styles.textInput}
                  aria-label={`Метка (${stat.label || stat.id})`}
                  value={stat.label}
                  onChange={(e) =>
                    updatePricingStat(
                      block.id,
                      stat.id,
                      { label: e.target.value },
                      `pr:stat:label:${block.id}:${stat.id}`,
                    )
                  }
                />
                <input
                  type="text"
                  className={styles.textInput}
                  aria-label={`Значение (${stat.label || stat.id})`}
                  value={stat.value}
                  onChange={(e) =>
                    updatePricingStat(
                      block.id,
                      stat.id,
                      { value: e.target.value },
                      `pr:stat:value:${block.id}:${stat.id}`,
                    )
                  }
                />
              </Fragment>
            ))}
          </div>
        )}
      </section>

      <Section title={`Пакеты · ${block.packages.length}`}>
        <div className={styles.pkgStack}>
          {block.packages.map((pkg, index) => (
            <div key={pkg.id} className={styles.pkgCard}>
              <div className={styles.pkgCardHead}>
                <span className={styles.pkgIndex}>Пакет #{index + 1}</span>
                <div className={styles.pkgTools}>
                  <button
                    type="button"
                    className={styles.tinyBtn}
                    title="Выше"
                    disabled={index === 0}
                    onClick={() => movePackage(index, -1)}
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    type="button"
                    className={styles.tinyBtn}
                    title="Ниже"
                    disabled={index === block.packages.length - 1}
                    onClick={() => movePackage(index, 1)}
                  >
                    <ArrowDown size={14} />
                  </button>
                  <button
                    type="button"
                    className={cx(styles.tinyBtn, styles.tinyDangerBtn)}
                    title="Удалить пакет"
                    disabled={block.packages.length <= 1}
                    onClick={() => removePackage(pkg.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div className={styles.pkgField}>
                <span className={styles.pkgLabel}>Название</span>
                <input
                  type="text"
                  className={styles.textInput}
                  value={pkg.name}
                  onChange={(e) =>
                    updatePricingPackage(
                      block.id,
                      pkg.id,
                      { name: e.target.value },
                      `pr:pkg:name:${block.id}:${pkg.id}`,
                    )
                  }
                />
              </div>

              <div className={styles.pkgPriceRow}>
                <div className={styles.pkgField}>
                  <span className={styles.pkgLabel}>Цена</span>
                  <input
                    type="text"
                    className={styles.textInput}
                    value={pkg.price}
                    onChange={(e) =>
                      updatePricingPackage(
                        block.id,
                        pkg.id,
                        { price: e.target.value },
                        `pr:pkg:price:${block.id}:${pkg.id}`,
                      )
                    }
                  />
                </div>
                <div className={styles.pkgField}>
                  <span className={styles.pkgLabel}>Старая</span>
                  <input
                    type="text"
                    className={styles.textInput}
                    value={pkg.oldPrice}
                    onChange={(e) =>
                      updatePricingPackage(
                        block.id,
                        pkg.id,
                        { oldPrice: e.target.value },
                        `pr:pkg:oldPrice:${block.id}:${pkg.id}`,
                      )
                    }
                  />
                </div>
                <div className={styles.pkgField}>
                  <span className={styles.pkgLabel}>Скидка</span>
                  <input
                    type="text"
                    className={styles.textInput}
                    value={pkg.discount}
                    onChange={(e) =>
                      updatePricingPackage(
                        block.id,
                        pkg.id,
                        { discount: e.target.value },
                        `pr:pkg:discount:${block.id}:${pkg.id}`,
                      )
                    }
                  />
                </div>
              </div>

              <div className={styles.pkgField}>
                <span className={styles.pkgLabel}>Подпись</span>
                <input
                  type="text"
                  className={styles.textInput}
                  value={pkg.note}
                  onChange={(e) =>
                    updatePricingPackage(
                      block.id,
                      pkg.id,
                      { note: e.target.value },
                      `pr:pkg:note:${block.id}:${pkg.id}`,
                    )
                  }
                />
              </div>

              <label className={styles.pkgFeaturedRow}>
                <span className={styles.pkgFeaturedLabel}>Выделить («Выгодно»)</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={pkg.featured}
                  aria-label={`Выделить пакет ${index + 1}`}
                  className={cx(styles.darkSwitch, pkg.featured && styles.darkSwitchOn)}
                  onClick={() =>
                    updatePricingPackage(block.id, pkg.id, { featured: !pkg.featured })
                  }
                >
                  <i />
                </button>
              </label>
            </div>
          ))}
        </div>

        <button type="button" className={styles.addPkgBtn} onClick={addPackage}>
          <Plus size={15} /> Добавить пакет
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<PricingContentWidth>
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
