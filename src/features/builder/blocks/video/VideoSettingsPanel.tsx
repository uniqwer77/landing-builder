import { useRef } from 'react';
import {
  Copy,
  Eye,
  EyeOff,
  Image as ImageIcon,
  MoveHorizontal,
  Play,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import type {
  Spacing,
  Theme,
  VideoAspectRatio,
  VideoBlock,
  VideoContentWidth,
  VideoPlayerWidth,
  VideoTextId,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildVideoPresetPatch,
  findVideoPreset,
  VIDEO_PRESETS,
} from './presets';
import styles from './VideoSettings.module.css';

interface Props {
  block: VideoBlock;
}

/** Читает загруженное фото как Data URL (крупные растры сжимает, чтобы не переполнять localStorage). */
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
      if (file.type === 'image/svg+xml' || file.size < 260 * 1024) {
        resolve(rawUrl);
        return;
      }

      const img = new window.Image();
      img.onload = () => {
        const maxWidth = 1600;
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

export function VideoSettingsPanel({ block }: Props) {
  const posterInputRef = useRef<HTMLInputElement>(null);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findVideoPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (id: VideoTextId) => (
    <RichField
      value={block.content[id]}
      onChange={(html) => updateContent(block.id, id, html)}
    />
  );

  const handlePosterChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      updateBlock(block.id, { poster: dataUrl });
    } catch {
      // ignore invalid file
    }
  };

  return (
    <aside className={styles.panel} aria-label="Настройки блока Видео">
      <header className={styles.header}>
        <span className={styles.icon}>
          <Play size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Видео</h2>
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

      <Section title={`Вариации блока · ${VIDEO_PRESETS.length}`}>
        <div className={styles.presets}>
          {VIDEO_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildVideoPresetPatch(p))}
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

      <Section title="Видео">
        <Field label="Ссылка">
          <input
            type="url"
            className={styles.textInput}
            value={block.videoUrl}
            placeholder="https://youtu.be/... или VK / Rutube"
            onChange={(e) =>
              updateBlock(
                block.id,
                { videoUrl: e.target.value },
                `video:url:${block.id}`,
              )
            }
          />
        </Field>

        <p className={styles.hintRow}>
          <Play size={13} className={styles.hintIcon} />
          <span>Поддерживаются YouTube, VK Видео, Rutube и прямые ссылки на .mp4</span>
        </p>

        <Field label="Обложка (постер)">
          <div className={styles.photoRow}>
            <span className={styles.photoThumb}>
              {block.poster ? (
                <>
                  <img src={block.poster} alt="" />
                  <button
                    type="button"
                    className={styles.photoClearBtn}
                    title="Удалить обложку"
                    aria-label="Удалить обложку"
                    onClick={() => updateBlock(block.id, { poster: '' })}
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
              onClick={() => posterInputRef.current?.click()}
            >
              <Upload size={14} />
              {block.poster ? 'Заменить фото' : 'Загрузить фото'}
            </button>
            <input
              ref={posterInputRef}
              type="file"
              accept="image/*"
              className={styles.hiddenFile}
              onChange={handlePosterChange}
            />
          </div>
        </Field>
      </Section>

      <Section title="Заголовок секции">
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">
          <div className={styles.multilineRich}>{richField('subtitle')}</div>
        </Field>
      </Section>

      <section className={styles.plainSection}>
        <Field label="Пропорции">
          <Segmented<VideoAspectRatio>
            value={block.aspectRatio}
            options={[
              { value: '16:9', label: '16:9' },
              { value: '4:3', label: '4:3' },
              { value: '1:1', label: '1:1' },
              { value: '9:16', label: '9:16' },
            ]}
            onChange={(aspectRatio) =>
              updateBlock(block.id, { aspectRatio, offsets: {}, sizes: {} })
            }
          />
        </Field>

        <Field label="Ширина плеера">
          <Segmented<VideoPlayerWidth>
            value={block.playerWidth}
            options={[
              { value: 'narrow', label: 'Узкий' },
              { value: 'normal', label: 'Обычный' },
              { value: 'wide', label: 'Широкий' },
            ]}
            onChange={(playerWidth) =>
              updateBlock(block.id, { playerWidth, offsets: {}, sizes: {} })
            }
          />
        </Field>
      </section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <Segmented<VideoContentWidth>
            value={block.contentWidth}
            options={[
              { value: 'narrow', label: 'Узкий' },
              { value: 'normal', label: 'Обычный' },
              { value: 'wide', label: 'Широкий' },
              { value: 'full', label: 'Во всю' },
            ]}
            onChange={(contentWidth) =>
              updateBlock(block.id, { contentWidth, offsets: {}, sizes: {} })
            }
          />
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
