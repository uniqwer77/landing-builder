import { useRef } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  Copy,
  Eye,
  EyeOff,
  Image as ImageIcon,
  MoveHorizontal,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import {
  CERTIFICATE_ACCENT_COLORS,
  createNewCertificatePoint,
} from '../../../../../core/certificateDefaults';
import { normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  CertificateBlock,
  CertificateContentWidth,
  CertificateTextId,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildCertificatePresetPatch,
  CERTIFICATE_PRESETS,
  findCertificatePreset,
} from './presets';
import styles from './CertificateSettings.module.css';

interface Props {
  block: CertificateBlock;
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

export function CertificateSettingsPanel({ block }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateCertificatePoint = useBuilderStore((s) => s.updateCertificatePoint);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findCertificatePreset(block);
  const localAccent = block.accentColor ? normalizeHexColor(block.accentColor) : '';
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: CertificateTextId) => (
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

  const movePoint = (index: number, dir: -1 | 1) => {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= block.points.length) return;
    const next = [...block.points];
    [next[index], next[nextIdx]] = [next[nextIdx], next[index]];
    updateBlock(block.id, { points: next });
  };

  const removePoint = (pointId: string) => {
    updateBlock(block.id, {
      points: block.points.filter((p) => p.id !== pointId),
    });
  };

  const addPoint = () => {
    const created = createNewCertificatePoint(block.points.length + 1);
    updateBlock(block.id, {
      points: [...block.points, created],
    });
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Award size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Сертификат</h2>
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

      <Section title={`Вариации блока · ${CERTIFICATE_PRESETS.length}`}>
        <div className={styles.presets}>
          {CERTIFICATE_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildCertificatePresetPatch(p))}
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
            {CERTIFICATE_ACCENT_COLORS.map((swatch) => {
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

      <Section title="Текст">
        <Field label="Надзаголовок">{richField('eyebrow')}</Field>
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Описание">
          <div className={styles.multilineRich}>{richField('description')}</div>
        </Field>
      </Section>

      <Section title="Изображение сертификата">
        <Field label="Фото">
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
            placeholder="сертификат · образец"
            onChange={(e) =>
              updateBlock(
                block.id,
                { imagePlaceholder: e.target.value },
                `certificate:placeholder:${block.id}`,
              )
            }
          />
        </Field>
      </Section>

      <Section title={`Пункты · ${block.points.length}`}>
        <div className={styles.itemStack}>
          {block.points.map((point, index) => (
            <div key={point.id} className={styles.pointCard}>
              <div className={styles.pointHead}>
                <span className={styles.pointIndex}>Пункт {index + 1}</span>
                <div className={styles.pointActions}>
                  <button
                    type="button"
                    className={styles.tinyBtn}
                    title="Переместить выше"
                    disabled={index === 0}
                    onClick={() => movePoint(index, -1)}
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    type="button"
                    className={styles.tinyBtn}
                    title="Переместить ниже"
                    disabled={index === block.points.length - 1}
                    onClick={() => movePoint(index, 1)}
                  >
                    <ArrowDown size={14} />
                  </button>
                  <button
                    type="button"
                    className={cx(styles.tinyBtn, styles.tinyDangerBtn)}
                    title="Удалить пункт"
                    onClick={() => removePoint(point.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <div className={styles.pointRich}>
                <RichField
                  key={`${block.id}:${point.id}`}
                  value={point.text}
                  onChange={(html) =>
                    updateCertificatePoint(
                      block.id,
                      point.id,
                      html,
                      `certificate:point:${block.id}:${point.id}`,
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>

        <button type="button" className={styles.addBtn} onClick={addPoint}>
          <Plus size={15} /> Добавить пункт
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<CertificateContentWidth>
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
