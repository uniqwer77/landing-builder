import {
  Copy,
  Eye,
  EyeOff,
  List,
  MoveHorizontal,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import type {
  FooterBlock,
  FooterContentWidth,
  FooterTextId,
  FooterTheme,
  Spacing,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildFooterPresetPatch,
  findFooterPreset,
  FOOTER_PRESETS,
} from './presets';
import styles from './FooterSettings.module.css';

interface Props {
  block: FooterBlock;
}

export function FooterSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);

  const activePreset = findFooterPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const field = (key: FooterTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  return (
    <aside className={styles.panel} aria-label="Настройки блока Подвал">
      <header className={styles.header}>
        <div className={styles.icon}>
          <List size={18} />
        </div>
        <div className={styles.headerMain}>
          <h2>Подвал</h2>
          <p>Двойной клик по тексту — правка · клик по фото — размер и положение</p>
        </div>
        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.headerActionBtn}
            data-active={block.hidden ? 'true' : undefined}
            title={block.hidden ? 'Показать блок' : 'Скрыть блок'}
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

      <Section title={`Вариации блока · ${FOOTER_PRESETS.length}`}>
        <div className={styles.presets}>
          {FOOTER_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildFooterPresetPatch(p))}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <section className={styles.bgSection}>
        <Field label="Фон">
          <Segmented<FooterTheme>
            value={block.theme ?? 'dark'}
            options={[
              { value: 'accent', label: 'Акцент' },
              { value: 'light', label: 'Светлый' },
              { value: 'dark', label: 'Тёмный' },
            ]}
            onChange={(theme) => updateBlock(block.id, { theme })}
          />
        </Field>
      </section>

      <Section title="Подвал">
        <Field label="Бренд">{field('brand')}</Field>
        <Field label="Слоган">{field('tagline')}</Field>
        <Field label="Копирайт">{field('note')}</Field>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<FooterContentWidth>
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
