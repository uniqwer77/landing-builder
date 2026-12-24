import { useRef, useState, type ChangeEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  Image as ImageIcon,
  MoveHorizontal,
  Newspaper,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import {
  ARTICLES_ACCENT_COLORS,
  createNewArticlesItem,
} from '../../../../../core/articlesDefaults';
import { normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  ArticlesBlock,
  ArticlesContentWidth,
  ArticlesItem,
  ArticlesTextId,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  ARTICLES_PRESETS,
  buildArticlesPresetPatch,
  findArticlesPreset,
} from './presets';
import styles from './ArticlesSettings.module.css';

interface Props {
  block: ArticlesBlock;
}

function readCompressedImage(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const rawUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawUrl || file.type === 'image/svg+xml' || file.type === 'image/gif') {
        resolve(rawUrl);
        return;
      }

      const img = new window.Image();
      img.onload = () => {
        const maxWidth = 1400;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        try {
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(rawUrl);
            return;
          }
          ctx.drawImage(img, 0, 0, w, h);
          const mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
          resolve(canvas.toDataURL(mime, 0.86));
        } catch {
          resolve(rawUrl);
        }
      };
      img.onerror = () => resolve(rawUrl);
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

interface ArticlesItemEditorProps {
  blockId: string;
  item: ArticlesItem;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function ArticlesItemEditor({
  blockId,
  item,
  index,
  total,
  expanded,
  onToggle,
  onMove,
  onRemove,
}: ArticlesItemEditorProps) {
  const updateArticlesItem = useBuilderStore((s) => s.updateArticlesItem);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const titlePreview = item.title.trim() || `Статья ${index + 1}`;

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !file.type.startsWith('image/')) return;
    const dataUrl = await readCompressedImage(file);
    if (dataUrl) {
      updateArticlesItem(blockId, item.id, { image: dataUrl });
    }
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
            title="Удалить статью"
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
            <span className={styles.itemLabel}>Заголовок</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.title}
              placeholder="Как понять, что ребёнку подойдёт программирование"
              onChange={(e) =>
                updateArticlesItem(
                  blockId,
                  item.id,
                  { title: e.target.value },
                  `ar:title:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Анонс</span>
            <textarea
              className={styles.textArea}
              value={item.excerpt}
              placeholder="5 признаков и простой тест на 10 минут."
              onChange={(e) =>
                updateArticlesItem(
                  blockId,
                  item.id,
                  { excerpt: e.target.value },
                  `ar:excerpt:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Рубрика</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.category}
              placeholder="Профориентация"
              onChange={(e) =>
                updateArticlesItem(
                  blockId,
                  item.id,
                  { category: e.target.value },
                  `ar:category:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Дата</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.date}
              placeholder="28 сен 2026"
              onChange={(e) =>
                updateArticlesItem(
                  blockId,
                  item.id,
                  { date: e.target.value },
                  `ar:date:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Обложка</span>
            <div className={styles.photoRow}>
              <span className={styles.photoThumb}>
                {item.image ? (
                  <>
                    <img src={item.image} alt="" />
                    <button
                      type="button"
                      className={styles.photoClearBtn}
                      title="Удалить фото"
                      aria-label="Удалить фото"
                      onClick={() => updateArticlesItem(blockId, item.id, { image: '' })}
                    >
                      <X size={11} />
                    </button>
                  </>
                ) : (
                  <ImageIcon size={18} />
                )}
              </span>
              <button
                type="button"
                className={styles.uploadBtn}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={14} />
                {item.image ? 'Заменить фото' : 'Загрузить фото'}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className={styles.hiddenFile}
                onChange={handleFileChange}
              />
            </div>
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Ссылка</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.href}
              placeholder="https://..."
              onChange={(e) =>
                updateArticlesItem(
                  blockId,
                  item.id,
                  { href: e.target.value },
                  `ar:href:${blockId}:${item.id}`,
                )
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function ArticlesSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [expandedItemId, setExpandedItemId] = useState<string | null>(
    block.items[0]?.id ?? null,
  );

  const activePreset = findArticlesPreset(block);
  const localAccent = block.accentColor ? normalizeHexColor(block.accentColor) : '';
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: ArticlesTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const moveItem = (index: number, dir: -1 | 1) => {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= block.items.length) return;
    const next = [...block.items];
    [next[index], next[nextIdx]] = [next[nextIdx], next[index]];
    updateBlock(block.id, { items: next });
  };

  const removeItem = (itemId: string) => {
    updateBlock(block.id, {
      items: block.items.filter((item) => item.id !== itemId),
    });
    if (expandedItemId === itemId) {
      setExpandedItemId(null);
    }
  };

  const addItem = () => {
    const created = createNewArticlesItem(block.items.length + 1);
    updateBlock(block.id, {
      items: [...block.items, created],
    });
    setExpandedItemId(created.id);
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Newspaper size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Статьи / новости</h2>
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

      <Section title={`Вариации блока · ${ARTICLES_PRESETS.length}`}>
        <div className={styles.presets}>
          {ARTICLES_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildArticlesPresetPatch(p))}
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
            {ARTICLES_ACCENT_COLORS.map((swatch) => {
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

      <Section title={`Статьи · ${block.items.length}`}>
        <div className={styles.itemStack}>
          {block.items.map((item, idx) => (
            <ArticlesItemEditor
              key={item.id}
              blockId={block.id}
              item={item}
              index={idx}
              total={block.items.length}
              expanded={expandedItemId === item.id}
              onToggle={() =>
                setExpandedItemId((cur) => (cur === item.id ? null : item.id))
              }
              onMove={(dir) => moveItem(idx, dir)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </div>
        <button type="button" className={styles.addBtn} onClick={addItem}>
          <Plus size={15} />
          Добавить статью
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<ArticlesContentWidth>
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
