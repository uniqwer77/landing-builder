import { Code2, Copy, Eye, EyeOff, MoveHorizontal, Trash2 } from 'lucide-react';
import { cx } from '../../../../../core/cx';
import type {
  HtmlBlock,
  HtmlContentWidth,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented, Switch } from '../../ui/controls';
import { buildHtmlPresetPatch, findHtmlPreset, HTML_PRESETS } from './presets';
import styles from './HtmlSettings.module.css';

interface Props {
  block: HtmlBlock;
}

export function HtmlSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findHtmlPreset(block);

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <Code2 size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>HTML-код</h2>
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

      <Section title={`Вариации блока · ${HTML_PRESETS.length}`}>
        <div className={styles.presets}>
          {HTML_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={p.id === activePreset.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildHtmlPresetPatch(p))}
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

      <Section title="Код">
        <Field label="HTML / embed">
          <textarea
            className={styles.codeTextarea}
            value={block.code}
            spellCheck={false}
            placeholder="<div>...</div>"
            onChange={(e) =>
              updateBlock(block.id, { code: e.target.value }, `html:code:${block.id}`)
            }
          />
        </Field>

        <Switch
          label="На всю ширину"
          checked={block.fullWidth}
          onChange={(fullWidth) => updateBlock(block.id, { fullWidth })}
        />

        <p className={styles.codeHint}>
          <Code2 size={14} className={styles.codeHintIcon} />
          <span>Вставьте виджет, iframe или свою разметку. Скрипты выполняются при загрузке.</span>
        </p>
      </Section>

      <Section title="Размер и отступы">
        <Field label="Ширина контента">
          <div className={styles.compactSegmented}>
            <Segmented<HtmlContentWidth>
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
      </Section>
    </aside>
  );
}
