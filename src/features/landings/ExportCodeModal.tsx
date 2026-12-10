import { useEffect, useMemo, useState } from 'react';
import closeIcon from './assets/close.svg';
import copyWhiteIcon from './assets/copy-white.svg';
import { formatLandingExportJson } from './codec';
import styles from './landings.module.css';
import type { LandingRecord } from './types';

export interface ExportCodeModalProps {
  landing: Pick<LandingRecord, 'kind' | 'title' | 'blocks' | 'siteStyle'>;
  onClose: () => void;
  onCopied?: () => void;
}

export function ExportCodeModal({
  landing,
  onClose,
  onCopied,
}: ExportCodeModalProps) {
  const [copied, setCopied] = useState(false);

  const jsonCode = useMemo(
    () => formatLandingExportJson(landing),
    [landing],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonCode);
      setCopied(true);
      onCopied?.();
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt('Скопируйте JSON-код лендинга:', jsonCode);
    }
  };

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-landing-dialog-title"
      >
        <div className={styles.dialogHeader}>
          <div className={styles.dialogHeaderText}>
            <h2 id="export-landing-dialog-title" className={styles.dialogTitle}>
              Экспорт кода
            </h2>
            <p className={styles.dialogSubtitle}>
              Скопируйте код, чтобы перенести лендинг или сохранить резервную копию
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

        <pre className={styles.exportCodeBox}>{jsonCode}</pre>

        <div className={styles.dialogFooter}>
          <button type="button" className={styles.secondaryBtn} onClick={onClose}>
            Закрыть
          </button>
          <button
            type="button"
            className={styles.primaryBtn}
            onClick={() => void handleCopy()}
          >
            <span className={styles.iconSlot}>
              <img src={copyWhiteIcon} alt="" />
            </span>
            <span>{copied ? 'Скопировано!' : 'Копировать код'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
