import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  Folder,
  Image as ImageIcon,
  MoveHorizontal,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import { normalizeHexColor } from '../../../../../core/siteStyle';
import {
  createNewTabsItem,
  TABS_ACCENT_COLORS,
} from '../../../../../core/tabsDefaults';
import type {
  Spacing,
  TabsBlock,
  TabsContentWidth,
  TabsItem,
  TabsTextId,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented, Switch } from '../../ui/controls';
import {
  buildTabsPresetPatch,
  findTabsPreset,
  TABS_PRESETS,
} from './presets';
import styles from './TabsSettings.module.css';

interface Props {
  block: TabsBlock;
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

interface TabItemEditorProps {
  blockId: string;
  item: TabsItem;
  index: number;
  total: number;
  showImage: boolean;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function TabItemEditor({
  blockId,
  item,
  index,
  total,
  showImage,
  expanded,
  onToggle,
  onMove,
  onRemove,
}: TabItemEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const updateTabsItem = useBuilderStore((s) => s.updateTabsItem);
  const labelPreview = item.label.trim() || `Вкладка ${index + 1}`;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      updateTabsItem(blockId, item.id, { image: dataUrl });
    } catch {
      // ignore invalid file
    }
  };

  return (
    <div className={styles.itemCard} data-expanded={expanded ? 'true' : undefined}>
      <div className={styles.itemCardHead}>
        <button type="button" className={styles.itemToggle} onClick={onToggle}>
          <span className={styles.itemIndex}>{index + 1}</span>
          <span className={styles.itemTitlePreview}>{labelPreview}</span>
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
            title="Удалить вкладку"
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
            <span className={styles.itemLabel}>Название вкладки</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.label}
              placeholder={`Вкладка ${index + 1}`}
              onChange={(e) =>
                updateTabsItem(
                  blockId,
                  item.id,
                  { label: e.target.value },
                  `tabs:item:label:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Заголовок</span>
            <RichField
              key={`${blockId}:${item.id}:title`}
              value={item.title}
              onChange={(html) =>
                updateTabsItem(
                  blockId,
                  item.id,
                  { title: html },
                  `tabs:item:title:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Текст</span>
            <div className={styles.multilineRich}>
              <RichField
                key={`${blockId}:${item.id}:text`}
                value={item.text}
                onChange={(html) =>
                  updateTabsItem(
                    blockId,
                    item.id,
                    { text: html },
                    `tabs:item:text:${blockId}:${item.id}`,
                  )
                }
              />
            </div>
          </div>

          {showImage && (
            <div className={styles.itemField}>
              <span className={styles.itemLabel}>Картинка</span>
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
                        onClick={() => updateTabsItem(blockId, item.id, { image: '' })}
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
          )}
        </div>
      )}
    </div>
  );
}

export function TabsSettingsPanel({ block }: Props) {
  const siteStyle = useBuilderStore((s) => s.siteStyle);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [expandedId, setExpandedId] = useState<string | null>(block.items[0]?.id ?? null);

  const activePreset = findTabsPreset(block);
  const effectiveAccent = normalizeHexColor(block.accentColor || siteStyle.accentColor);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: TabsTextId) => (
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
      items: block.items.filter((item) => item.id !== itemId),
    });
    if (expandedId === itemId) {
      setExpandedId(null);
    }
  };

  const addItem = () => {
    const created = createNewTabsItem(block.items.length + 1);
    updateBlock(block.id, {
      items: [...block.items, created],
    });
    setExpandedId(created.id);
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Folder size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Табы</h2>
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

      <Section title={`Вариации блока · ${TABS_PRESETS.length}`}>
        <div className={styles.presets}>
          {TABS_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildTabsPresetPatch(p))}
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
      </section>

      <Section title="Заголовок секции">
        <Field label="Заголовок">{richField('title')}</Field>
      </Section>

      <section className={styles.optionsSection}>
        <Switch
          label="Картинка в табе"
          checked={block.showImage}
          onChange={(showImage) => updateBlock(block.id, { showImage })}
        />
        <div className={styles.accentFieldWrap}>
          <Field label="Акцентный цвет">
            <div className={styles.swatches} role="radiogroup" aria-label="Акцентный цвет">
              {TABS_ACCENT_COLORS.map((swatch) => {
                const isActive = effectiveAccent === swatch.hex;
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
                    onClick={() => updateBlock(block.id, { accentColor: swatch.hex })}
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
        </div>
      </section>

      <Section title={`Вкладки · ${block.items.length}`}>
        <div className={styles.itemStack}>
          {block.items.map((item, index) => (
            <TabItemEditor
              key={item.id}
              blockId={block.id}
              item={item}
              index={index}
              total={block.items.length}
              showImage={block.showImage}
              expanded={expandedId === item.id}
              onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
              onMove={(dir) => moveItem(index, dir)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </div>

        <button type="button" className={styles.addBtn} onClick={addItem}>
          <Plus size={15} /> Добавить вкладку
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<TabsContentWidth>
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
