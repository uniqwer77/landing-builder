import { useEffect, useState } from 'react';
import { ExternalLink, Loader2, X } from 'lucide-react';
import type { LandingBlock, SiteStyle } from '../../../../core/types';
import {
  simulateBackendLandingBuild,
  type LandingBuildResult,
} from './assembleLanding';
import styles from './LandingPreview.module.css';

interface LandingPreviewProps {
  title: string;
  blocks: LandingBlock[];
  siteStyle: SiteStyle;
  onClose: () => void;
}

export function LandingPreview({
  title,
  blocks,
  siteStyle,
  onClose,
}: LandingPreviewProps) {
  const [buildResult, setBuildResult] = useState<LandingBuildResult | null>(null);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let objectUrl: string | null = null;

    simulateBackendLandingBuild({ title, blocks, siteStyle }, controller.signal)
      .then((res) => {
        setBuildResult(res);
        objectUrl = URL.createObjectURL(
          new Blob([res.html], { type: 'text/html;charset=utf-8' }),
        );
        setBlobUrl(objectUrl);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        console.error('Ошибка сборки превью лендинга:', err);
      });

    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [title, blocks, siteStyle]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    const onMessage = (e: MessageEvent) => {
      if (
        e.data &&
        typeof e.data === 'object' &&
        (e.data as { type?: string }).type === 'lb:exit-preview'
      ) {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('message', onMessage);
    };
  }, [onClose]);

  return (
    <div className={styles.overlay} role="region" aria-label={`Превью: ${title}`}>
      <div className={styles.controls}>
        {blobUrl && (
          <a
            href={blobUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.openTabBtn}
            title="Открыть собранную страницу в новой вкладке"
            aria-label="Открыть собранную страницу в новой вкладке"
          >
            <ExternalLink size={15} />
          </a>
        )}
        <button
          type="button"
          className={styles.exitBtn}
          title="Вернуться в редактор (Esc)"
          onClick={onClose}
        >
          <X size={16} />
          <span>В редактор</span>
        </button>
      </div>

      {!buildResult ? (
        <div className={styles.buildingState} role="status" aria-live="polite">
          <div className={styles.buildingCard}>
            <Loader2 size={26} className={styles.spinner} />
            <p className={styles.buildingTitle}>Сборка лендинга…</p>
            <p className={styles.buildingSub}>Генерация HTML и стилей страницы</p>
          </div>
        </div>
      ) : (
        <iframe
          className={styles.frame}
          srcDoc={buildResult.html}
          title={title || 'Превью лендинга'}
        />
      )}
    </div>
  );
}
