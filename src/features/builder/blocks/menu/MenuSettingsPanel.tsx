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
  Menu as MenuIcon,
  MoveHorizontal,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import { createNewMenuItem } from '../../../../../core/menuDefaults';
import type {
  MenuAlign,
  MenuBlock,
  MenuNavItem,
  MenuTheme,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented, Switch } from '../../ui/controls';
import {
  buildMenuPresetPatch,
  findMenuPreset,
  MENU_PRESETS,
} from './presets';
import styles from './MenuSettings.module.css';

interface Props {
  block: MenuBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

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
        const maxWidth = 600;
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

interface MenuItemEditorProps {
  blockId: string;
  item: MenuNavItem;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function MenuItemEditor({
  blockId,
  item,
  index,
  total,
  expanded,
  onToggle,
  onMove,
  onRemove,
}: MenuItemEditorProps) {
  const updateMenuItem = useBuilderStore((s) => s.updateMenuItem);
  const plainLabel = stripHtmlText(item.label) || `Пункт ${index + 1}`;

  return (
    <div className={styles.itemCard}>
      <div className={styles.itemCardHead} onClick={onToggle}>
        <span className={styles.itemIndex}>{index + 1}</span>
        <span className={styles.itemTitle}>{plainLabel}</span>
        <div
          className={styles.itemHeadActions}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className={styles.tinyBtn}
            title="Переместить выше"
            aria-label="Переместить выше"
            disabled={index === 0}
            onClick={() => onMove(-1)}
          >
            <ArrowUp size={13} />
          </button>
          <button
            type="button"
            className={styles.tinyBtn}
            title="Переместить ниже"
            aria-label="Переместить ниже"
            disabled={index === total - 1}
            onClick={() => onMove(1)}
          >
            <ArrowDown size={13} />
          </button>
          <button
            type="button"
            className={cx(styles.tinyBtn, styles.tinyDangerBtn)}
            title="Удалить пункт"
            aria-label="Удалить пункт"
            onClick={onRemove}
          >
            <Trash2 size={13} />
          </button>
          <button
            type="button"
            className={styles.tinyBtn}
            title={expanded ? 'Свернуть' : 'Развернуть'}
            aria-label={expanded ? 'Свернуть' : 'Развернуть'}
            onClick={onToggle}
          >
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className={styles.itemBody}>
          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Название</span>
            <input
              type="text"
              className={styles.textInput}
              value={stripHtmlText(item.label)}
              placeholder="Курсы"
              onChange={(e) =>
                updateMenuItem(
                  blockId,
                  item.id,
                  { label: e.target.value },
                  `menu:item:label:${blockId}:${item.id}`,
                )
              }
            />
          </div>
          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Ссылка / якорь</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.href}
              placeholder="#section"
              onChange={(e) =>
                updateMenuItem(
                  blockId,
                  item.id,
                  { href: e.target.value },
                  `menu:item:href:${blockId}:${item.id}`,
                )
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function MenuSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(block.items[0]?.id ?? null);

  const activePreset = findMenuPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const handleLogoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      updateBlock(block.id, { logoImage: dataUrl });
    } catch {
      // ignore invalid file
    }
  };

  const moveItem = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= block.items.length) return;
    const next = [...block.items];
    [next[index], next[target]] = [next[target], next[index]];
    updateBlock(block.id, { items: next });
  };

  const removeItem = (itemId: string) => {
    updateBlock(block.id, {
      items: block.items.filter((it) => it.id !== itemId),
    });
    if (expandedId === itemId) {
      setExpandedId(null);
    }
  };

  const addItem = () => {
    const created = createNewMenuItem(block.items.length + 1);
    updateBlock(block.id, {
      items: [...block.items, created],
    });
    setExpandedId(created.id);
  };

  const themeForBgControl = (
    block.theme === 'auto' || block.theme === 'light' || block.theme === 'dark'
      ? block.theme
      : ('' as Theme)
  );

  const themeForViewControl = (
    block.theme === 'light' || block.theme === 'dark' || block.theme === 'accent'
      ? block.theme
      : ('' as Exclude<MenuTheme, 'auto'>)
  );

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <MenuIcon size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Меню / шапка</h2>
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

      <Section title={`Вариации блока · ${MENU_PRESETS.length}`}>
        <div className={styles.presets}>
          {MENU_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildMenuPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <section className={styles.plainSection}>
        <Field label="Фон">
          <Segmented<Theme>
            value={themeForBgControl}
            options={[
              { value: 'auto', label: 'Стиль сайта' },
              { value: 'light', label: 'Светлый' },
              { value: 'dark', label: 'Тёмный' },
            ]}
            onChange={(theme) => updateBlock(block.id, { theme })}
          />
        </Field>
      </section>

      <Section title="Логотип">
        <Field label="Название">
          <input
            type="text"
            className={styles.textInput}
            value={stripHtmlText(block.content.logoText)}
            placeholder="Поток"
            onChange={(e) => updateContent(block.id, 'logoText', e.target.value)}
          />
        </Field>
        <Field label="Логотип картинкой">
          <div className={styles.photoRow}>
            <span className={styles.photoThumb}>
              {block.logoImage ? (
                <>
                  <img src={block.logoImage} alt="" />
                  <button
                    type="button"
                    className={styles.photoClearBtn}
                    title="Удалить логотип"
                    aria-label="Удалить логотип"
                    onClick={() => updateBlock(block.id, { logoImage: '' })}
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
              <Upload size={14} /> Загрузить фото
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className={styles.fileInputHidden}
              onChange={handleLogoFileChange}
            />
          </div>
        </Field>
      </Section>

      <Section title={`Пункты меню · ${block.items.length}`}>
        <div className={styles.itemStack}>
          {block.items.map((item, index) => (
            <MenuItemEditor
              key={item.id}
              blockId={block.id}
              item={item}
              index={index}
              total={block.items.length}
              expanded={expandedId === item.id}
              onToggle={() =>
                setExpandedId((prev) => (prev === item.id ? null : item.id))
              }
              onMove={(dir) => moveItem(index, dir)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </div>

        <button type="button" className={styles.addBtn} onClick={addItem}>
          <Plus size={15} /> Добавить пункт
        </button>
      </Section>

      <Section title="Справа">
        <Field label="Телефон">
          <input
            type="text"
            className={styles.textInput}
            value={stripHtmlText(block.content.phone)}
            placeholder="+7 (342) 000-00-00"
            onChange={(e) => updateContent(block.id, 'phone', e.target.value)}
          />
        </Field>
        <Field label="Кнопка (пусто — скрыть)">
          <input
            type="text"
            className={styles.textInput}
            value={stripHtmlText(block.content.buttonText)}
            placeholder="Записаться"
            onChange={(e) => updateContent(block.id, 'buttonText', e.target.value)}
          />
        </Field>
      </Section>

      <Section title="Вид">
        <Field label="Тема">
          <Segmented<Exclude<MenuTheme, 'auto'>>
            value={themeForViewControl}
            options={[
              { value: 'light', label: 'Светлая' },
              { value: 'dark', label: 'Тёмная' },
              { value: 'accent', label: 'Цветная' },
            ]}
            onChange={(theme) => updateBlock(block.id, { theme })}
          />
        </Field>
        <Field label="Пункты">
          <Segmented<MenuAlign>
            value={block.align}
            options={[
              { value: 'left', label: 'Слева' },
              { value: 'center', label: 'По центру' },
            ]}
            onChange={(align) => updateBlock(block.id, { align })}
          />
        </Field>
        <Switch
          label="Линия снизу"
          checked={block.bordered}
          onChange={(bordered) => updateBlock(block.id, { bordered })}
        />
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
