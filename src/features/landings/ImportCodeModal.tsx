import { useEffect, useState } from 'react';
import { cx } from '../../../core/cx';
import closeIcon from './assets/close.svg';
import styles from './landings.module.css';

export type ImportTargetMode = 'new' | 'append';

export interface ImportCodeModalProps {
  canAppendToCurrent?: boolean;
  onClose: () => void;
  onImport: (rawCode: string, target: ImportTargetMode) => void;
}

const IMPORT_PLACEHOLDER =
  'Вставьте сюда код, например:\n{"app":"lp-editor","blocks":[…]}';

export function ImportCodeModal({
  canAppendToCurrent = false,
  onClose,
  onImport,
}: ImportCodeModalProps) {
  const [code, setCode] = useState('');
  const [target, setTarget] = useState<ImportTargetMode>('new');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setError(null);
    try {
      onImport(code, canAppendToCurrent ? target : 'new');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Не удалось импортировать код. Проверьте формат JSON.',
      );
    }
  };

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="import-landing-dialog-title"
        onSubmit={handleSubmit}
      >
        <div className={styles.dialogHeader}>
          <div className={styles.dialogHeaderText}>
            <h2 id="import-landing-dialog-title" className={styles.dialogTitle}>
              Импорт кодом
            </h2>
            <p className={styles.dialogSubtitle}>
              Вставьте код лендинга или отдельного блока (JSON)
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

        <div className={styles.fieldGroup}>
          <textarea
            id="landing-import-textarea"
            className={styles.importTextarea}
            value={code}
            autoFocus
            placeholder={IMPORT_PLACEHOLDER}
            onChange={(e) => {
              setCode(e.target.value);
              if (error) setError(null);
            }}
          />
          {error && <p className={styles.errorText}>{error}</p>}
        </div>

        <div className={styles.importTargetGroup}>
          <span className={styles.importTargetLabel}>Куда загрузить</span>
          <div className={styles.segmentedControl} role="radiogroup" aria-label="Куда загрузить">
            <button
              type="button"
              role="radio"
              aria-checked={target === 'new'}
              className={cx(
                styles.segmentedBtn,
                target === 'new' && styles.segmentedBtnActive,
              )}
              onClick={() => setTarget('new')}
            >
              Новый лендинг
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={target === 'append'}
              disabled={!canAppendToCurrent}
              className={cx(
                styles.segmentedBtn,
                target === 'append' && styles.segmentedBtnActive,
              )}
              onClick={() => setTarget('append')}
            >
              Добавить в текущий
            </button>
          </div>
        </div>

        <div className={styles.dialogFooter}>
          <button type="button" className={styles.secondaryBtn} onClick={onClose}>
            Отмена
          </button>
          <button
            type="submit"
            className={styles.primaryBtn}
            disabled={!code.trim()}
          >
            Загрузить
          </button>
        </div>
      </form>
    </div>
  );
}
