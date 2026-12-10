import { useEffect, useRef, useState } from 'react';
import { cx } from '../../../core/cx';
import copyIcon from './assets/copy.svg';
import cursorIcon from './assets/cursor.svg';
import layersIcon from './assets/layers.svg';
import linkIcon from './assets/link.svg';
import plusDarkIcon from './assets/plus-dark.svg';
import plusWhiteIcon from './assets/plus-white.svg';
import trashIcon from './assets/trash.svg';
import { ExportCodeModal } from './ExportCodeModal';
import { ImportCodeModal, type ImportTargetMode } from './ImportCodeModal';
import styles from './landings.module.css';
import {
  deriveLandingPreview,
  formatBlocksCount,
  formatLandingsCount,
  formatUpdatedAt,
  getLandingTypeOption,
} from './mockLandings';
import { NewLandingModal } from './NewLandingModal';
import { useLandingsStore } from './store/landingsStore';
import type { LandingKind, LandingRecord } from './types';

export interface MyLandingsScreenProps {
  defaultModalOpen?: boolean;
  onOpenLanding?: (landing: LandingRecord) => void;
}

interface ToastState {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function MyLandingsScreen({
  defaultModalOpen = false,
  onOpenLanding,
}: MyLandingsScreenProps) {
  const landings = useLandingsStore((s) => s.landings);
  const openLanding = useLandingsStore((s) => s.openLanding);
  const createLanding = useLandingsStore((s) => s.createLanding);
  const importLandingFromCode = useLandingsStore((s) => s.importLandingFromCode);
  const duplicateLanding = useLandingsStore((s) => s.duplicateLanding);
  const deleteLanding = useLandingsStore((s) => s.deleteLanding);
  const restoreDeletedLanding = useLandingsStore((s) => s.restoreDeletedLanding);
  const renameLanding = useLandingsStore((s) => s.renameLanding);

  const [activeModal, setActiveModal] = useState<'create' | 'import' | null>(
    defaultModalOpen ? 'create' : null,
  );
  const [exportLanding, setExportLanding] = useState<LandingRecord | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingDraft, setEditingDraft] = useState('');
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (next: ToastState) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(next);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 4500);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleOpen = (item: LandingRecord) => {
    openLanding(item.id);
    onOpenLanding?.(item);
  };

  const handleCreate = ({
    kind,
    title,
  }: {
    kind: LandingKind;
    title: string;
  }) => {
    const created = createLanding({ kind, title, openInBuilder: true });
    setActiveModal(null);
    onOpenLanding?.(created);
  };

  const handleImport = (rawCode: string, _target: ImportTargetMode) => {
    const imported = importLandingFromCode(rawCode, false);
    setActiveModal(null);
    showToast({
      message: `Лендинг «${imported.title}» загружен`,
      actionLabel: 'Открыть',
      onAction: () => {
        setToast(null);
        handleOpen(imported);
      },
    });
  };

  const handleDuplicate = (item: LandingRecord) => {
    const copy = duplicateLanding(item.id);
    if (!copy) return;
    showToast({
      message: `Создана копия «${copy.title}»`,
      actionLabel: 'Открыть',
      onAction: () => {
        setToast(null);
        handleOpen(copy);
      },
    });
  };

  const handleDelete = (item: LandingRecord) => {
    const removed = deleteLanding(item.id);
    if (!removed) return;
    showToast({
      message: `Лендинг «${removed.title}» удалён`,
      actionLabel: 'Вернуть',
      onAction: () => {
        restoreDeletedLanding();
        setToast(null);
      },
    });
  };

  const startInlineRename = (item: LandingRecord) => {
    setEditingId(item.id);
    setEditingDraft(item.title);
  };

  const commitInlineRename = (id: string) => {
    if (editingDraft.trim()) {
      renameLanding(id, editingDraft);
    }
    setEditingId(null);
  };

  const isAnyModalOpen = activeModal !== null || exportLanding !== null;

  const pageBody = (
    <>
      <header className={styles.header}>
        <div className={styles.logo}>
          <img src={layersIcon} alt="" />
        </div>

        <div className={styles.brandText}>
          <p className={styles.brandTitle}>Конструктор лендингов</p>
          <p className={styles.brandCount}>{formatLandingsCount(landings.length)}</p>
        </div>

        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={() => setActiveModal('import')}
          >
            <span className={styles.iconSlot}>
              <img src={linkIcon} alt="" />
            </span>
            <span>Импорт кодом</span>
          </button>

          <button
            type="button"
            className={styles.primaryBtn}
            onClick={() => setActiveModal('create')}
          >
            <span className={styles.iconSlot}>
              <img src={plusWhiteIcon} alt="" />
            </span>
            <span>Новый лендинг</span>
          </button>
        </div>
      </header>

      <div className={styles.scrollArea}>
        <main className={styles.content}>
          <div className={styles.pageHeading}>
            <h1 className={styles.pageTitle}>Мои лендинги</h1>
            <p className={styles.pageSubtitle}>
              Создавайте страницы о мероприятии, школе, группе курсов или отдельном
              курсе. Каждый лендинг — со своим набором блоков.
            </p>
          </div>

          <div className={styles.grid}>
            <button
              type="button"
              className={styles.createCard}
              onClick={() => setActiveModal('create')}
            >
              <span className={styles.createIconBox}>
                <img src={plusDarkIcon} alt="" />
              </span>
              <p className={styles.createTitle}>Создать лендинг</p>
              <p className={styles.createSubtitle}>Выберите тип и шаблон</p>
            </button>

            {landings.map((item) => {
              const typeOption = getLandingTypeOption(item.kind);
              const preview = deriveLandingPreview(item);
              const isEditing = editingId === item.id;

              return (
                <article key={item.id} className={styles.card}>
                  <div
                    className={styles.cardPreview}
                    onClick={() => handleOpen(item)}
                    title="Открыть в редакторе"
                  >
                    <div
                      className={styles.typeBadge}
                      style={{ backgroundColor: typeOption.accentColor }}
                    >
                      <span className={styles.iconSlot}>
                        <img src={typeOption.badgeIcon} alt="" />
                      </span>
                      <span className={styles.typeBadgeText}>
                        {typeOption.label}
                      </span>
                    </div>

                    <h2 className={styles.previewHeadline}>
                      <span>{preview.headlineLines[0]}</span>
                      {preview.headlineLines[1] && (
                        <span>{preview.headlineLines[1]}</span>
                      )}
                    </h2>

                    <p className={styles.previewSub}>{preview.subtitle}</p>

                    <span
                      className={styles.previewCta}
                      style={{ backgroundColor: typeOption.accentColor }}
                    >
                      {preview.ctaLabel}
                    </span>
                  </div>

                  <div className={styles.cardInfo}>
                    {isEditing ? (
                      <input
                        type="text"
                        className={styles.inlineTitleInput}
                        value={editingDraft}
                        autoFocus
                        onChange={(e) => setEditingDraft(e.target.value)}
                        onBlur={() => commitInlineRename(item.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') commitInlineRename(item.id);
                          if (e.key === 'Escape') setEditingId(null);
                        }}
                      />
                    ) : (
                      <h3
                        className={styles.cardTitle}
                        title="Двойной клик для переименования"
                        onDoubleClick={() => startInlineRename(item)}
                      >
                        {item.title}
                      </h3>
                    )}

                    <p className={styles.cardMeta}>
                      {`${formatBlocksCount(item.blocks.length)} · ${formatUpdatedAt(item.updatedAt)}`}
                    </p>
                  </div>

                  <div className={styles.cardActions}>
                    <button
                      type="button"
                      className={styles.openBtn}
                      onClick={() => handleOpen(item)}
                    >
                      <span className={styles.iconSlot}>
                        <img src={cursorIcon} alt="" />
                      </span>
                      <span>Открыть</span>
                    </button>

                    <button
                      type="button"
                      className={styles.iconActionBtn}
                      aria-label="Экспорт кода"
                      title="Экспорт кода"
                      onClick={() => setExportLanding(item)}
                    >
                      <img src={linkIcon} alt="" />
                    </button>

                    <button
                      type="button"
                      className={styles.iconActionBtn}
                      aria-label="Дублировать лендинг"
                      title="Дублировать лендинг"
                      onClick={() => handleDuplicate(item)}
                    >
                      <img src={copyIcon} alt="" />
                    </button>

                    <button
                      type="button"
                      className={cx(styles.iconActionBtn, styles.deleteActionBtn)}
                      aria-label="Удалить лендинг"
                      title="Удалить лендинг"
                      onClick={() => handleDelete(item)}
                    >
                      <img src={trashIcon} alt="" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </main>
      </div>
    </>
  );

  return (
    <div className={styles.screen}>
      {isAnyModalOpen ? (
        <div className={styles.backgroundDimmed} aria-hidden="true">
          {pageBody}
        </div>
      ) : (
        <div className={styles.pageLayer}>{pageBody}</div>
      )}

      {activeModal === 'create' && (
        <NewLandingModal
          onClose={() => setActiveModal(null)}
          onCreate={handleCreate}
        />
      )}

      {activeModal === 'import' && (
        <ImportCodeModal
          canAppendToCurrent={false}
          onClose={() => setActiveModal(null)}
          onImport={handleImport}
        />
      )}

      {exportLanding && (
        <ExportCodeModal
          landing={exportLanding}
          onClose={() => setExportLanding(null)}
          onCopied={() =>
            showToast({
              message: `Код лендинга «${exportLanding.title}» скопирован`,
            })
          }
        />
      )}

      {toast && (
        <div className={styles.toast} role="status" aria-live="polite">
          <span>{toast.message}</span>
          {toast.actionLabel && toast.onAction && (
            <button
              type="button"
              className={styles.toastAction}
              onClick={toast.onAction}
            >
              {toast.actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
