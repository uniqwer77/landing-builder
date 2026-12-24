import { Fragment, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Eye,
  EyeOff,
  GalleryHorizontal,
  Image as ImageIcon,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  CAROUSEL_ACCENT_COLORS,
  clampCarouselSpeed,
  createNewCarouselCourse,
  createNewCarouselTariff,
  MAX_CAROUSEL_SPEED,
  MIN_CAROUSEL_SPEED,
} from '../../../../../core/carouselDefaults';
import { cx } from '../../../../../core/cx';
import { normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  CarouselBlock,
  CarouselCourse,
  CarouselTextId,
  CarouselTheme,
  Spacing,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildCarouselPresetPatch,
  CAROUSEL_PRESETS,
  findCarouselPreset,
} from './presets';
import styles from './CarouselSettings.module.css';

interface Props {
  block: CarouselBlock;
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
        const maxWidth = 1200;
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

function focusCarouselSlide(blockId: string, index: number) {
  window.dispatchEvent(
    new CustomEvent('lb:carousel-focus', { detail: { blockId, index } }),
  );
}

interface CourseEditorItemProps {
  blockId: string;
  course: CarouselCourse;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemoveCourse: () => void;
}

function CourseEditorItem({
  blockId,
  course,
  index,
  total,
  expanded,
  onToggle,
  onMove,
  onRemoveCourse,
}: CourseEditorItemProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const updateCarouselCourse = useBuilderStore((s) => s.updateCarouselCourse);
  const updateCarouselCourseStat = useBuilderStore((s) => s.updateCarouselCourseStat);
  const updateCarouselCourseTariff = useBuilderStore((s) => s.updateCarouselCourseTariff);

  const metaLine = [course.price, course.lessons].filter((s) => s.trim() !== '').join(' · ');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      updateCarouselCourse(blockId, course.id, { image: dataUrl });
    } catch {
      // ignore invalid file
    }
  };

  const addTariff = () => {
    updateCarouselCourse(blockId, course.id, {
      tariffs: [...course.tariffs, createNewCarouselTariff()],
    });
  };

  const removeTariff = (tariffId: string) => {
    if (course.tariffs.length <= 1) return;
    updateCarouselCourse(blockId, course.id, {
      tariffs: course.tariffs.filter((t) => t.id !== tariffId),
    });
  };

  return (
    <div className={styles.courseCard} data-open={expanded ? 'true' : undefined}>
      <div className={styles.courseHeader} role="button" tabIndex={0} onClick={onToggle} onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggle();
        }
      }}>
        <div
          className={styles.reorderCol}
          onClick={(e) => e.stopPropagation()}
        >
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
          {course.image ? (
            <img src={course.image} alt="" />
          ) : (
            <ImageIcon size={15} />
          )}
        </span>

        <div className={styles.courseMeta}>
          <span className={styles.courseTitle}>{course.title || 'Без названия'}</span>
          {metaLine && <span className={styles.courseSub}>{metaLine}</span>}
        </div>

        <span className={styles.courseChevron}>
          {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </span>
      </div>

      {expanded && (
        <div className={styles.courseBody}>
          <div className={styles.field}>
            <span className={styles.fieldLabel}>Обложка</span>
            <div className={styles.coverRow}>
              <div className={styles.coverPreview}>
                {course.image ? (
                  <img src={course.image} alt={course.title} />
                ) : (
                  <ImageIcon size={18} />
                )}
              </div>
              <div className={styles.coverActions}>
                <button
                  type="button"
                  className={styles.uploadBtn}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={14} />
                  {course.image ? 'Заменить фото' : 'Загрузить фото'}
                </button>
                {course.image && (
                  <button
                    type="button"
                    className={styles.clearImgBtn}
                    title="Удалить обложку"
                    aria-label="Удалить обложку"
                    onClick={() => updateCarouselCourse(blockId, course.id, { image: '' })}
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
            <span className={styles.fieldLabel}>Подпись плейсхолдера</span>
            <input
              type="text"
              className={styles.textInput}
              value={course.imagePlaceholder}
              onChange={(e) =>
                updateCarouselCourse(
                  blockId,
                  course.id,
                  { imagePlaceholder: e.target.value },
                  `cr:ph:${blockId}:${course.id}`,
                )
              }
            />
          </div>

          <div className={styles.twoCol}>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Категория</span>
              <input
                type="text"
                className={styles.textInput}
                value={course.category}
                onChange={(e) =>
                  updateCarouselCourse(
                    blockId,
                    course.id,
                    { category: e.target.value },
                    `cr:cat:${blockId}:${course.id}`,
                  )
                }
              />
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Бейдж возраста</span>
              <input
                type="text"
                className={styles.textInput}
                value={course.ageBadge}
                onChange={(e) =>
                  updateCarouselCourse(
                    blockId,
                    course.id,
                    { ageBadge: e.target.value },
                    `cr:ageBadge:${blockId}:${course.id}`,
                  )
                }
              />
            </div>
          </div>

          <div className={styles.field}>
            <span className={styles.fieldLabel}>Название</span>
            <input
              type="text"
              className={styles.textInput}
              value={course.title}
              onChange={(e) =>
                updateCarouselCourse(
                  blockId,
                  course.id,
                  { title: e.target.value },
                  `cr:title:${blockId}:${course.id}`,
                )
              }
            />
          </div>

          <div className={styles.field}>
            <span className={styles.fieldLabel}>Возраст</span>
            <input
              type="text"
              className={styles.textInput}
              value={course.age}
              onChange={(e) =>
                updateCarouselCourse(
                  blockId,
                  course.id,
                  { age: e.target.value },
                  `cr:age:${blockId}:${course.id}`,
                )
              }
            />
          </div>

          <div className={styles.field}>
            <span className={styles.fieldLabel}>Описание</span>
            <textarea
              className={styles.textarea}
              rows={3}
              value={course.description}
              onChange={(e) =>
                updateCarouselCourse(
                  blockId,
                  course.id,
                  { description: e.target.value },
                  `cr:desc:${blockId}:${course.id}`,
                )
              }
            />
          </div>

          <div className={styles.threeCol}>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Цена</span>
              <input
                type="text"
                className={styles.textInput}
                value={course.price}
                onChange={(e) =>
                  updateCarouselCourse(
                    blockId,
                    course.id,
                    { price: e.target.value },
                    `cr:price:${blockId}:${course.id}`,
                  )
                }
              />
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Уроки</span>
              <input
                type="text"
                className={styles.textInput}
                value={course.lessons}
                onChange={(e) =>
                  updateCarouselCourse(
                    blockId,
                    course.id,
                    { lessons: e.target.value },
                    `cr:lessons:${blockId}:${course.id}`,
                  )
                }
              />
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Срок</span>
              <input
                type="text"
                className={styles.textInput}
                value={course.duration}
                onChange={(e) =>
                  updateCarouselCourse(
                    blockId,
                    course.id,
                    { duration: e.target.value },
                    `cr:duration:${blockId}:${course.id}`,
                  )
                }
              />
            </div>
          </div>

          <h4 className={styles.subSectionTitle}>Статистика (в деталях)</h4>
          <div className={styles.statsGrid}>
            <span className={styles.statsColHead}>Метка</span>
            <span className={styles.statsColHead}>Значение</span>
            {course.stats.map((stat) => (
              <Fragment key={stat.id}>
                <input
                  type="text"
                  className={styles.textInput}
                  aria-label={`Метка (${stat.label || stat.id})`}
                  value={stat.label}
                  onChange={(e) =>
                    updateCarouselCourseStat(
                      blockId,
                      course.id,
                      stat.id,
                      { label: e.target.value },
                      `cr:stat:label:${blockId}:${course.id}:${stat.id}`,
                    )
                  }
                />
                <input
                  type="text"
                  className={styles.textInput}
                  aria-label={`Значение (${stat.label || stat.id})`}
                  value={stat.value}
                  onChange={(e) =>
                    updateCarouselCourseStat(
                      blockId,
                      course.id,
                      stat.id,
                      { value: e.target.value },
                      `cr:stat:value:${blockId}:${course.id}:${stat.id}`,
                    )
                  }
                />
              </Fragment>
            ))}
          </div>

          <h4 className={styles.subSectionTitle}>Тарифы · {course.tariffs.length}</h4>
          <div className={styles.tariffStack}>
            {course.tariffs.map((tariff, tIdx) => (
              <div key={tariff.id} className={styles.tariffCard}>
                <div className={styles.tariffHead}>
                  <span className={styles.tariffIndex}>Тариф #{tIdx + 1}</span>
                  <button
                    type="button"
                    className={styles.tinyDangerBtn}
                    title="Удалить тариф"
                    aria-label={`Удалить тариф ${tIdx + 1}`}
                    disabled={course.tariffs.length <= 1}
                    onClick={() => removeTariff(tariff.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div className={styles.field}>
                  <span className={styles.fieldLabel}>Название</span>
                  <input
                    type="text"
                    className={styles.textInput}
                    value={tariff.name}
                    onChange={(e) =>
                      updateCarouselCourseTariff(
                        blockId,
                        course.id,
                        tariff.id,
                        { name: e.target.value },
                        `cr:tariff:name:${blockId}:${course.id}:${tariff.id}`,
                      )
                    }
                  />
                </div>

                <div className={styles.threeCol}>
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Цена</span>
                    <input
                      type="text"
                      className={styles.textInput}
                      value={tariff.price}
                      onChange={(e) =>
                        updateCarouselCourseTariff(
                          blockId,
                          course.id,
                          tariff.id,
                          { price: e.target.value },
                          `cr:tariff:price:${blockId}:${course.id}:${tariff.id}`,
                        )
                      }
                    />
                  </div>
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Старая</span>
                    <input
                      type="text"
                      className={styles.textInput}
                      value={tariff.oldPrice}
                      onChange={(e) =>
                        updateCarouselCourseTariff(
                          blockId,
                          course.id,
                          tariff.id,
                          { oldPrice: e.target.value },
                          `cr:tariff:old:${blockId}:${course.id}:${tariff.id}`,
                        )
                      }
                    />
                  </div>
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Скидка</span>
                    <input
                      type="text"
                      className={styles.textInput}
                      value={tariff.discount}
                      onChange={(e) =>
                        updateCarouselCourseTariff(
                          blockId,
                          course.id,
                          tariff.id,
                          { discount: e.target.value },
                          `cr:tariff:disc:${blockId}:${course.id}:${tariff.id}`,
                        )
                      }
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button type="button" className={styles.dashedBtn} onClick={addTariff}>
            <Plus size={15} /> Добавить тариф
          </button>

          <button
            type="button"
            className={styles.deleteCardBtn}
            disabled={total <= 1}
            onClick={onRemoveCourse}
          >
            <Trash2 size={14} /> Удалить карточку
          </button>
        </div>
      )}
    </div>
  );
}

export function CarouselSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);

  const activePreset = findCarouselPreset(block);
  const localAccent = block.accentColor ? normalizeHexColor(block.accentColor) : '';
  const speedSec = clampCarouselSpeed(block.autoplaySpeed);
  const speedPct =
    ((speedSec - MIN_CAROUSEL_SPEED) / (MAX_CAROUSEL_SPEED - MIN_CAROUSEL_SPEED)) * 100;

  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: CarouselTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const moveCourse = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= block.courses.length) return;
    const next = [...block.courses];
    [next[index], next[target]] = [next[target], next[index]];
    updateBlock(block.id, { courses: next });
    focusCarouselSlide(block.id, target);
  };

  const addCourse = () => {
    const nextCourse = createNewCarouselCourse();
    const nextCourses = [...block.courses, nextCourse];
    updateBlock(block.id, { courses: nextCourses });
    setExpandedCourseId(nextCourse.id);
    focusCarouselSlide(block.id, nextCourses.length - 1);
  };

  const removeCourse = (courseId: string) => {
    if (block.courses.length <= 1) return;
    const nextCourses = block.courses.filter((c) => c.id !== courseId);
    updateBlock(block.id, { courses: nextCourses });
    if (expandedCourseId === courseId) {
      setExpandedCourseId(null);
    }
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <GalleryHorizontal size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Карусель курсов</h2>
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

      <Section title={`Вариации блока · ${CAROUSEL_PRESETS.length}`}>
        <div className={styles.presets}>
          {CAROUSEL_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildCarouselPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <section className={styles.bgSection}>
        <Field label="Фон">
          <Segmented<CarouselTheme>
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
            {CAROUSEL_ACCENT_COLORS.map((swatch) => {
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
      </Section>

      <Section title="Автопрокрутка">
        <label className={styles.toggleRow}>
          <div>
            <span className={styles.toggleTitle}>Листать автоматически</span>
            <span className={styles.toggleSubtitle}>Стрелки и точки работают всегда</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={block.autoplay}
            aria-label="Листать автоматически"
            className={cx(styles.darkSwitch, block.autoplay && styles.darkSwitchOn)}
            onClick={() => updateBlock(block.id, { autoplay: !block.autoplay })}
          >
            <i />
          </button>
        </label>

        {block.autoplay && (
          <div className={styles.speedBlock}>
            <div className={styles.speedHead}>
              <span className={styles.speedLabel}>Скорость переключения</span>
              <span className={styles.speedValue}>{speedSec} с</span>
            </div>
            <input
              type="range"
              min={MIN_CAROUSEL_SPEED}
              max={MAX_CAROUSEL_SPEED}
              step={1}
              value={speedSec}
              aria-label="Скорость переключения (в секундах)"
              className={styles.speedRange}
              style={{
                background: `linear-gradient(to right, #5b5bd6 0%, #5b5bd6 ${speedPct}%, #e5e3f0 ${speedPct}%, #e5e3f0 100%)`,
              }}
              onChange={(e) =>
                updateBlock(
                  block.id,
                  { autoplaySpeed: clampCarouselSpeed(Number(e.target.value)) },
                  `cr:speed:${block.id}`,
                )
              }
            />
            <div className={styles.speedScale}>
              <span>быстро</span>
              <span>медленно</span>
            </div>
          </div>
        )}

        <p className={styles.infoNote}>
          <Clock size={14} className={styles.infoIcon} />
          <span>
            Работает в предпросмотре и на опубликованном лендинге. Замирает при наведении и
            открытой карточке; стрелки и точки доступны всегда.
          </span>
        </p>
      </Section>

      <Section title={`Карточки курсов · ${block.courses.length}`}>
        <div className={styles.courseStack}>
          {block.courses.map((course, idx) => (
            <CourseEditorItem
              key={course.id}
              blockId={block.id}
              course={course}
              index={idx}
              total={block.courses.length}
              expanded={expandedCourseId === course.id}
              onToggle={() => {
                const opening = expandedCourseId !== course.id;
                setExpandedCourseId(opening ? course.id : null);
                if (opening) {
                  focusCarouselSlide(block.id, idx);
                }
              }}
              onMove={(dir) => moveCourse(idx, dir)}
              onRemoveCourse={() => removeCourse(course.id)}
            />
          ))}
        </div>

        <button
          type="button"
          className={cx(styles.dashedBtn, styles.addCourseBtn)}
          onClick={addCourse}
        >
          <Plus size={15} /> Добавить курс
        </button>

        <p className={styles.infoNotePlain}>
          <GalleryHorizontal size={14} className={styles.infoIcon} />
          <span>В превью клик по центральной карточке открывает детали с тарифами.</span>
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
