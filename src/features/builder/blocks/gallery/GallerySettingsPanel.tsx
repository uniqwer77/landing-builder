import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  GalleryHorizontal,
  Grid2x2,
  Image as ImageIcon,
  LayoutDashboard,
  MoveHorizontal,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import {
  createNewGalleryItem,
  GALLERY_MAX_GAP,
  GALLERY_MIN_GAP,
} from '../../../../../core/galleryDefaults';
import type {
  GalleryAspect,
  GalleryBlock,
  GalleryColumns,
  GalleryContentWidth,
  GalleryItem,
  GalleryLayout,
  GalleryTextId,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildGalleryPresetPatch,
  findGalleryPreset,
  GALLERY_PRESETS,
} from './presets';
import styles from './GallerySettings.module.css';

interface Props {
  block: GalleryBlock;
}

/** Читает фото галереи как Data URL (крупные растры сжимает, чтобы не переполнять localStorage). */
function readImageAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Не удалось прочитать файл'));
    reader.onload = () => {
      const rawUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawUrl) {
        reject(new Error('Пустой файл изображения'));
        return;
      }
      if (file.type === 'image/svg+xml' || file.size < 220 * 1024) {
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

interface PhotoItemEditorProps {
  blockId: string;
  item: GalleryItem;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function PhotoItemEditor({
  blockId,
  item,
  index,
  total,
  expanded,
  onToggle,
  onMove,
  onRemove,
}: PhotoItemEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const updateGalleryItem = useBuilderStore((s) => s.updateGalleryItem);
  const titlePreview = item.caption.trim() || `фото ${index + 1}`;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      updateGalleryItem(blockId, item.id, { image: dataUrl });
    } catch {
      // ignore invalid file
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
            title="Удалить фото"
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
            <span className={styles.itemLabel}>Подпись</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.caption}
              placeholder={`фото ${index + 1}`}
              onChange={(e) =>
                updateGalleryItem(
                  blockId,
                  item.id,
                  { caption: e.target.value },
                  `gallery:item:caption:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Изображение</span>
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
                      onClick={() => updateGalleryItem(blockId, item.id, { image: '' })}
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
        </div>
      )}
    </div>
  );
}

export function GallerySettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [expandedId, setExpandedId] = useState<string | null>(block.items[0]?.id ?? null);

  const activePreset = findGalleryPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: GalleryTextId) => (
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
    const next = block.items.filter((it) => it.id !== itemId);
    updateBlock(block.id, { items: next });
    if (expandedId === itemId) {
      setExpandedId(next[0]?.id ?? null);
    }
  };

  const addItem = () => {
    const item = createNewGalleryItem(block.items.length + 1);
    updateBlock(block.id, {
      items: [...block.items, item],
    });
    setExpandedId(item.id);
  };

  const setLayout = (layout: GalleryLayout) => {
    if (layout === block.layout) return;
    updateBlock(block.id, { layout });
  };

  const gapPercent =
    ((block.gap - GALLERY_MIN_GAP) / (GALLERY_MAX_GAP - GALLERY_MIN_GAP)) * 100;

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <ImageIcon size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Галерея</h2>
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

      <Section title={`Вариации блока · ${GALLERY_PRESETS.length}`}>
        <div className={styles.presets}>
          {GALLERY_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildGalleryPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <section className={styles.plainSection}>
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

      <section className={styles.plainSection}>
        <Field label="Вид">
          <div className={styles.modeSegmented}>
            <button
              type="button"
              className={cx(block.layout === 'grid' && styles.modeActive)}
              onClick={() => setLayout('grid')}
            >
              <Grid2x2 size={14} /> Сетка
            </button>
            <button
              type="button"
              className={cx(block.layout === 'slider' && styles.modeActive)}
              onClick={() => setLayout('slider')}
            >
              <GalleryHorizontal size={14} /> Слайдер
            </button>
            <button
              type="button"
              className={cx(block.layout === 'masonry' && styles.modeActive)}
              onClick={() => setLayout('masonry')}
            >
              <LayoutDashboard size={14} /> Мозаика
            </button>
          </div>
        </Field>

        {block.layout !== 'slider' && (
          <Field label="Колонок">
            <Segmented<`${GalleryColumns}`>
              value={`${block.columns}`}
              options={[
                { value: '2', label: '2' },
                { value: '3', label: '3' },
                { value: '4', label: '4' },
                { value: '5', label: '5' },
              ]}
              onChange={(v) =>
                updateBlock(block.id, { columns: Number(v) as GalleryColumns })
              }
            />
          </Field>
        )}

        {block.layout !== 'masonry' && (
          <Field label="Пропорции">
            <Segmented<GalleryAspect>
              value={block.aspect}
              options={[
                { value: '1:1', label: '1:1' },
                { value: '4:3', label: '4:3' },
                { value: '3:2', label: '3:2' },
                { value: '16:9', label: '16:9' },
              ]}
              onChange={(aspect) => updateBlock(block.id, { aspect })}
            />
          </Field>
        )}

        {block.layout !== 'slider' && (
          <div className={styles.rangeField}>
            <div className={styles.rangeHead}>
              <span className={styles.rangeLabel}>Отступ между фото</span>
              <span className={styles.rangeValue}>{block.gap} px</span>
            </div>
            <input
              type="range"
              className={styles.rangeInput}
              min={GALLERY_MIN_GAP}
              max={GALLERY_MAX_GAP}
              step={2}
              value={block.gap}
              style={{ '--range-pct': `${gapPercent}%` } as React.CSSProperties}
              onChange={(e) =>
                updateBlock(block.id, { gap: Number(e.target.value) })
              }
            />
          </div>
        )}
      </section>

      <Section title="Заголовок секции">
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">
          <div className={styles.multilineRich}>{richField('subtitle')}</div>
        </Field>
      </Section>

      <Section title={`Фотографии · ${block.items.length}`}>
        <div className={styles.itemStack}>
          {block.items.map((item, index) => (
            <PhotoItemEditor
              key={item.id}
              blockId={block.id}
              item={item}
              index={index}
              total={block.items.length}
              expanded={expandedId === item.id}
              onToggle={() => setExpandedId((cur) => (cur === item.id ? null : item.id))}
              onMove={(dir) => moveItem(index, dir)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </div>

        <button type="button" className={styles.addBtn} onClick={addItem}>
          <Plus size={15} /> Добавить фото
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<GalleryContentWidth>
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
