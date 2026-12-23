import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Building2,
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
import { createNewLogosItem } from '../../../../../core/logosDefaults';
import type {
  LogosBlock,
  LogosItem,
  LogosLayout,
  LogosTextId,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildLogosPresetPatch,
  findLogosPreset,
  LOGOS_PRESETS,
} from './presets';
import styles from './LogosSettings.module.css';

interface Props {
  block: LogosBlock;
}

/** Читает PNG/SVG/JPG логотип как Data URL (крупные растры сжимает, чтобы не переполнять localStorage). */
function readLogoAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Не удалось прочитать файл'));
    reader.onload = () => {
      const rawUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawUrl) {
        reject(new Error('Пустой файл изображения'));
        return;
      }
      if (file.type === 'image/svg+xml' || file.size < 180 * 1024) {
        resolve(rawUrl);
        return;
      }

      const img = new window.Image();
      img.onload = () => {
        const maxWidth = 480;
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
          resolve(canvas.toDataURL(mime, 0.88));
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

interface LogoItemEditorProps {
  blockId: string;
  item: LogosItem;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function LogoItemEditor({
  blockId,
  item,
  index,
  total,
  expanded,
  onToggle,
  onMove,
  onRemove,
}: LogoItemEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const updateLogosItem = useBuilderStore((s) => s.updateLogosItem);
  const titlePreview = item.name.trim() || `Партнёр ${index + 1}`;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await readLogoAsDataUrl(file);
      updateLogosItem(blockId, item.id, { image: dataUrl });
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
            title="Удалить логотип"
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
            <span className={styles.itemLabel}>Название (если нет картинки)</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.name}
              placeholder={`Партнёр ${index + 1}`}
              onChange={(e) =>
                updateLogosItem(
                  blockId,
                  item.id,
                  { name: e.target.value },
                  `logos:item:name:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Логотип</span>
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
                      onClick={() => updateLogosItem(blockId, item.id, { image: '' })}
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
                accept="image/png,image/svg+xml,image/webp,image/jpeg,image/*"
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

export function LogosSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [expandedId, setExpandedId] = useState<string | null>(block.items[0]?.id ?? null);

  const activePreset = findLogosPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: LogosTextId) => (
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
    const created = createNewLogosItem(block.items.length + 1);
    updateBlock(block.id, { items: [...block.items, created] });
    setExpandedId(created.id);
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Building2 size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Логотипы партнёров</h2>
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

      <Section title={`Вариации блока · ${LOGOS_PRESETS.length}`}>
        <div className={styles.presets}>
          {LOGOS_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildLogosPresetPatch(p))}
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
        <Field label="Подпись сверху">{richField('label')}</Field>

        <Field label="Вид">
          <Segmented<LogosLayout>
            value={block.layout}
            options={[
              { value: 'marquee', label: 'Бегущая строка' },
              { value: 'grid', label: 'Сетка' },
            ]}
            onChange={(layout) => updateBlock(block.id, { layout })}
          />
        </Field>

        <label className={styles.toggleRow}>
          <span className={styles.toggleText}>
            <span className={styles.toggleTitle}>Чёрно-белые логотипы</span>
            <span className={styles.toggleHint}>Цвет появляется при наведении</span>
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={block.grayscale}
            className={cx(styles.switch, block.grayscale && styles.switchOn)}
            onClick={() => updateBlock(block.id, { grayscale: !block.grayscale })}
          >
            <i />
          </button>
        </label>
      </section>

      <Section title={`Логотипы · ${block.items.length}`}>
        <div className={styles.itemStack}>
          {block.items.map((item, idx) => (
            <LogoItemEditor
              key={item.id}
              blockId={block.id}
              item={item}
              index={idx}
              total={block.items.length}
              expanded={expandedId === item.id}
              onToggle={() =>
                setExpandedId((cur) => (cur === item.id ? null : item.id))
              }
              onMove={(dir) => moveItem(idx, dir)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </div>

        <button type="button" className={styles.addBtn} onClick={addItem}>
          <Plus size={15} /> Добавить логотип
        </button>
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
            <RotateCcw size={14} /> Сбросить положение и размер элементов
          </button>
        )}
      </Section>
    </aside>
  );
}
