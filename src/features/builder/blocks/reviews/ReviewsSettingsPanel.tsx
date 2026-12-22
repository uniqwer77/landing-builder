import {
  ArrowDown,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  MoveHorizontal,
  Plus,
  Quote,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { createNewReviewItem } from '../../../../../core/reviewsDefaults';
import { cx } from '../../../../../core/cx';
import type {
  ReviewsBlock,
  ReviewsContentWidth,
  ReviewsItem,
  ReviewsTextId,
  ReviewsTheme,
  Spacing,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildReviewsPresetPatch,
  findReviewsPreset,
  REVIEWS_PRESETS,
} from './presets';
import styles from './ReviewsSettings.module.css';

interface Props {
  block: ReviewsBlock;
}

interface ReviewItemEditorProps {
  blockId: string;
  item: ReviewsItem;
  index: number;
  total: number;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function ReviewItemEditor({
  blockId,
  item,
  index,
  total,
  onMove,
  onRemove,
}: ReviewItemEditorProps) {
  const updateReviewsItem = useBuilderStore((s) => s.updateReviewsItem);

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
            title="Удалить отзыв"
            disabled={total <= 1}
            onClick={onRemove}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Имя</span>
        <RichField
          key={`${blockId}:${item.id}:name`}
          value={item.name}
          onChange={(html) =>
            updateReviewsItem(
              blockId,
              item.id,
              { name: html },
              `reviews:item:name:${blockId}:${item.id}`,
            )
          }
        />
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Подпись</span>
        <RichField
          key={`${blockId}:${item.id}:role`}
          value={item.role}
          onChange={(html) =>
            updateReviewsItem(
              blockId,
              item.id,
              { role: html },
              `reviews:item:role:${blockId}:${item.id}`,
            )
          }
        />
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Отзыв</span>
        <div className={styles.itemMultiline}>
          <RichField
            key={`${blockId}:${item.id}:text`}
            value={item.text}
            onChange={(html) =>
              updateReviewsItem(
                blockId,
                item.id,
                { text: html },
                `reviews:item:text:${blockId}:${item.id}`,
              )
            }
          />
        </div>
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Источник (текст ссылки)</span>
        <RichField
          key={`${blockId}:${item.id}:sourceLabel`}
          value={item.sourceLabel}
          onChange={(html) =>
            updateReviewsItem(
              blockId,
              item.id,
              { sourceLabel: html },
              `reviews:item:sourceLabel:${blockId}:${item.id}`,
            )
          }
        />
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Ссылка на отзыв</span>
        <input
          type="url"
          className={styles.urlInput}
          value={item.sourceUrl}
          placeholder="https://yandex.ru/maps"
          onChange={(e) =>
            updateReviewsItem(
              blockId,
              item.id,
              { sourceUrl: e.target.value },
              `reviews:item:sourceUrl:${blockId}:${item.id}`,
            )
          }
        />
      </div>
    </div>
  );
}

export function ReviewsSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findReviewsPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: ReviewsTextId) => (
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
      items: [...block.items, createNewReviewItem()],
    });
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Quote size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Отзывы</h2>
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

      <Section title={`Вариации блока · ${REVIEWS_PRESETS.length}`}>
        <div className={styles.presets}>
          {REVIEWS_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildReviewsPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <section className={styles.plainSection}>
        <Field label="Фон">
          <Segmented<ReviewsTheme>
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
            <ReviewItemEditor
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
          <Plus size={15} /> Добавить отзыв
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<ReviewsContentWidth>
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
