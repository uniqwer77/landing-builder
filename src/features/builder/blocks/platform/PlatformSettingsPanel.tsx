import {
  ArrowDown,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Monitor,
  MoveHorizontal,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import {
  createNewPlatformBullet,
  createNewPlatformScreen,
  PLATFORM_ACCENT_COLORS,
} from '../../../../../core/platformDefaults';
import { normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  PlatformBlock,
  PlatformContentWidth,
  PlatformLayout,
  PlatformTextId,
  PlatformTheme,
  Spacing,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildPlatformPresetPatch,
  findPlatformPreset,
  PLATFORM_PRESETS,
} from './presets';
import styles from './PlatformSettings.module.css';

interface Props {
  block: PlatformBlock;
}

const LAYOUT_OPTIONS: { value: PlatformLayout; label: string }[] = [
  { value: 'split', label: 'Текст + скрин' },
  { value: 'big', label: 'Большие скрины' },
  { value: 'carousel', label: 'Карусель' },
  { value: 'gallery', label: 'Галерея' },
];

export function PlatformSettingsPanel({ block }: Props) {
  const siteStyle = useBuilderStore((s) => s.siteStyle);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updatePlatformScreen = useBuilderStore((s) => s.updatePlatformScreen);
  const updatePlatformBullet = useBuilderStore((s) => s.updatePlatformBullet);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findPlatformPreset(block);
  const effectiveAccent = normalizeHexColor(block.accentColor || siteStyle.accentColor);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: PlatformTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const moveScreen = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= block.screens.length) return;
    const next = [...block.screens];
    [next[index], next[target]] = [next[target], next[index]];
    updateBlock(block.id, { screens: next });
  };

  const addScreen = () => {
    const nextScreen = createNewPlatformScreen(block.screens.length + 1);
    updateBlock(block.id, { screens: [...block.screens, nextScreen] });
  };

  const removeScreen = (screenId: string) => {
    if (block.screens.length <= 1) return;
    updateBlock(block.id, {
      screens: block.screens.filter((s) => s.id !== screenId),
    });
  };

  const addBullet = () => {
    const nextBullet = createNewPlatformBullet();
    updateBlock(block.id, { bullets: [...block.bullets, nextBullet] });
  };

  const removeBullet = (bulletId: string) => {
    updateBlock(block.id, {
      bullets: block.bullets.filter((b) => b.id !== bulletId),
    });
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Monitor size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>О платформе</h2>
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

      <Section title={`Вариации блока · ${PLATFORM_PRESETS.length}`}>
        <div className={styles.presets}>
          {PLATFORM_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildPlatformPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Вид блока">
        <div className={styles.layoutGrid} role="radiogroup" aria-label="Вид блока">
          {LAYOUT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={block.layout === opt.value}
              className={styles.layoutBtn}
              data-active={block.layout === opt.value ? 'true' : undefined}
              onClick={() => updateBlock(block.id, { layout: opt.value })}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <p className={styles.hint}>
          <Monitor size={14} className={styles.hintIcon} />
          <span>
            «Текст + скрин» использует первый экран. Остальные виды показывают все добавленные.
          </span>
        </p>
      </Section>

      <Section title="Содержание">
        <Field label="Надзаголовок">{richField('eyebrow')}</Field>
        <Field label="Заголовок">
          <div className={styles.multilineRich}>{richField('title')}</div>
        </Field>
        <Field label="Описание">
          <div className={styles.tallRich}>{richField('description')}</div>
        </Field>
        <Field label="Кнопка">{richField('buttonText')}</Field>

        <Field label="Фон">
          <Segmented<PlatformTheme>
            value={block.theme ?? 'auto'}
            options={[
              { value: 'auto', label: 'Стиль сайта' },
              { value: 'light', label: 'Светлый' },
              { value: 'dark', label: 'Тёмный' },
            ]}
            onChange={(theme) => updateBlock(block.id, { theme })}
          />
        </Field>

        <Field label="Акцент">
          <div className={styles.swatches} role="radiogroup" aria-label="Акцент">
            {PLATFORM_ACCENT_COLORS.map((swatch) => {
              const isActive = effectiveAccent === swatch.hex;
              const isCustomSelected =
                Boolean(block.accentColor) && normalizeHexColor(block.accentColor) === swatch.hex;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  aria-label={swatch.label}
                  title={
                    isCustomSelected
                      ? `${swatch.label} (нажмите ещё раз, чтобы вернуть цвет сайта)`
                      : swatch.label
                  }
                  className={styles.swatchBtn}
                  data-active={isActive ? 'true' : undefined}
                  onClick={() =>
                    updateBlock(block.id, {
                      accentColor: isCustomSelected ? '' : swatch.hex,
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
      </Section>

      <Section title={`Графические элементы · ${block.screens.length}`}>
        <div className={styles.screenStack}>
          {block.screens.map((screen, idx) => (
            <div key={screen.id} className={styles.screenCard}>
              <div className={styles.screenTop}>
                <div className={styles.reorderCol}>
                  <button
                    type="button"
                    className={styles.reorderBtn}
                    title="Выше"
                    disabled={idx === 0}
                    onClick={() => moveScreen(idx, -1)}
                  >
                    <ArrowUp size={12} />
                  </button>
                  <button
                    type="button"
                    className={styles.reorderBtn}
                    title="Ниже"
                    disabled={idx === block.screens.length - 1}
                    onClick={() => moveScreen(idx, 1)}
                  >
                    <ArrowDown size={12} />
                  </button>
                </div>

                <div className={styles.screenThumb} aria-hidden="true">
                  <ImageIcon size={18} />
                </div>

                <span className={styles.screenSpacer}>Экран {idx + 1}</span>

                <button
                  type="button"
                  className={styles.iconTrashBtn}
                  title="Удалить экран"
                  aria-label="Удалить экран"
                  disabled={block.screens.length <= 1}
                  onClick={() => removeScreen(screen.id)}
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div className={styles.field}>
                <span className={styles.fieldLabel}>Подпись</span>
                <input
                  type="text"
                  className={styles.textInput}
                  value={screen.caption}
                  placeholder="дашборд ученика"
                  onChange={(e) =>
                    updatePlatformScreen(
                      block.id,
                      screen.id,
                      { caption: e.target.value },
                      `pl:screen:${block.id}:${screen.id}`,
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>

        <button type="button" className={styles.dashedBtn} onClick={addScreen}>
          <ImageIcon size={15} /> Добавить графический элемент
        </button>
      </Section>

      <Section title={`Выгоды · ${block.bullets.length}`}>
        <div className={styles.bulletStack}>
          {block.bullets.map((bullet) => (
            <div key={bullet.id} className={styles.bulletRow}>
              <input
                type="text"
                className={styles.textInput}
                value={bullet.text}
                placeholder="Текст выгоды"
                onChange={(e) =>
                  updatePlatformBullet(
                    block.id,
                    bullet.id,
                    { text: e.target.value },
                    `pl:bullet:${block.id}:${bullet.id}`,
                  )
                }
              />
              <button
                type="button"
                className={styles.iconTrashBtn}
                title="Удалить выгоду"
                aria-label="Удалить выгоду"
                onClick={() => removeBullet(bullet.id)}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        <button type="button" className={styles.dashedBtn} onClick={addBullet}>
          <Plus size={15} /> Добавить выгоду
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<PlatformContentWidth>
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
        <p className={styles.hint}>
          <MoveHorizontal size={14} className={styles.hintIcon} />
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
