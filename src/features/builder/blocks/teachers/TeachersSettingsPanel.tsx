import { useRef } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  Image as ImageIcon,
  MoveHorizontal,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import { createNewTeacherItem } from '../../../../../core/teachersDefaults';
import type {
  Spacing,
  TeachersBlock,
  TeachersContentWidth,
  TeachersItem,
  TeachersLayout,
  TeachersTextId,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildTeachersPresetPatch,
  findTeachersPreset,
  TEACHERS_PRESETS,
} from './presets';
import styles from './TeachersSettings.module.css';

interface Props {
  block: TeachersBlock;
}

const LAYOUT_OPTIONS: { value: TeachersLayout; label: string }[] = [
  { value: 'cards', label: 'Карточки' },
  { value: 'round', label: 'Круглые фото' },
  { value: 'list', label: 'Список' },
];

/** Читает фото преподавателя как Data URL (крупные растры сжимает, чтобы не переполнять localStorage). */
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
        const maxWidth = 1000;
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

interface TeacherCardEditorProps {
  blockId: string;
  item: TeachersItem;
  index: number;
  total: number;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function TeacherCardEditor({
  blockId,
  item,
  index,
  total,
  onMove,
  onRemove,
}: TeacherCardEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const updateTeachersItem = useBuilderStore((s) => s.updateTeachersItem);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      updateTeachersItem(blockId, item.id, { image: dataUrl });
    } catch {
      // ignore invalid file
    }
  };

  return (
    <div className={styles.itemCard}>
      <div className={styles.itemCardHead}>
        <span className={styles.itemIndex}>#{index + 1}</span>
        <div className={styles.itemActions}>
          <button
            type="button"
            className={styles.tinyBtn}
            title="Выше"
            aria-label="Переместить выше"
            disabled={index === 0}
            onClick={() => onMove(-1)}
          >
            <ArrowUp size={14} />
          </button>
          <button
            type="button"
            className={styles.tinyBtn}
            title="Ниже"
            aria-label="Переместить ниже"
            disabled={index === total - 1}
            onClick={() => onMove(1)}
          >
            <ArrowDown size={14} />
          </button>
          <button
            type="button"
            className={cx(styles.tinyBtn, styles.tinyDangerBtn)}
            title="Удалить преподавателя"
            aria-label="Удалить преподавателя"
            disabled={total <= 1}
            onClick={onRemove}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Фото</span>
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
                  onClick={() => updateTeachersItem(blockId, item.id, { image: '' })}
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
        <span className={styles.itemLabel}>Имя</span>
        <RichField
          key={`${blockId}:${item.id}:name`}
          value={item.name}
          onChange={(html) =>
            updateTeachersItem(
              blockId,
              item.id,
              { name: html },
              `teachers:item:name:${blockId}:${item.id}`,
            )
          }
        />
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Должность</span>
        <RichField
          key={`${blockId}:${item.id}:role`}
          value={item.role}
          onChange={(html) =>
            updateTeachersItem(
              blockId,
              item.id,
              { role: html },
              `teachers:item:role:${blockId}:${item.id}`,
            )
          }
        />
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Описание</span>
        <div className={styles.itemMultiline}>
          <RichField
            key={`${blockId}:${item.id}:bio`}
            value={item.bio}
            onChange={(html) =>
              updateTeachersItem(
                blockId,
                item.id,
                { bio: html },
                `teachers:item:bio:${blockId}:${item.id}`,
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

export function TeachersSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findTeachersPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: TeachersTextId) => (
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
    if (block.items.length <= 1) return;
    updateBlock(block.id, {
      items: block.items.filter((it) => it.id !== itemId),
    });
  };

  const addItem = () => {
    updateBlock(block.id, {
      items: [...block.items, createNewTeacherItem(block.items.length + 1)],
    });
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Users size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Преподаватели</h2>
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

      <Section title={`Вариации блока · ${TEACHERS_PRESETS.length}`}>
        <div className={styles.presets}>
          {TEACHERS_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildTeachersPresetPatch(p))}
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
          <div className={styles.compactSegmented}>
            <Segmented<TeachersLayout>
              value={block.layout}
              options={LAYOUT_OPTIONS}
              onChange={(layout) => updateBlock(block.id, { layout })}
            />
          </div>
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
            <TeacherCardEditor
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
          <Plus size={15} /> Добавить преподавателя
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<TeachersContentWidth>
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
