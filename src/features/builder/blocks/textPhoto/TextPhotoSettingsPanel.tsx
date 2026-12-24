import { useRef, useState } from 'react';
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
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import { isValidHexColor, normalizeHexColor } from '../../../../../core/siteStyle';
import {
  createNewTextPhotoFact,
  TEXT_PHOTO_ACCENT_COLORS,
} from '../../../../../core/textPhotoDefaults';
import type {
  Spacing,
  TextPhotoBlock,
  TextPhotoContentWidth,
  TextPhotoFact,
  TextPhotoTextId,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildTextPhotoPresetPatch,
  findTextPhotoPreset,
  TEXT_PHOTO_PRESETS,
} from './presets';
import styles from './TextPhotoSettings.module.css';

interface Props {
  block: TextPhotoBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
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

interface FactEditorProps {
  blockId: string;
  fact: TextPhotoFact;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function FactEditor({
  blockId,
  fact,
  index,
  total,
  expanded,
  onToggle,
  onMove,
  onRemove,
}: FactEditorProps) {
  const updateTextPhotoFact = useBuilderStore((s) => s.updateTextPhotoFact);
  const titlePreview = stripHtmlText(fact.value) || `Факт ${index + 1}`;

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
            title="Удалить факт"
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
            <span className={styles.itemLabel}>Значение</span>
            <RichField
              key={`${blockId}:${fact.id}:value`}
              value={fact.value}
              onChange={(html) =>
                updateTextPhotoFact(
                  blockId,
                  fact.id,
                  { value: html },
                  `textPhoto:fact:value:${blockId}:${fact.id}`,
                )
              }
            />
          </div>
          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Подпись</span>
            <RichField
              key={`${blockId}:${fact.id}:label`}
              value={fact.label}
              onChange={(html) =>
                updateTextPhotoFact(
                  blockId,
                  fact.id,
                  { label: html },
                  `textPhoto:fact:label:${blockId}:${fact.id}`,
                )
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function TextPhotoSettingsPanel({ block }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [expandedId, setExpandedId] = useState<string | null>(block.facts[0]?.id ?? null);

  const activePreset = findTextPhotoPreset(block);
  const localAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: TextPhotoTextId) => (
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

  const moveFact = (index: number, dir: -1 | 1) => {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= block.facts.length) return;
    const next = [...block.facts];
    [next[index], next[nextIdx]] = [next[nextIdx], next[index]];
    updateBlock(block.id, { facts: next });
  };

  const removeFact = (factId: string) => {
    updateBlock(block.id, {
      facts: block.facts.filter((f) => f.id !== factId),
    });
    if (expandedId === factId) {
      setExpandedId(null);
    }
  };

  const addFact = () => {
    const created = createNewTextPhotoFact(block.facts.length + 1);
    updateBlock(block.id, {
      facts: [...block.facts, created],
    });
    setExpandedId(created.id);
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <ImageIcon size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Текст + фото</h2>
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

      <Section title={`Вариации блока · ${TEXT_PHOTO_PRESETS.length}`}>
        <div className={styles.presets}>
          {TEXT_PHOTO_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildTextPhotoPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Оформление">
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
            {TEXT_PHOTO_ACCENT_COLORS.map((swatch) => {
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
      </Section>

      <Section title="Текст">
        <Field label="Надзаголовок">{richField('eyebrow')}</Field>
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Описание">
          <div className={styles.multilineRich}>{richField('description')}</div>
        </Field>
        <Field label="Кнопка (пусто — скрыть)">{richField('buttonText')}</Field>
      </Section>

      <Section title="Фото">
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
            placeholder="фото школы"
            onChange={(e) =>
              updateBlock(
                block.id,
                { imagePlaceholder: e.target.value },
                `textPhoto:placeholder:${block.id}`,
              )
            }
          />
        </Field>
      </Section>

      <Section title={`Факты в цифрах · ${block.facts.length}`}>
        <div className={styles.itemStack}>
          {block.facts.map((fact, index) => (
            <FactEditor
              key={fact.id}
              blockId={block.id}
              fact={fact}
              index={index}
              total={block.facts.length}
              expanded={expandedId === fact.id}
              onToggle={() => setExpandedId(expandedId === fact.id ? null : fact.id)}
              onMove={(dir) => moveFact(index, dir)}
              onRemove={() => removeFact(fact.id)}
            />
          ))}
        </div>

        <button type="button" className={styles.addBtn} onClick={addFact}>
          <Plus size={15} /> Добавить факт
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<TextPhotoContentWidth>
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
