import { useRef, type ChangeEvent, type CSSProperties } from 'react';
import {
  AppWindow,
  Copy,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import {
  clampPopupDelay,
  POPUP_MAX_DELAY,
  POPUP_MIN_DELAY,
} from '../../../../../core/popupDefaults';
import type {
  PopupBlock,
  PopupTextId,
  PopupTrigger,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildPopupPresetPatch,
  findPopupPreset,
  POPUP_PRESETS,
} from './presets';
import styles from './PopupSettings.module.css';

interface Props {
  block: PopupBlock;
}

export function PopupSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const activePreset = findPopupPreset(block);
  const delaySec = clampPopupDelay(block.delaySec);
  const delayPct =
    ((delaySec - POPUP_MIN_DELAY) / (POPUP_MAX_DELAY - POPUP_MIN_DELAY)) * 100;

  const richField = (key: PopupTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const handleImageFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateBlock(block.id, { image: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <AppWindow size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Pop-up окно</h2>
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

      <Section title={`Вариации блока · ${POPUP_PRESETS.length}`}>
        <div className={styles.presets}>
          {POPUP_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={activePreset.id === p.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildPopupPresetPatch(p))}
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

      <Section title="Когда показывать">
        <Segmented<PopupTrigger>
          value={block.trigger}
          options={[
            { value: 'timer', label: 'По таймеру' },
            { value: 'exit', label: 'При уходе' },
            { value: 'immediate', label: 'Сразу' },
          ]}
          onChange={(trigger) => updateBlock(block.id, { trigger })}
        />

        {block.trigger === 'timer' && (
          <div className={styles.rangeField}>
            <div className={styles.rangeHead}>
              <span className={styles.rangeLabel}>Задержка</span>
              <span className={styles.rangeValue}>{delaySec} с</span>
            </div>
            <input
              type="range"
              className={styles.range}
              min={POPUP_MIN_DELAY}
              max={POPUP_MAX_DELAY}
              step={1}
              value={delaySec}
              style={{ ['--range-pct' as string]: `${delayPct}%` } as CSSProperties}
              aria-label="Задержка показа pop-up"
              onChange={(e) =>
                updateBlock(
                  block.id,
                  { delaySec: clampPopupDelay(Number(e.target.value)) },
                  `popup:delay:${block.id}`,
                )
              }
            />
          </div>
        )}
      </Section>

      <Section title="Содержимое">
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Текст">{richField('text')}</Field>
        <Field label="Поле">
          <input
            type="text"
            className={styles.textInput}
            value={block.placeholder}
            placeholder="Телефон"
            onChange={(e) =>
              updateBlock(
                block.id,
                { placeholder: e.target.value },
                `popup:placeholder:${block.id}`,
              )
            }
          />
        </Field>
        <Field label="Кнопка">{richField('buttonText')}</Field>
        <Field label="Примечание">{richField('note')}</Field>
        <Field label="Картинка слева">
          <div className={styles.photoRow}>
            <span className={styles.photoThumb}>
              {block.image ? (
                <>
                  <img src={block.image} alt="" />
                  <button
                    type="button"
                    className={styles.photoClearBtn}
                    title="Удалить фото"
                    aria-label="Удалить фото"
                    onClick={() => updateBlock(block.id, { image: '' })}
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
              {block.image ? 'Заменить фото' : 'Загрузить фото'}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className={styles.hiddenFile}
              onChange={handleImageFileChange}
            />
          </div>
        </Field>
      </Section>
    </aside>
  );
}
