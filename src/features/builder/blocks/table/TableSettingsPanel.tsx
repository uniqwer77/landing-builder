import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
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
import { createNewTableRow, parseTableCells } from '../../../../../core/tableDefaults';
import type {
  Spacing,
  TableBlock,
  TableContentWidth,
  TableRow,
  TableTextId,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildTablePresetPatch,
  findTablePreset,
  TABLE_PRESETS,
} from './presets';
import styles from './TableSettings.module.css';

interface Props {
  block: TableBlock;
}

interface RowEditorProps {
  blockId: string;
  row: TableRow;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function RowEditor({
  blockId,
  row,
  index,
  total,
  expanded,
  onToggle,
  onMove,
  onRemove,
}: RowEditorProps) {
  const updateTableRow = useBuilderStore((s) => s.updateTableRow);
  const titlePreview = row.cells.trim() || `Строка ${index + 1}`;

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
            title="Удалить строку"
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
            <span className={styles.itemLabel}>Ячейки через |</span>
            <input
              type="text"
              className={styles.textInput}
              value={row.cells}
              placeholder="Параметр | Значение 1 | Значение 2"
              onChange={(e) =>
                updateTableRow(
                  blockId,
                  row.id,
                  { cells: e.target.value },
                  `table:row:cells:${blockId}:${row.id}`,
                )
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function TableSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [expandedId, setExpandedId] = useState<string | null>(block.rows[0]?.id ?? null);

  const activePreset = findTablePreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: TableTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const moveRow = (index: number, dir: -1 | 1) => {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= block.rows.length) return;
    const next = [...block.rows];
    [next[index], next[nextIdx]] = [next[nextIdx], next[index]];
    updateBlock(block.id, { rows: next });
  };

  const removeRow = (rowId: string) => {
    updateBlock(block.id, {
      rows: block.rows.filter((row) => row.id !== rowId),
    });
    if (expandedId === rowId) {
      setExpandedId(null);
    }
  };

  const addRow = () => {
    const colCount = Math.max(parseTableCells(block.headerRow).length, 1);
    const created = createNewTableRow(colCount, block.rows.length + 1);
    updateBlock(block.id, {
      rows: [...block.rows, created],
    });
    setExpandedId(created.id);
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Table size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Таблица</h2>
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

      <Section title={`Вариации блока · ${TABLE_PRESETS.length}`}>
        <div className={styles.presets}>
          {TABLE_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildTablePresetPatch(p))}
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

      <Section title="Данные">
        <Field label="Шапка (ячейки через |)">
          <input
            type="text"
            className={styles.textInput}
            value={block.headerRow}
            placeholder="Параметр | Онлайн | Очно"
            onChange={(e) =>
              updateBlock(
                block.id,
                { headerRow: e.target.value },
                `table:headerRow:${block.id}`,
              )
            }
          />
        </Field>
        <p className={styles.dataHint}>
          <Table size={14} className={styles.dataHintIcon} />
          <span>Разделяйте ячейки вертикальной чертой: «Параметр | Онлайн | Очно».</span>
        </p>
      </Section>

      <Section title={`Строки · ${block.rows.length}`}>
        <div className={styles.itemStack}>
          {block.rows.map((row, idx) => (
            <RowEditor
              key={row.id}
              blockId={block.id}
              row={row}
              index={idx}
              total={block.rows.length}
              expanded={expandedId === row.id}
              onToggle={() => setExpandedId((cur) => (cur === row.id ? null : row.id))}
              onMove={(dir) => moveRow(idx, dir)}
              onRemove={() => removeRow(row.id)}
            />
          ))}
        </div>
        <button type="button" className={styles.addBtn} onClick={addRow}>
          <Plus size={15} />
          Добавить строку
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<TableContentWidth>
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
