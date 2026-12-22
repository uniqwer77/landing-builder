import { GraduationCap, RotateCcw } from 'lucide-react';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import { RichField } from '../../editor/RichField';
import { Field, Section, Segmented, Switch } from '../../ui/controls';
import { COVER_PRESETS, findPreset } from './presets';
import { hasDeviceBoxOverrides } from '../../../../../core/responsive';
import type { Spacing, TextId, Theme } from '../../../../../core/types';
import styles from './CoverSettings.module.css';

const DEVICE_LABELS: Record<DeviceMode, string> = {
  desktop: 'Десктоп',
  tablet: 'Планшет',
  mobile: 'Мобильный',
};

export function CoverSettingsPanel() {
  const block = useBuilderStore((s) => s.blocks.find((b) => b.id === s.selectedBlockId));
  const device = useBuilderStore((s) => s.device);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const resetBlockBoxes = useBuilderStore((s) => s.resetBlockBoxes);

  if (!block || block.type !== 'cover') {
    return (
      <aside className={styles.panel}>
        <p className={styles.empty}>Выберите блок на холсте, чтобы изменить его настройки.</p>
      </aside>
    );
  }

  const active = findPreset(block);
  const field = (key: TextId) => (
    <RichField key={`${block.id}:${key}`} value={block.content[key]} onChange={(html) => updateContent(block.id, key, html)} />
  );

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.icon}><GraduationCap size={18} /></span>
        <div>
          <h2>Обложка</h2>
          <p>Двойной клик по тексту — правка, перетаскивание — положение</p>
        </div>
      </header>

      <Section title={`Вариации блока · ${COVER_PRESETS.length}`}>
        <div className={styles.presets}>
          {COVER_PRESETS.map((p, i) => (
            <button
              key={p.id}
              className={p.id === active?.id ? styles.presetOn : undefined}
              onClick={() => updateBlock(block.id, { layout: p.layout, theme: p.theme })}
            >
              <b>{i + 1}</b> {p.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Внешний вид">
        <Field label="Тема">
          <Segmented<Theme>
            value={block.theme ?? 'auto'}
            options={[
              { value: 'auto', label: 'Стиль сайта' },
              { value: 'light', label: 'Светлая' },
              { value: 'dark', label: 'Тёмная' },
            ]}
            onChange={(theme) => updateBlock(block.id, { theme })}
          />
        </Field>
        <Switch label="Изображение справа" checked={block.showImage} onChange={(showImage) => updateBlock(block.id, { showImage })} />
      </Section>

      <Section title="Содержание">
        <Field label="Надзаголовок">{field('eyebrow')}</Field>
        <Field label="Заголовок">{field('title')}</Field>
        <Field label="Подзаголовок">{field('subtitle')}</Field>
      </Section>

      <Section title="Кнопки">
        <Field label="Основная кнопка">{field('primaryButton')}</Field>
        <Field label="Вторая кнопка">{field('secondaryButton')}</Field>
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
        <button
          type="button"
          className={styles.reset}
          disabled={!hasDeviceBoxOverrides(block, device)}
          onClick={() => resetBlockBoxes(block.id, device)}
        >
          <RotateCcw size={14} /> Сбросить положение и размер ({DEVICE_LABELS[device]})
        </button>
      </Section>
    </aside>
  );
}
