import { useEffect, useState } from 'react';
import { cx } from '../../../core/cx';
import closeIcon from './assets/close.svg';
import styles from './landings.module.css';
import { getLandingTypeOption, LANDING_TYPE_OPTIONS } from './mockLandings';
import type { LandingKind } from './types';

export interface NewLandingModalProps {
  initialKind?: LandingKind;
  initialTitle?: string;
  onClose?: () => void;
  onCreate?: (payload: { kind: LandingKind; title: string }) => void;
}

export function NewLandingModal({
  initialKind = 'course',
  initialTitle = 'Курс «Дизайн интерфейсов»',
  onClose,
  onCreate,
}: NewLandingModalProps) {
  const [selectedKind, setSelectedKind] = useState<LandingKind>(initialKind);
  const [title, setTitle] = useState(initialTitle);
  const [hasCustomTitle, setHasCustomTitle] = useState(false);

  const activeOption = getLandingTypeOption(selectedKind);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleSelectKind = (kind: LandingKind) => {
    setSelectedKind(kind);
    if (!hasCustomTitle) {
      setTitle(getLandingTypeOption(kind).defaultTitle);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim() || activeOption.defaultTitle;
    onCreate?.({ kind: selectedKind, title: trimmed });
  };

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <form
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-landing-dialog-title"
        onSubmit={handleSubmit}
      >
        <div className={styles.dialogHeader}>
          <div className={styles.dialogHeaderText}>
            <h2 id="new-landing-dialog-title" className={styles.dialogTitle}>
              Новый лендинг
            </h2>
            <p className={styles.dialogSubtitle}>
              Выберите тип — мы соберём подходящий набор блоков
            </p>
          </div>

          <button
            type="button"
            className={styles.closeBtn}
            aria-label="Закрыть"
            onClick={onClose}
          >
            <img src={closeIcon} alt="" />
          </button>
        </div>

        <div className={styles.typeGrid} role="radiogroup" aria-label="Тип лендинга">
          {LANDING_TYPE_OPTIONS.map((option) => {
            const isSelected = option.kind === selectedKind;
            return (
              <button
                key={option.kind}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={cx(
                  styles.typeOption,
                  isSelected && styles.typeOptionSelected,
                )}
                onClick={() => handleSelectKind(option.kind)}
              >
                <span
                  className={styles.typeIconBox}
                  style={{ backgroundColor: option.accentColor }}
                >
                  <img src={option.dialogIcon} alt="" />
                </span>
                <p className={styles.typeOptionTitle}>{option.label}</p>
                <p className={styles.typeOptionDesc}>{option.description}</p>
              </button>
            );
          })}
        </div>

        <label className={styles.fieldGroup}>
          <span className={styles.fieldLabel}>Название лендинга</span>
          <input
            type="text"
            className={styles.fieldInput}
            value={title}
            autoFocus
            onChange={(e) => {
              setTitle(e.target.value);
              setHasCustomTitle(true);
            }}
          />
        </label>

        <div className={styles.dialogFooter}>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={onClose}
          >
            Отмена
          </button>
          <button type="submit" className={styles.primaryBtn}>
            <span className={styles.iconSlot}>
              <img src={activeOption.submitIcon} alt="" />
            </span>
            <span>{`Создать «${activeOption.label}»`}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
