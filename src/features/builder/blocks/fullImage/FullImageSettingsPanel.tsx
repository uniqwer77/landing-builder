import { useRef } from 'react';
import {
  Copy,
  Eye,
  EyeOff,
  Image as ImageIcon,
  MoveHorizontal,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import type {
  FullImageAlign,
  FullImageBlock,
  FullImageHeight,
  FullImageTextId,
  Spacing,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildFullImagePresetPatch,
  findFullImagePreset,
  FULL_IMAGE_PRESETS,
} from './presets';
import styles from './FullImageSettings.module.css';

interface Props {
  block: FullImageBlock;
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

export function FullImageSettingsPanel({ block }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findFullImagePreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: FullImageTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      updateBlock(block.id, { image: dataUrl });
    } catch {
      // ignore invalid file
    }
  };

  return (
    <aside className={styles.panel} aria-label="Настройки блока Фото на всю ширину">
      <header className={styles.header}>
        <span className={styles.icon}>
          <ImageIcon size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Фото на всю ширину</h2>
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

      <Section title={`Вариации блока · ${FULL_IMAGE_PRESETS.length}`}>
        <div className={styles.presets}>
          {FULL_IMAGE_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildFullImagePresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Фото на всю ширину">
        <Field label="Изображение">
          <div className={styles.photoRow}>
            <span className={styles.photoThumb}>
              {block.image ? (
                <>
                  <img src={block.image} alt="" />
                  <button
                    type="button"
                    className={styles.photoClearBtn}
                    title="Удалить фото"
                    aria-label="Удалить фото"
                    onClick={() => updateBlock(block.id, { image: '' })}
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
              {block.image ? 'Заменить фото' : 'Загрузить фото'}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className={styles.hiddenFile}
              onChange={handleFileChange}
            />
          </div>
        </Field>

        <Field label="Подпись плейсхолдера">
          <input
            type="text"
            className={styles.textInput}
            value={block.imagePlaceholder}
            placeholder="фото-баннер · загрузите фото"
            onChange={(e) =>
              updateBlock(
                block.id,
                { imagePlaceholder: e.target.value },
                `fullImage:placeholder:${block.id}`,
              )
            }
          />
        </Field>

        <Field label="Высота">
          <Segmented<FullImageHeight>
            value={block.height}
            options={[
              { value: 'short', label: 'Низкий' },
              { value: 'medium', label: 'Средний' },
              { value: 'tall', label: 'Высокий' },
            ]}
            onChange={(height) => updateBlock(block.id, { height })}
          />
        </Field>
      </Section>

      <Section title="Текст поверх фото">
        <Field label="Надзаголовок">{richField('eyebrow')}</Field>
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">{richField('subtitle')}</Field>
        <Field label="Кнопка">{richField('buttonText')}</Field>

        <Field label="Положение текста">
          <Segmented<FullImageAlign>
            value={block.align}
            options={[
              { value: 'left', label: 'Слева' },
              { value: 'center', label: 'По центру' },
            ]}
            onChange={(align) => updateBlock(block.id, { align })}
          />
        </Field>

        <label className={styles.switchBlock}>
          <div className={styles.switchMeta}>
            <span className={styles.switchTitle}>Затемнение под текстом</span>
            <span className={styles.switchHint}>Градиент для читаемости</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={block.scrim}
            className={cx(styles.switchBtn, block.scrim && styles.switchBtnOn)}
            onClick={() => updateBlock(block.id, { scrim: !block.scrim })}
          >
            <i />
          </button>
        </label>

        <p className={styles.uploadHint}>
          <Upload size={14} className={styles.sizeHintIcon} />
          <span>Фото растянется на всю ширину. Текст и кнопка ложатся поверх изображения.</span>
        </p>
      </Section>

      <Section title="Размер и отступы">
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
