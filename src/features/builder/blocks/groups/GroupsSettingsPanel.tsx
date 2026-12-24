import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Calendar,
  ChevronDown,
  ChevronUp,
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
  createNewGroupItem,
  GROUPS_ACCENT_COLORS,
} from '../../../../../core/groupsDefaults';
import { normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  GroupItem,
  GroupsBlock,
  GroupsContentWidth,
  GroupsTextId,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildGroupsPresetPatch,
  findGroupsPreset,
  GROUPS_PRESETS,
} from './presets';
import styles from './GroupsSettings.module.css';

interface Props {
  block: GroupsBlock;
}

interface GroupItemEditorProps {
  blockId: string;
  item: GroupItem;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function GroupItemEditor({
  blockId,
  item,
  index,
  total,
  expanded,
  onToggle,
  onMove,
  onRemove,
}: GroupItemEditorProps) {
  const updateGroupItem = useBuilderStore((s) => s.updateGroupItem);
  const titlePreview = item.name.trim() || `Группа ${index + 1}`;

  const parseSeats = (raw: string) => {
    const n = Number(raw);
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.round(n));
  };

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
            title="Удалить группу"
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
              value={item.name}
              placeholder="Python Start"
              onChange={(e) =>
                updateGroupItem(
                  blockId,
                  item.id,
                  { name: e.target.value },
                  `gp:name:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Возраст</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.age}
              placeholder="12–13 лет"
              onChange={(e) =>
                updateGroupItem(
                  blockId,
                  item.id,
                  { age: e.target.value },
                  `gp:age:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Старт</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.start}
              placeholder="7 октября"
              onChange={(e) =>
                updateGroupItem(
                  blockId,
                  item.id,
                  { start: e.target.value },
                  `gp:start:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Дни</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.days}
              placeholder="Пн · Ср"
              onChange={(e) =>
                updateGroupItem(
                  blockId,
                  item.id,
                  { days: e.target.value },
                  `gp:days:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Время</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.time}
              placeholder="17:00–18:30"
              onChange={(e) =>
                updateGroupItem(
                  blockId,
                  item.id,
                  { time: e.target.value },
                  `gp:time:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Свободных мест</span>
            <input
              type="number"
              min={0}
              className={styles.textInput}
              value={item.seats}
              onChange={(e) =>
                updateGroupItem(
                  blockId,
                  item.id,
                  { seats: parseSeats(e.target.value) },
                  `gp:seats:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Цена</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.price}
              placeholder="5 600 ₽/мес"
              onChange={(e) =>
                updateGroupItem(
                  blockId,
                  item.id,
                  { price: e.target.value },
                  `gp:price:${blockId}:${item.id}`,
                )
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function GroupsSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [expandedGroupId, setExpandedGroupId] = useState<string | null>(
    block.groups[0]?.id ?? null,
  );

  const activePreset = findGroupsPreset(block);
  const localAccent = block.accentColor ? normalizeHexColor(block.accentColor) : '';
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: GroupsTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const moveGroup = (index: number, dir: -1 | 1) => {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= block.groups.length) return;
    const next = [...block.groups];
    [next[index], next[nextIdx]] = [next[nextIdx], next[index]];
    updateBlock(block.id, { groups: next });
  };

  const removeGroup = (itemId: string) => {
    updateBlock(block.id, {
      groups: block.groups.filter((item) => item.id !== itemId),
    });
    if (expandedGroupId === itemId) {
      setExpandedGroupId(null);
    }
  };

  const addGroup = () => {
    const created = createNewGroupItem(block.groups.length + 1);
    updateBlock(block.id, {
      groups: [...block.groups, created],
    });
    setExpandedGroupId(created.id);
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Calendar size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Набор в группы</h2>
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

      <Section title={`Вариации блока · ${GROUPS_PRESETS.length}`}>
        <div className={styles.presets}>
          {GROUPS_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildGroupsPresetPatch(p))}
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
          <div className={styles.swatches} role="radiogroup" aria-label="Акцентный цвет">
            {GROUPS_ACCENT_COLORS.map((swatch) => {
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

      <Section title="Заголовок секции">
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">
          <div className={styles.multilineRich}>{richField('subtitle')}</div>
        </Field>
      </Section>

      <Section title={`Группы · ${block.groups.length}`}>
        <div className={styles.itemStack}>
          {block.groups.map((item, idx) => (
            <GroupItemEditor
              key={item.id}
              blockId={block.id}
              item={item}
              index={idx}
              total={block.groups.length}
              expanded={expandedGroupId === item.id}
              onToggle={() =>
                setExpandedGroupId((cur) => (cur === item.id ? null : item.id))
              }
              onMove={(dir) => moveGroup(idx, dir)}
              onRemove={() => removeGroup(item.id)}
            />
          ))}
        </div>
        <button type="button" className={styles.addBtn} onClick={addGroup}>
          <Plus size={15} />
          Добавить группу
        </button>
      </Section>

      <section className={styles.bgSection}>
        <div className={styles.fieldStack}>
          <Field label="Кнопка">{richField('buttonText')}</Field>
        </div>
      </section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<GroupsContentWidth>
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
