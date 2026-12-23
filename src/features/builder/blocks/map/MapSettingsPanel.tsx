import {
  Copy,
  Eye,
  EyeOff,
  Map as MapIcon,
  MapPin,
  MoveHorizontal,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { cx } from '../../../../../core/cx';
import type {
  MapBlock,
  MapHeight,
  MapTextId,
  MapView,
  Spacing,
  Theme,
} from '../../../../../core/types';
import { RichField } from '../../editor/RichField';
import { useBuilderStore } from '../../store/builderStore';
import { Field, Section, Segmented } from '../../ui/controls';
import {
  buildMapPresetPatch,
  findMapPreset,
  MAP_PRESETS,
} from './presets';
import styles from './MapSettings.module.css';

interface Props {
  block: MapBlock;
}

export function MapSettingsPanel({ block }: Props) {
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const toggleBlockHidden = useBuilderStore((s) => s.toggleBlockHidden);
  const duplicateBlock = useBuilderStore((s) => s.duplicateBlock);
  const removeBlock = useBuilderStore((s) => s.removeBlock);

  const activePreset = findMapPreset(block);
  const hasCustomBox =
    Object.keys(block.offsets).length > 0 || Object.keys(block.sizes).length > 0;

  const richField = (key: MapTextId) => (
    <RichField
      key={`${block.id}:${key}`}
      value={block.content[key]}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}>
          <MapPin size={18} />
        </span>
        <div className={styles.headerMain}>
          <h2>Карта</h2>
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

      <Section title={`Вариации блока · ${MAP_PRESETS.length}`}>
        <div className={styles.presets}>
          {MAP_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={activePreset?.id === p.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, buildMapPresetPatch(p))}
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

      <Section title="Карта">
        <Field label="Embed-код или ссылка iframe">
          <textarea
            className={styles.embedInput}
            rows={3}
            value={block.embedCode}
            placeholder={'<iframe src="https://yandex.ru/map-widget/...">'}
            onChange={(e) =>
              updateBlock(
                block.id,
                { embedCode: e.target.value },
                `map:embedCode:${block.id}`,
              )
            }
          />
          <p className={styles.embedHint}>
            <MapIcon size={14} className={styles.embedHintIcon} />
            <span>
              Яндекс Карты → «Поделиться» → «Вставить на сайт». Карта загружается в
              предпросмотре.
            </span>
          </p>
        </Field>

        <Field label="Высота">
          <Segmented<MapHeight>
            value={block.height}
            options={[
              { value: 'sm', label: 'Низкая' },
              { value: 'md', label: 'Средняя' },
              { value: 'lg', label: 'Высокая' },
            ]}
            onChange={(height) => updateBlock(block.id, { height })}
          />
        </Field>

        <Field label="Вид">
          <Segmented<MapView>
            value={block.view}
            options={[
              { value: 'card', label: 'С карточкой' },
              { value: 'full', label: 'Во всю ширину' },
              { value: 'only', label: 'Только карта' },
            ]}
            onChange={(view) => updateBlock(block.id, { view })}
          />
        </Field>
      </Section>

      <Section title="Заголовок секции">
        <Field label="Заголовок">{richField('title')}</Field>
        <Field label="Подзаголовок">{richField('subtitle')}</Field>
      </Section>

      <Section title="Адрес">
        <Field label="Адрес">{richField('address')}</Field>
        <Field label="Как найти">{richField('hint')}</Field>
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
            Размер меняется прямо на прототипе. На мобайле отступы адаптируются
            автоматически.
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
