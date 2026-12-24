import { useRef } from 'react';
import {
  Award,
  Briefcase,
  Copy,
  Eye,
  EyeOff,
  MoveHorizontal,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import {
  createNewMeritsItem,
  createNewMeritsLogo,
  MERITS_ACCENT_COLORS,
  MERITS_ICONS,
} from '../../../../../core/meritsDefaults';
import { MERITS_ICON_COMPONENTS } from '../../../../../core/MeritsSection';
import { normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  MeritsBlock,
  MeritsCardStyle,
  MeritsContentWidth,
  MeritsIconStyle,
  MeritsLogo,
  MeritsTextId,
  MeritsTitlePosition,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented, Switch } from '../../ui/controls';
import {
  buildMeritsPresetPatch,
  findMeritsPreset,
  MERITS_PRESETS,
} from './presets';
import styles from './MeritsSettings.module.css';

interface Props {
  block: MeritsBlock;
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

interface LogoRowProps {
  blockId: string;
  logo: MeritsLogo;
  onRemove: () => void;
}

function LogoRow({ blockId, logo, onRemove }: LogoRowProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const updateMeritsLogo = useBuilderStore((s) => s.updateMeritsLogo);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await readLogoAsDataUrl(file);
      updateMeritsLogo(blockId, logo.id, { image: dataUrl });
    } catch {
      // ignore invalid file
    }
  };

  return (
    <div className={styles.logoRow}>
      <span className={styles.logoThumb} title={logo.image ? 'Загруженный логотип' : 'Текстовое название'}>
        {logo.image ? <img src={logo.image} alt="" /> : <Briefcase size={15} />}
      </span>

      <input
        type="text"
        className={styles.logoInput}
        value={logo.name}
        placeholder="Название компании"
        onChange={(e) =>
          updateMeritsLogo(
            blockId,
            logo.id,
            { name: e.target.value },
            `merits:logo:name:${blockId}:${logo.id}`,
          )
        }
      />

      {logo.image && (
        <button
          type="button"
          className={styles.logoIconBtn}
          title="Удалить картинку логотипа"
          aria-label="Удалить картинку логотипа"
          onClick={() => updateMeritsLogo(blockId, logo.id, { image: '' })}
        >
          <X size={14} />
        </button>
      )}

      <button
        type="button"
        className={styles.logoUploadBtn}
        title={logo.image ? 'Заменить PNG/SVG' : 'Загрузить PNG/SVG'}
        aria-label={logo.image ? 'Заменить PNG/SVG' : 'Загрузить PNG/SVG'}
        onClick={() => fileInputRef.current?.click()}
      >
        <Upload size={15} />
      </button>

      <button
        type="button"
        className={cx(styles.logoIconBtn, styles.tinyDangerBtn)}
        title="Удалить логотип"
        aria-label="Удалить логотип"
        onClick={onRemove}
      >
        <Trash2 size={15} />
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/svg+xml,image/webp,image/jpeg,image/*"
        className={styles.hiddenFile}
        onChange={handleFileChange}
      />
    </div>
  );
}

export function MeritsSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateMeritsItem = useBuilderStore((s) => s.updateMeritsItem);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findMeritsPreset(block);
  const localAccent = block.accentColor ? normalizeHexColor(block.accentColor) : '';
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: MeritsTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const removeItem = (itemId: string) => {
    if (block.items.length <= 1) return;
    updateBlock(block.id, {
      items: block.items.filter((it) => it.id !== itemId),
    });
  };

  const addItem = () => {
    updateBlock(block.id, {
      items: [...block.items, createNewMeritsItem()],
    });
  };

  const removeLogo = (logoId: string) => {
    updateBlock(block.id, {
      logos: block.logos.filter((l) => l.id !== logoId),
    });
  };

  const addLogo = () => {
    updateBlock(block.id, {
      logos: [...block.logos, createNewMeritsLogo()],
    });
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Award size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Заслуги · «Кстати»</h2>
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

      <Section title={`Вариации блока · ${MERITS_PRESETS.length}`}>
        <div className={styles.presets}>
          {MERITS_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildMeritsPresetPatch(p))}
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
            {MERITS_ACCENT_COLORS.map((swatch) => {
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
        <Field
          label={
            block.titlePosition === 'left' ? 'Заголовок (крупный слева)' : 'Заголовок'
          }
        >
          {richField('title')}
        </Field>
        <Field label="Подзаголовок">
          <div className={styles.multilineRich}>{richField('subtitle')}</div>
        </Field>
      </Section>

      <Section title="Вид блока">
        <Field label="Стиль карточек">
          <Segmented<MeritsCardStyle>
            value={block.cardStyle}
            options={[
              { value: 'cards', label: 'Плашки' },
              { value: 'list', label: 'Список' },
              { value: 'tiles', label: 'Плитки' },
            ]}
            onChange={(cardStyle) => updateBlock(block.id, { cardStyle })}
          />
        </Field>
        <Field label="Иконки">
          <Segmented<MeritsIconStyle>
            value={block.iconStyle}
            options={[
              { value: 'tint', label: 'Подложка' },
              { value: 'solid', label: 'Заливка' },
              { value: 'plain', label: 'Без фона' },
            ]}
            onChange={(iconStyle) => updateBlock(block.id, { iconStyle })}
          />
        </Field>
        <Field label="Заголовок">
          <Segmented<MeritsTitlePosition>
            value={block.titlePosition}
            options={[
              { value: 'left', label: 'Слева' },
              { value: 'top', label: 'Сверху' },
            ]}
            onChange={(titlePosition) => updateBlock(block.id, { titlePosition })}
          />
        </Field>
      </Section>

      <Section title={`Регалии · ${block.items.length}`}>
        <div className={styles.itemStack}>
          {block.items.map((item, index) => (
            <div key={item.id} className={styles.itemCard}>
              <div className={styles.itemCardHead}>
                <span className={styles.itemIndex}>#{index + 1}</span>
                <button
                  type="button"
                  className={cx(styles.tinyBtn, styles.tinyDangerBtn)}
                  title="Удалить регалию"
                  disabled={block.items.length <= 1}
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div className={styles.itemField}>
                <span className={styles.itemLabel}>Иконка</span>
                <div className={styles.iconPicker} role="radiogroup" aria-label="Иконка регалии">
                  {MERITS_ICONS.map((ic) => {
                    const Icon = MERITS_ICON_COMPONENTS[ic.id];
                    const isActive = item.icon === ic.id;
                    return (
                      <button
                        key={ic.id}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        aria-label={ic.label}
                        title={ic.label}
                        className={styles.iconBtn}
                        data-active={isActive ? 'true' : undefined}
                        onClick={() => updateMeritsItem(block.id, item.id, { icon: ic.id })}
                      >
                        <Icon size={16} />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={styles.itemField}>
                <span className={styles.itemLabel}>Заголовок (необяз.)</span>
                <RichField
                  key={`${block.id}:${item.id}:heading`}
                  value={item.heading}
                  onChange={(html) =>
                    updateMeritsItem(
                      block.id,
                      item.id,
                      { heading: html },
                      `merits:item:heading:${block.id}:${item.id}`,
                    )
                  }
                />
              </div>

              <div className={styles.itemField}>
                <span className={styles.itemLabel}>Текст</span>
                <div className={styles.itemMultiline}>
                  <RichField
                    key={`${block.id}:${item.id}:text`}
                    value={item.text}
                    onChange={(html) =>
                      updateMeritsItem(
                        block.id,
                        item.id,
                        { text: html },
                        `merits:item:text:${block.id}:${item.id}`,
                      )
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <button type="button" className={styles.addBtn} onClick={addItem}>
          <Plus size={15} /> Добавить регалию
        </button>
      </Section>

      <Section title="Логотипы компаний">
        <Switch
          checked={block.showLogos}
          label="Показывать логотипы"
          onChange={(showLogos) => updateBlock(block.id, { showLogos })}
        />

        {block.showLogos && (
          <div className={styles.logosSection}>
            <Field label="Подпись слева">{richField('logosLabel')}</Field>

            <div className={styles.logoList}>
              {block.logos.map((logo) => (
                <LogoRow
                  key={logo.id}
                  blockId={block.id}
                  logo={logo}
                  onRemove={() => removeLogo(logo.id)}
                />
              ))}
            </div>

            <button type="button" className={styles.addBtn} onClick={addLogo}>
              <Plus size={15} /> Добавить логотип
            </button>

            <p className={styles.sizeHint}>
              <Award size={14} className={styles.sizeHintIcon} />
              <span>
                Без логотипа показывается название серым. Загрузите PNG/SVG, чтобы заменить.
              </span>
            </p>
          </div>
        )}
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<MeritsContentWidth>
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
