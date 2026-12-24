import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  Link2,
  MoveHorizontal,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  ANCHOR_MENU_ACCENT_COLORS,
  createNewAnchorMenuItem,
} from '../../../../../core/anchorMenuDefaults';
import { cx } from '../../../../../core/cx';
import { isValidHexColor, normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  AnchorMenuBlock,
  AnchorMenuContentWidth,
  AnchorMenuItem,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented, Switch } from '../../ui/controls';
import {
  ANCHOR_MENU_PRESETS,
  buildAnchorMenuPresetPatch,
  findAnchorMenuPreset,
} from './presets';
import styles from './AnchorMenuSettings.module.css';

interface Props {
  block: AnchorMenuBlock;
}

interface ItemEditorProps {
  blockId: string;
  item: AnchorMenuItem;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function AnchorItemEditor({
  blockId,
  item,
  index,
  total,
  expanded,
  onToggle,
  onMove,
  onRemove,
}: ItemEditorProps) {
  const updateAnchorMenuItem = useBuilderStore((s) => s.updateAnchorMenuItem);
  const titlePreview = item.label.trim() || `Пункт ${index + 1}`;

  return (
    <div className={styles.itemCard} data-expanded={expanded ? 'true' : undefined}>
      <div className={styles.itemCardHead}>
        <button type="button" className={styles.itemToggle} onClick={onToggle}>
          <span className={styles.itemIndex}>{index + 1}</span>
          <span className={styles.itemTitlePreview}>{titlePreview}</span>
        </button>
        <div className={styles.itemHeadActions}>
          <button
            type="button"
            className={styles.tinyBtn}
            title="Переместить выше"
            disabled={index === 0}
            onClick={() => onMove(-1)}
          >
            <ArrowUp size={14} />
          </button>
          <button
            type="button"
            className={styles.tinyBtn}
            title="Переместить ниже"
            disabled={index === total - 1}
            onClick={() => onMove(1)}
          >
            <ArrowDown size={14} />
          </button>
          <button
            type="button"
            className={cx(styles.tinyBtn, styles.tinyDangerBtn)}
            title="Удалить пункт"
            disabled={total <= 1}
            onClick={onRemove}
          >
            <Trash2 size={14} />
          </button>
          <button
            type="button"
            className={styles.tinyBtn}
            title={expanded ? 'Свернуть' : 'Развернуть'}
            onClick={onToggle}
          >
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className={styles.itemBody}>
          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Название</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.label}
              placeholder="О курсе"
              onChange={(e) =>
                updateAnchorMenuItem(
                  blockId,
                  item.id,
                  { label: e.target.value },
                  `am:label:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Якорь (#id)</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.href}
              placeholder="#about"
              onChange={(e) =>
                updateAnchorMenuItem(
                  blockId,
                  item.id,
                  { href: e.target.value },
                  `am:href:${blockId}:${item.id}`,
                )
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function AnchorMenuSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);

  const [expandedItemId, setExpandedItemId] = useState<string | null>(
    block.items[0]?.id ?? null,
  );

  const activePreset = findAnchorMenuPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;
  const localAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';

  const moveItem = (index: number, dir: -1 | 1) => {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= block.items.length) return;
    const next = [...block.items];
    [next[index], next[nextIdx]] = [next[nextIdx], next[index]];
    updateBlock(block.id, { items: next });
  };

  const removeItem = (itemId: string) => {
    if (block.items.length <= 1) return;
    const next = block.items.filter((it) => it.id !== itemId);
    updateBlock(block.id, { items: next });
    if (expandedItemId === itemId) {
      setExpandedItemId(next[0]?.id ?? null);
    }
  };

  const addItem = () => {
    const item = createNewAnchorMenuItem(block.items.length);
    updateBlock(block.id, { items: [...block.items, item] });
    setExpandedItemId(item.id);
  };

  return (
    <aside className={styles.panel} aria-label="Настройки блока Якорное меню">
      <header className={styles.header}>
        <div className={styles.icon}>
          <Link2 size={18} />
        </div>
        <div className={styles.headerMain}>
          <h2>Якорное меню</h2>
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

      <Section title={`Вариации блока · ${ANCHOR_MENU_PRESETS.length}`}>
        <div className={styles.presets}>
          {ANCHOR_MENU_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildAnchorMenuPresetPatch(p))}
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

        <Field label="Акцентный цвет">
          <div className={styles.swatches}>
            {ANCHOR_MENU_ACCENT_COLORS.map((swatch) => {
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
      </section>

      <Section title={`Пункты · ${block.items.length}`}>
        <div className={styles.itemsList}>
          {block.items.map((item, idx) => (
            <AnchorItemEditor
              key={item.id}
              blockId={block.id}
              item={item}
              index={idx}
              total={block.items.length}
              expanded={expandedItemId === item.id}
              onToggle={() =>
                setExpandedItemId((curr) => (curr === item.id ? null : item.id))
              }
              onMove={(dir) => moveItem(idx, dir)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </div>

        <button type="button" className={styles.addBtn} onClick={addItem}>
          <Plus size={15} />
          Добавить пункт
        </button>
      </Section>

      <section className={styles.bgSection}>
        <Field label="Кнопка справа (пусто — скрыть)">
          <input
            type="text"
            className={styles.textInput}
            value={block.ctaLabel}
            placeholder="Записаться"
            onChange={(e) =>
              updateBlock(
                block.id,
                { ctaLabel: e.target.value },
                `am:cta:${block.id}`,
              )
            }
          />
        </Field>

        <Switch
          label="Прилипает при прокрутке"
          checked={block.sticky}
          onChange={(sticky) => updateBlock(block.id, { sticky })}
        />
      </section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<AnchorMenuContentWidth>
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
