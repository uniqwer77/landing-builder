import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  HelpCircle,
  MoveHorizontal,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import {
  createNewQuizBullet,
  createNewQuizQuestion,
  QUIZ_ACCENT_COLORS,
} from '../../../../../core/quizDefaults';
import { isValidHexColor, normalizeHexColor } from '../../../../../core/siteStyle';
import type {
  QuizBlock,
  QuizBullet,
  QuizContentWidth,
  QuizQuestion,
  QuizTextId,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildQuizPresetPatch,
  findQuizPreset,
  QUIZ_PRESETS,
} from './presets';
import styles from './QuizSettings.module.css';

interface Props {
  block: QuizBlock;
}

interface QuestionEditorProps {
  blockId: string;
  item: QuizQuestion;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function QuestionEditor({
  blockId,
  item,
  index,
  total,
  expanded,
  onToggle,
  onMove,
  onRemove,
}: QuestionEditorProps) {
  const updateQuizQuestion = useBuilderStore((s) => s.updateQuizQuestion);
  const titlePreview = item.question.trim() || `Вопрос ${index + 1}`;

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
            title="Удалить вопрос"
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
            <span className={styles.itemLabel}>Вопрос</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.question}
              placeholder="Сколько лет ребёнку?"
              onChange={(e) =>
                updateQuizQuestion(
                  blockId,
                  item.id,
                  { question: e.target.value },
                  `quiz:q:text:${blockId}:${item.id}`,
                )
              }
            />
          </div>

          <div className={styles.itemField}>
            <span className={styles.itemLabel}>Варианты через |</span>
            <input
              type="text"
              className={styles.textInput}
              value={item.options}
              placeholder="Вариант 1 | Вариант 2 | Вариант 3"
              onChange={(e) =>
                updateQuizQuestion(
                  blockId,
                  item.id,
                  { options: e.target.value },
                  `quiz:q:opts:${blockId}:${item.id}`,
                )
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}

interface BulletEditorProps {
  blockId: string;
  item: QuizBullet;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
}

function BulletEditor({
  blockId,
  item,
  index,
  total,
  expanded,
  onToggle,
  onMove,
  onRemove,
}: BulletEditorProps) {
  const updateQuizBullet = useBuilderStore((s) => s.updateQuizBullet);
  const titlePreview = item.text.trim() || `Пункт ${index + 1}`;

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
            title="Удалить пункт"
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
            <input
              type="text"
              className={styles.textInput}
              value={item.text}
              placeholder="Персональная подборка курсов"
              onChange={(e) =>
                updateQuizBullet(
                  blockId,
                  item.id,
                  { text: e.target.value },
                  `quiz:b:text:${blockId}:${item.id}`,
                )
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function QuizSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(
    block.questions[0]?.id ?? null,
  );
  const [expandedBulletId, setExpandedBulletId] = useState<string | null>(
    block.bullets[0]?.id ?? null,
  );

  const activePreset = findQuizPreset(block);
  const localAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: QuizTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const moveQuestion = (index: number, dir: -1 | 1) => {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= block.questions.length) return;
    const next = [...block.questions];
    [next[index], next[nextIdx]] = [next[nextIdx], next[index]];
    updateBlock(block.id, { questions: next });
  };

  const removeQuestion = (itemId: string) => {
    updateBlock(block.id, {
      questions: block.questions.filter((item) => item.id !== itemId),
    });
    if (expandedQuestionId === itemId) {
      setExpandedQuestionId(null);
    }
  };

  const addQuestion = () => {
    const created = createNewQuizQuestion(block.questions.length + 1);
    updateBlock(block.id, {
      questions: [...block.questions, created],
    });
    setExpandedQuestionId(created.id);
  };

  const moveBullet = (index: number, dir: -1 | 1) => {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= block.bullets.length) return;
    const next = [...block.bullets];
    [next[index], next[nextIdx]] = [next[nextIdx], next[index]];
    updateBlock(block.id, { bullets: next });
  };

  const removeBullet = (itemId: string) => {
    updateBlock(block.id, {
      bullets: block.bullets.filter((item) => item.id !== itemId),
    });
    if (expandedBulletId === itemId) {
      setExpandedBulletId(null);
    }
  };

  const addBullet = () => {
    const created = createNewQuizBullet(block.bullets.length + 1);
    updateBlock(block.id, {
      bullets: [...block.bullets, created],
    });
    setExpandedBulletId(created.id);
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <HelpCircle size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Квиз</h2>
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

      <Section title={`Вариации блока · ${QUIZ_PRESETS.length}`}>
        <div className={styles.presets}>
          {QUIZ_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildQuizPresetPatch(p))}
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
            {QUIZ_ACCENT_COLORS.map((swatch) => {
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

      <Section title="Заголовок">
        <Field label="Надзаголовок (вид «Сплит»)">{richField('eyebrow')}</Field>
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">
          <div className={styles.multilineRich}>{richField('subtitle')}</div>
        </Field>
      </Section>

      <Section title={`Вопросы · ${block.questions.length}`}>
        <div className={styles.itemStack}>
          {block.questions.map((item, idx) => (
            <QuestionEditor
              key={item.id}
              blockId={block.id}
              item={item}
              index={idx}
              total={block.questions.length}
              expanded={expandedQuestionId === item.id}
              onToggle={() =>
                setExpandedQuestionId((cur) => (cur === item.id ? null : item.id))
              }
              onMove={(dir) => moveQuestion(idx, dir)}
              onRemove={() => removeQuestion(item.id)}
            />
          ))}
        </div>
        <button type="button" className={styles.addBtn} onClick={addQuestion}>
          <Plus size={15} />
          Добавить вопрос
        </button>
      </Section>

      <Section title={`Буллеты (вид «Сплит») · ${block.bullets.length}`}>
        <div className={styles.itemStack}>
          {block.bullets.map((item, idx) => (
            <BulletEditor
              key={item.id}
              blockId={block.id}
              item={item}
              index={idx}
              total={block.bullets.length}
              expanded={expandedBulletId === item.id}
              onToggle={() =>
                setExpandedBulletId((cur) => (cur === item.id ? null : item.id))
              }
              onMove={(dir) => moveBullet(idx, dir)}
              onRemove={() => removeBullet(item.id)}
            />
          ))}
        </div>
        <button type="button" className={styles.addBtn} onClick={addBullet}>
          <Plus size={15} />
          Добавить пункт
        </button>
      </Section>

      <Section title="Финал">
        <Field label="Заголовок">{richField('finalTitle')}</Field>
        <Field label="Текст">
          <div className={styles.multilineRich}>{richField('finalText')}</div>
        </Field>
        <Field label="Кнопка">{richField('finalButton')}</Field>
        <Field label="Заголовок после отправки">{richField('doneTitle')}</Field>
        <Field label="Текст после отправки">
          <div className={styles.multilineRich}>{richField('doneText')}</div>
        </Field>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<QuizContentWidth>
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
            <RotateCcw size={13} />
            Сбросить положение и размер элементов
          </button>
        )}
      </Section>
    </aside>
  );
}
