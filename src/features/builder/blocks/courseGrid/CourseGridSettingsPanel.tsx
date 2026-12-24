import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  Image as ImageIcon,
  LayoutGrid,
  MoveHorizontal,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  COURSE_GRID_ACCENT_COLORS,
  COURSE_GRID_TITLE_COLORS,
  createNewCourseGridCard,
} from '../../../../../core/courseGridDefaults';
import { cx } from '../../../../../core/cx';
import { isValidHexColor, normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  CourseGridBlock,
  CourseGridCard,
  CourseGridColumns,
  CourseGridContentWidth,
  CourseGridTextId,
  CourseGridTheme,
  Spacing,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildCourseGridPresetPatch,
  COURSE_GRID_PRESETS,
  findCourseGridPreset,
} from './presets';
import styles from './CourseGridSettings.module.css';

interface Props {
  block: CourseGridBlock;
}

/** Сжимает крупные растровые изображения, чтобы не переполнять localStorage. */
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

interface CardEditorItemProps {
  blockId: string;
  card: CourseGridCard;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemoveCard: () => void;
}

function CardEditorItem({
  blockId,
  card,
  index,
  total,
  expanded,
  onToggle,
  onMove,
  onRemoveCard,
}: CardEditorItemProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const updateCourseGridCard = useBuilderStore((s) => s.updateCourseGridCard);

  const normalizedColor = normalizeHexColor(card.titleColor, '#17171C');
  const [colorDraft, setColorDraft] = useState<string | null>(null);
  const displayedColor = colorDraft ?? normalizedColor.toLowerCase();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      updateCourseGridCard(blockId, card.id, { image: dataUrl });
    } catch {
      // ignore invalid file
    }
  };

  const handleColorInputChange = (raw: string) => {
    setColorDraft(raw);
    if (isValidHexColor(raw)) {
      updateCourseGridCard(
        blockId,
        card.id,
        { titleColor: normalizeHexColor(raw, '#17171C') },
        `cg:titleColor:${blockId}:${card.id}`,
      );
    }
  };

  const handleColorInputBlur = () => {
    setColorDraft(null);
  };

  return (
    <div className={styles.courseCard} data-open={expanded ? 'true' : undefined}>
      <div
        className={styles.courseHeader}
        role="button"
        tabIndex={0}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle();
          }
        }}
      >
        <div className={styles.reorderCol} onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className={styles.reorderBtn}
            title="Выше"
            disabled={index === 0}
            onClick={() => onMove(-1)}
          >
            <ArrowUp size={12} />
          </button>
          <button
            type="button"
            className={styles.reorderBtn}
            title="Ниже"
            disabled={index === total - 1}
            onClick={() => onMove(1)}
          >
            <ArrowDown size={12} />
          </button>
        </div>

        <span className={styles.courseThumb}>
          {card.image ? <img src={card.image} alt="" /> : <ImageIcon size={15} />}
        </span>

        <div className={styles.courseMeta}>
          <span className={styles.courseTitle}>{card.title || 'Без названия'}</span>
          {card.price.trim() !== '' && <span className={styles.courseSub}>{card.price}</span>}
        </div>

        <span className={styles.courseChevron}>
          {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </span>
      </div>

      {expanded && (
        <div className={styles.courseBody}>
          <div className={styles.field}>
            <span className={styles.fieldLabel}>Картинка</span>
            <div className={styles.coverRow}>
              <div className={styles.coverPreview}>
                {card.image ? <img src={card.image} alt={card.title} /> : <ImageIcon size={18} />}
              </div>
              <div className={styles.coverActions}>
                <button
                  type="button"
                  className={styles.uploadBtn}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={14} />
                  {card.image ? 'Заменить фото' : 'Загрузить фото'}
                </button>
                {card.image && (
                  <button
                    type="button"
                    className={styles.clearImgBtn}
                    title="Удалить картинку"
                    aria-label="Удалить картинку"
                    onClick={() => updateCourseGridCard(blockId, card.id, { image: '' })}
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className={styles.hiddenFile}
                onChange={handleFileChange}
              />
            </div>
          </div>

          <div className={styles.field}>
            <span className={styles.fieldLabel}>Возрасты (через запятую)</span>
            <input
              type="text"
              className={styles.textInput}
              value={card.ages}
              onChange={(e) =>
                updateCourseGridCard(
                  blockId,
                  card.id,
                  { ages: e.target.value },
                  `cg:ages:${blockId}:${card.id}`,
                )
              }
            />
          </div>

          <div className={styles.field}>
            <span className={styles.fieldLabel}>Заголовок на карточке</span>
            <input
              type="text"
              className={styles.textInput}
              value={card.title}
              onChange={(e) =>
                updateCourseGridCard(
                  blockId,
                  card.id,
                  { title: e.target.value },
                  `cg:title:${blockId}:${card.id}`,
                )
              }
            />
          </div>

          <div className={styles.field}>
            <span className={styles.fieldLabel}>Цвет заголовка</span>
            <div className={styles.colorRow}>
              <label
                className={styles.colorPickerBox}
                style={{ backgroundColor: normalizedColor }}
                title="Выбрать цвет"
              >
                <input
                  type="color"
                  className={styles.nativeColorInput}
                  value={normalizedColor}
                  aria-label="Выбрать цвет заголовка"
                  onChange={(e) => {
                    setColorDraft(null);
                    updateCourseGridCard(
                      blockId,
                      card.id,
                      { titleColor: normalizeHexColor(e.target.value, '#17171C') },
                      `cg:titleColor:${blockId}:${card.id}`,
                    );
                  }}
                />
              </label>
              <input
                type="text"
                className={styles.textInput}
                value={displayedColor}
                aria-label="HEX цвет заголовка"
                onChange={(e) => handleColorInputChange(e.target.value)}
                onBlur={handleColorInputBlur}
              />
            </div>
            <div className={styles.titleSwatches} role="radiogroup" aria-label="Цвет заголовка">
              {COURSE_GRID_TITLE_COLORS.map((swatch) => {
                const isActive = normalizedColor === swatch.hex;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    aria-label={swatch.label}
                    title={swatch.label}
                    className={styles.titleSwatchBtn}
                    data-active={isActive ? 'true' : undefined}
                    onClick={() => {
                      setColorDraft(null);
                      updateCourseGridCard(blockId, card.id, { titleColor: swatch.hex });
                    }}
                  >
                    <span
                      className={styles.swatchFill}
                      style={{ backgroundColor: swatch.hex }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.field}>
            <span className={styles.fieldLabel}>Описание</span>
            <textarea
              className={styles.textarea}
              rows={3}
              value={card.description}
              onChange={(e) =>
                updateCourseGridCard(
                  blockId,
                  card.id,
                  { description: e.target.value },
                  `cg:desc:${blockId}:${card.id}`,
                )
              }
            />
          </div>

          <div className={styles.field}>
            <span className={styles.fieldLabel}>Название (под картинкой)</span>
            <input
              type="text"
              className={styles.textInput}
              value={card.name}
              onChange={(e) =>
                updateCourseGridCard(
                  blockId,
                  card.id,
                  { name: e.target.value },
                  `cg:name:${blockId}:${card.id}`,
                )
              }
            />
          </div>

          <div className={styles.field}>
            <span className={styles.fieldLabel}>Цена</span>
            <input
              type="text"
              className={styles.textInput}
              value={card.price}
              onChange={(e) =>
                updateCourseGridCard(
                  blockId,
                  card.id,
                  { price: e.target.value },
                  `cg:price:${blockId}:${card.id}`,
                )
              }
            />
          </div>

          <button
            type="button"
            className={styles.deleteCardBtn}
            disabled={total <= 1}
            onClick={onRemoveCard}
          >
            <Trash2 size={14} /> Удалить карточку
          </button>
        </div>
      )}
    </div>
  );
}

export function CourseGridSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [colsMenuOpen, setColsMenuOpen] = useState(false);
  const colsWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!colsMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!colsWrapRef.current?.contains(e.target as Node)) {
        setColsMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setColsMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [colsMenuOpen]);

  const activePreset = findCourseGridPreset(block);
  const localAccent = block.accentColor ? normalizeHexColor(block.accentColor) : '';
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: CourseGridTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const moveCard = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= block.cards.length) return;
    const next = [...block.cards];
    [next[index], next[target]] = [next[target], next[index]];
    updateBlock(block.id, { cards: next });
  };

  const addCard = () => {
    const nextCard = createNewCourseGridCard();
    updateBlock(block.id, { cards: [...block.cards, nextCard] });
    setExpandedCardId(nextCard.id);
  };

  const removeCard = (cardId: string) => {
    if (block.cards.length <= 1) return;
    updateBlock(block.id, {
      cards: block.cards.filter((c) => c.id !== cardId),
    });
    if (expandedCardId === cardId) {
      setExpandedCardId(null);
    }
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <LayoutGrid size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Шахматка курсов</h2>
          <p>Двойной клик по тексту — правка · перетаскивание — размер и положение</p>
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

      <Section title={`Вариации блока · ${COURSE_GRID_PRESETS.length}`}>
        <div className={styles.presets}>
          {COURSE_GRID_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildCourseGridPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <section className={styles.bgSection}>
        <Field label="Фон">
          <Segmented<CourseGridTheme>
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
            {COURSE_GRID_ACCENT_COLORS.map((swatch) => {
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
        <Field label="Надзаголовок">{richField('eyebrow')}</Field>
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">
          <div className={styles.multilineRich}>{richField('subtitle')}</div>
        </Field>

        <div className={styles.twoCol}>
          <Field label="Бренд на карточке">
            <input
              type="text"
              className={styles.textInput}
              value={block.brand}
              onChange={(e) =>
                updateBlock(block.id, { brand: e.target.value }, `cg:brand:${block.id}`)
              }
            />
          </Field>

          <Field label="Колонок">
            <div ref={colsWrapRef} className={styles.selectWrap}>
              <button
                type="button"
                className={styles.selectTrigger}
                aria-haspopup="listbox"
                aria-expanded={colsMenuOpen}
                aria-label="Количество колонок"
                data-open={colsMenuOpen ? 'true' : undefined}
                onClick={() => setColsMenuOpen((open) => !open)}
              >
                <span>{block.columns}</span>
                <ChevronDown size={15} className={styles.selectChevron} />
              </button>
              {colsMenuOpen && (
                <div className={styles.selectMenu} role="listbox" aria-label="Количество колонок">
                  {([4, 3, 2] as CourseGridColumns[]).map((colOption) => (
                    <button
                      key={colOption}
                      type="button"
                      role="option"
                      aria-selected={block.columns === colOption}
                      className={styles.selectOption}
                      data-active={block.columns === colOption ? 'true' : undefined}
                      onClick={() => {
                        updateBlock(block.id, { columns: colOption });
                        setColsMenuOpen(false);
                      }}
                    >
                      {colOption}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </Field>
        </div>
      </Section>

      <Section title={`Карточки · ${block.cards.length}`}>
        <div className={styles.courseStack}>
          {block.cards.map((card, idx) => (
            <CardEditorItem
              key={card.id}
              blockId={block.id}
              card={card}
              index={idx}
              total={block.cards.length}
              expanded={expandedCardId === card.id}
              onToggle={() =>
                setExpandedCardId((prev) => (prev === card.id ? null : card.id))
              }
              onMove={(dir) => moveCard(idx, dir)}
              onRemoveCard={() => removeCard(card.id)}
            />
          ))}
        </div>

        <button
          type="button"
          className={cx(styles.dashedBtn, styles.addCourseBtn)}
          onClick={addCard}
        >
          <Plus size={15} /> Добавить курс
        </button>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<CourseGridContentWidth>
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
