import { useRef } from 'react';
import {
  Copy,
  Eye,
  EyeOff,
  Image as ImageIcon,
  MoveHorizontal,
  Play,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import { createNewMediaPhoto } from '../../../../../core/mediaDefaults';
import type {
  MediaBlock,
  MediaContentWidth,
  MediaLayout,
  MediaPhotoItem,
  MediaTextId,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildMediaPresetPatch,
  findMediaPreset,
  MEDIA_PRESETS,
} from './presets';
import styles from './MediaSettings.module.css';

interface Props {
  block: MediaBlock;
}

const MODE_OPTIONS: Array<{ value: MediaLayout; label: string }> = [
  { value: 'videoGrid', label: 'Видео + сетка' },
  { value: 'split', label: 'Видео + фото' },
  { value: 'gallery', label: 'Галерея' },
  { value: 'carousel', label: 'Карусель' },
  { value: 'auto', label: 'Авто по кругу' },
];

/** Читает фото как Data URL (крупные растры сжимает, чтобы не переполнять localStorage). */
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

interface PhotoCardProps {
  blockId: string;
  item: MediaPhotoItem;
  index: number;
  total: number;
  onRemove: () => void;
}

function PhotoCard({ blockId, item, index, total, onRemove }: PhotoCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const updateMediaPhoto = useBuilderStore((s) => s.updateMediaPhoto);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      updateMediaPhoto(blockId, item.id, { image: dataUrl });
    } catch {
      // ignore invalid file
    }
  };

  return (
    <div className={styles.itemCard}>
      <div className={styles.itemCardHead}>
        <span className={styles.itemTitle}>Фото #{index + 1}</span>
        <button
          type="button"
          className={styles.tinyBtn}
          title="Удалить фото"
          disabled={total <= 1}
          onClick={onRemove}
        >
          <Trash2 size={14} />
        </button>
      </div>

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
                onClick={() => updateMediaPhoto(blockId, item.id, { image: '' })}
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

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Подпись плейсхолдера</span>
        <input
          type="text"
          className={styles.textInput}
          value={item.caption}
          placeholder={`фото с занятия ${index + 1}`}
          onChange={(e) =>
            updateMediaPhoto(
              blockId,
              item.id,
              { caption: e.target.value },
              `media:photo:caption:${blockId}:${item.id}`,
            )
          }
        />
      </div>
    </div>
  );
}

export function MediaSettingsPanel({ block }: Props) {
  const videoPreviewInputRef = useRef<HTMLInputElement>(null);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findMediaPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: MediaTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const handleVideoPreviewChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      updateBlock(block.id, { videoPreview: dataUrl });
    } catch {
      // ignore invalid file
    }
  };

  const removePhoto = (photoId: string) => {
    if (block.photos.length <= 1) return;
    updateBlock(block.id, {
      photos: block.photos.filter((p) => p.id !== photoId),
    });
  };

  const addPhoto = () => {
    const photo = createNewMediaPhoto(block.photos.length + 1);
    updateBlock(block.id, {
      photos: [...block.photos, photo],
    });
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Play size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Видео и фото</h2>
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

      <Section title={`Вариации блока · ${MEDIA_PRESETS.length}`}>
        <div className={styles.presets}>
          {MEDIA_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildMediaPresetPatch(p))}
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

      <Section title="Вид блока">
        <div className={styles.modeWrap}>
          {MODE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={cx(block.layout === opt.value && styles.modeActive)}
              onClick={() => updateBlock(block.id, { layout: opt.value })}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <p className={styles.hintRow}>
          <Play size={13} className={styles.hintIcon} />
          <span>
            «Галерея» показывает только фото мозаикой. «Авто по кругу» — бесконечная лента фото,
            замирает при наведении.
          </span>
        </p>
      </Section>

      <Section title="Секция">
        <Field label="Надзаголовок">{richField('eyebrow')}</Field>
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">
          <div className={styles.multilineRich}>{richField('subtitle')}</div>
        </Field>
      </Section>

      <Section title="Видео">
        <Field label="Ссылка (YouTube / VK / Rutube)">
          <input
            type="url"
            className={styles.textInput}
            value={block.videoUrl}
            placeholder="https://youtube.com/watch?v=..."
            onChange={(e) => updateBlock(block.id, { videoUrl: e.target.value })}
          />
        </Field>

        <Field label="Превью (если без видео)">
          <div className={styles.photoRow}>
            <span className={styles.photoThumb}>
              {block.videoPreview ? (
                <>
                  <img src={block.videoPreview} alt="" />
                  <button
                    type="button"
                    className={styles.photoClearBtn}
                    title="Удалить превью"
                    aria-label="Удалить превью"
                    onClick={() => updateBlock(block.id, { videoPreview: '' })}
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
              onClick={() => videoPreviewInputRef.current?.click()}
            >
              <Upload size={14} />
              {block.videoPreview ? 'Заменить фото' : 'Загрузить фото'}
            </button>
            <input
              ref={videoPreviewInputRef}
              type="file"
              accept="image/*"
              className={styles.hiddenFile}
              onChange={handleVideoPreviewChange}
            />
          </div>
        </Field>

        <p className={styles.hintRow}>
          <Play size={13} className={styles.hintIcon} />
          <span>В превью видео встраивается плеером. В «Галерее» видео скрыто.</span>
        </p>
      </Section>

      <Section title={`Фотографии · ${block.photos.length}`}>
        <div className={styles.itemStack}>
          {block.photos.map((item, index) => (
            <PhotoCard
              key={item.id}
              blockId={block.id}
              item={item}
              index={index}
              total={block.photos.length}
              onRemove={() => removePhoto(item.id)}
            />
          ))}
        </div>

        <button type="button" className={styles.addBtn} onClick={addPhoto}>
          <Plus size={15} /> Добавить фото
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<MediaContentWidth>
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
