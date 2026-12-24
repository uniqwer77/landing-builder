import { useRef } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Map as MapIcon,
  MoveHorizontal,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import {
  createNewLocationItem,
  LOCATIONS_ACCENT_COLORS,
} from '../../../../../core/locationsDefaults';
import { normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  LocationsBlock,
  LocationsContentWidth,
  LocationsItem,
  LocationsLayout,
  LocationsTextId,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildLocationsPresetPatch,
  findLocationsPreset,
  LOCATIONS_PRESETS,
} from './presets';
import styles from './LocationsSettings.module.css';

interface Props {
  block: LocationsBlock;
}

const LAYOUT_OPTIONS: { value: LocationsLayout; label: string }[] = [
  { value: 'right', label: 'Карта справа' },
  { value: 'left', label: 'Карта слева' },
  { value: 'top', label: 'Карта сверху' },
  { value: 'cards', label: 'Только адреса' },
  { value: 'overlay', label: 'Карта с панелью' },
];

/** Читает скриншот карты как Data URL (крупные растры сжимает, чтобы не переполнять localStorage). */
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

interface LocationItemEditorProps {
  blockId: string;
  item: LocationsItem;
  index: number;
  total: number;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function LocationItemEditor({
  blockId,
  item,
  index,
  total,
  onMove,
  onRemove,
}: LocationItemEditorProps) {
  const updateLocationsItem = useBuilderStore((s) => s.updateLocationsItem);

  return (
    <div className={styles.itemCard}>
      <div className={styles.itemCardHead}>
        <span className={styles.itemIndex}>#{index + 1}</span>
        <div className={styles.itemActions}>
          <button
            type="button"
            className={styles.tinyBtn}
            title="Переместить выше"
            aria-label="Переместить адрес выше"
            disabled={index === 0}
            onClick={() => onMove(-1)}
          >
            <ArrowUp size={14} />
          </button>
          <button
            type="button"
            className={styles.tinyBtn}
            title="Переместить ниже"
            aria-label="Переместить адрес ниже"
            disabled={index === total - 1}
            onClick={() => onMove(1)}
          >
            <ArrowDown size={14} />
          </button>
          <button
            type="button"
            className={cx(styles.tinyBtn, styles.tinyDangerBtn)}
            title="Удалить центр"
            aria-label="Удалить центр"
            disabled={total <= 1}
            onClick={onRemove}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Название</span>
        <RichField
          key={`${blockId}:${item.id}:name`}
          value={item.name}
          onChange={(html) =>
            updateLocationsItem(
              blockId,
              item.id,
              { name: html },
              `locations:item:name:${blockId}:${item.id}`,
            )
          }
        />
      </div>

      <div className={styles.itemField}>
        <span className={styles.itemLabel}>Адрес</span>
        <RichField
          key={`${blockId}:${item.id}:address`}
          value={item.address}
          onChange={(html) =>
            updateLocationsItem(
              blockId,
              item.id,
              { address: html },
              `locations:item:address:${blockId}:${item.id}`,
            )
          }
        />
      </div>

      <div className={styles.itemRow2}>
        <div className={styles.itemField}>
          <span className={styles.itemLabel}>Телефон</span>
          <RichField
            key={`${blockId}:${item.id}:phone`}
            value={item.phone}
            onChange={(html) =>
              updateLocationsItem(
                blockId,
                item.id,
                { phone: html },
                `locations:item:phone:${blockId}:${item.id}`,
              )
            }
          />
        </div>
        <div className={styles.itemField}>
          <span className={styles.itemLabel}>Часы</span>
          <RichField
            key={`${blockId}:${item.id}:hours`}
            value={item.hours}
            onChange={(html) =>
              updateLocationsItem(
                blockId,
                item.id,
                { hours: html },
                `locations:item:hours:${blockId}:${item.id}`,
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

export function LocationsSettingsPanel({ block }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findLocationsPreset(block);
  const localAccent = block.accentColor ? normalizeHexColor(block.accentColor) : '';
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: LocationsTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const handleMapFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      updateBlock(block.id, { mapImage: dataUrl });
    } catch {
      // ignore invalid file
    }
  };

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
      items: [...block.items, createNewLocationItem(block.items.length + 1)],
    });
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <MapIcon size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Адреса и карта</h2>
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

      <Section title={`Вариации блока · ${LOCATIONS_PRESETS.length}`}>
        <div className={styles.presets}>
          {LOCATIONS_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildLocationsPresetPatch(p))}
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
            {LOCATIONS_ACCENT_COLORS.map((swatch) => {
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

      <Section title="Секция">
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">
          <div className={styles.multilineRich}>{richField('subtitle')}</div>
        </Field>
      </Section>

      <Section title="Вид блока">
        <div className={styles.layoutPills} role="radiogroup" aria-label="Вид блока">
          {LAYOUT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={block.layout === opt.value}
              className={block.layout === opt.value ? styles.layoutActive : undefined}
              onClick={() => updateBlock(block.id, { layout: opt.value })}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Карта">
        <Field label="Ссылка-iframe (Яндекс / 2ГИС)">
          <input
            type="url"
            className={styles.urlInput}
            value={block.mapUrl}
            placeholder="https://yandex.ru/map-widget/v1/..."
            onChange={(e) =>
              updateBlock(
                block.id,
                { mapUrl: e.target.value },
                `locations:mapUrl:${block.id}`,
              )
            }
          />
        </Field>

        <Field label="Или скриншот карты">
          <div className={styles.photoRow}>
            <span className={styles.photoThumb}>
              {block.mapImage ? (
                <>
                  <img src={block.mapImage} alt="" />
                  <button
                    type="button"
                    className={styles.photoClearBtn}
                    title="Удалить скриншот"
                    aria-label="Удалить скриншот"
                    onClick={() => updateBlock(block.id, { mapImage: '' })}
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
              {block.mapImage ? 'Заменить фото' : 'Загрузить фото'}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className={styles.hiddenFile}
              onChange={handleMapFileChange}
            />
          </div>
        </Field>

        <p className={styles.sizeHint}>
          <MapIcon size={14} className={styles.sizeHintIcon} />
          <span>
            В предпросмотре карта по ссылке встраивается живой. Без ссылки — заглушка с пином.
          </span>
        </p>
      </Section>

      <Section title={`Адреса · ${block.items.length}`}>
        <div className={styles.itemStack}>
          {block.items.map((item, index) => (
            <LocationItemEditor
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
          <Plus size={15} /> Добавить центр
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<LocationsContentWidth>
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
