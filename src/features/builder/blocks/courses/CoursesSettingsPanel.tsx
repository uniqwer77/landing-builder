import {
  ArrowDown,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  GraduationCap,
  MoveHorizontal,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { createNewCourseItem } from '../../../../../core/coursesDefaults';
import { cx } from '../../../../../core/cx';
import type {
  CoursesBlock,
  CoursesContentWidth,
  CoursesItem,
  CoursesTextId,
  CoursesTheme,
  Spacing,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildCoursesPresetPatch,
  COURSES_PRESETS,
  findCoursesPreset,
} from './presets';
import styles from './CoursesSettings.module.css';

interface Props {
  block: CoursesBlock;
}

interface CourseItemEditorProps {
  blockId: string;
  item: CoursesItem;
  index: number;
  total: number;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function CourseItemEditor({
  blockId,
  item,
  index,
  total,
  onMove,
  onRemove,
}: CourseItemEditorProps) {
  const updateCoursesItem = useBuilderStore((s) => s.updateCoursesItem);

  return (
    <div className={styles.itemCard}>
      <div className={styles.itemCardHead}>
        <span className={styles.itemIndex}>#{index + 1}</span>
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
            title="Удалить модуль"
            disabled={total <= 1}
            onClick={onRemove}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Метка</span>
        <RichField
          key={`${blockId}:${item.id}:tag`}
          value={item.tag}
          onChange={(html) =>
            updateCoursesItem(
              blockId,
              item.id,
              { tag: html },
              `courses:item:tag:${blockId}:${item.id}`,
            )
          }
        />
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Название</span>
        <RichField
          key={`${blockId}:${item.id}:title`}
          value={item.title}
          onChange={(html) =>
            updateCoursesItem(
              blockId,
              item.id,
              { title: html },
              `courses:item:title:${blockId}:${item.id}`,
            )
          }
        />
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Описание</span>
        <div className={styles.itemMultiline}>
          <RichField
            key={`${blockId}:${item.id}:description`}
            value={item.description}
            onChange={(html) =>
              updateCoursesItem(
                blockId,
                item.id,
                { description: html },
                `courses:item:description:${blockId}:${item.id}`,
              )
            }
          />
        </div>
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Уроки</span>
        <RichField
          key={`${blockId}:${item.id}:lessons`}
          value={item.lessons}
          onChange={(html) =>
            updateCoursesItem(
              blockId,
              item.id,
              { lessons: html },
              `courses:item:lessons:${blockId}:${item.id}`,
            )
          }
        />
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Часы</span>
        <RichField
          key={`${blockId}:${item.id}:hours`}
          value={item.hours}
          onChange={(html) =>
            updateCoursesItem(
              blockId,
              item.id,
              { hours: html },
              `courses:item:hours:${blockId}:${item.id}`,
            )
          }
        />
      </div>
    </div>
  );
}

export function CoursesSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findCoursesPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: CoursesTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const moveItem = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= block.items.length) return;
    const next = [...block.items];
    [next[index], next[target]] = [next[target], next[index]];
    updateBlock(block.id, { items: next });
  };

  const removeItem = (itemId: string) => {
    if (block.items.length <= 1) return;
    updateBlock(block.id, {
      items: block.items.filter((it) => it.id !== itemId),
    });
  };

  const addItem = () => {
    updateBlock(block.id, {
      items: [...block.items, createNewCourseItem(block.items.length + 1)],
    });
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <GraduationCap size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Курсы / программа</h2>
          <p>Двойной клик по тексту — правка · клик по элементу — размер и положение</p>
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

      <Section title={`Вариации блока · ${COURSES_PRESETS.length}`}>
        <div className={styles.presets}>
          {COURSES_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildCoursesPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <section className={styles.plainSection}>
        <Field label="Фон">
          <Segmented<CoursesTheme>
            value={block.theme ?? (block.layout === 'dark' ? 'dark' : 'auto')}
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

      <Section title={`Элементы · ${block.items.length}`}>
        <div className={styles.itemStack}>
          {block.items.map((item, index) => (
            <CourseItemEditor
              key={item.id}
              blockId={block.id}
              item={item}
              index={index}
              total={block.items.length}
              onMove={(dir) => moveItem(index, dir)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </div>

        <button type="button" className={styles.addBtn} onClick={addItem}>
          <Plus size={15} /> Добавить модуль
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<CoursesContentWidth>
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
