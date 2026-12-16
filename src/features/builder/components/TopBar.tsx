import { useState } from 'react';
import {
  ChevronLeft,
  Eye,
  Link,
  Minus,
  Monitor,
  Plus,
  Redo2,
  Smartphone,
  Tablet,
  Undo2,
} from 'lucide-react';
import { ExportCodeModal, useLandingsStore } from '../../landings';
import { useBuilderStore } from '../store/builderStore';
import styles from './TopBar.module.css';

export function TopBar() {
  const canUndo = useBuilderStore((s) => s.past.length > 0);
  const canRedo = useBuilderStore((s) => s.future.length > 0);
  const blocks = useBuilderStore((s) => s.blocks);
  const siteStyle = useBuilderStore((s) => s.siteStyle);
  const siteStyleOpen = useBuilderStore((s) => s.siteStyleOpen);
  const { undo, redo, toggleSiteStyleOpen } = useBuilderStore.getState();

  const activeLanding = useLandingsStore((s) =>
    s.landings.find((item) => item.id === s.activeLandingId),
  );
  const closeLanding = useLandingsStore((s) => s.closeLanding);
  const renameLanding = useLandingsStore((s) => s.renameLanding);

  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState('');
  const [isExportOpen, setIsExportOpen] = useState(false);

  const startTitleEdit = () => {
    if (!activeLanding) return;
    setTitleDraft(activeLanding.title);
    setIsEditingTitle(true);
  };

  const commitTitleEdit = () => {
    if (activeLanding && titleDraft.trim()) {
      renameLanding(activeLanding.id, titleDraft);
    }
    setIsEditingTitle(false);
  };

  return (
    <>
      <header
        className={styles.bar}
        onMouseDown={(e) => {
          if ((e.target as HTMLElement).tagName !== 'INPUT') {
            if (isEditingTitle) {
              commitTitleEdit();
            }
            e.preventDefault();
          }
        }}
      >
        <div className={styles.left}>
          <button
            type="button"
            className={`${styles.btn} ${styles.interactiveBtn}`}
            onClick={closeLanding}
          >
            <ChevronLeft size={16} />
            <span>Лендинги</span>
          </button>

          <div className={styles.titleGroup}>
            {isEditingTitle ? (
              <input
                type="text"
                className={styles.titleInput}
                value={titleDraft}
                autoFocus
                onChange={(e) => setTitleDraft(e.target.value)}
                onBlur={commitTitleEdit}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') commitTitleEdit();
                  if (e.key === 'Escape') setIsEditingTitle(false);
                }}
              />
            ) : (
              <button
                type="button"
                className={styles.titleButton}
                title="Нажмите, чтобы переименовать"
                onClick={startTitleEdit}
              >
                {activeLanding?.title ?? 'Курс «Дизайн интерфейсов»'}
              </button>
            )}
            <span className={styles.status}>· Сохранено</span>
          </div>
        </div>

        <div className={styles.center}>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.historyBtn}`}
            title="Назад (Ctrl+Z)"
            aria-label="Назад"
            disabled={!canUndo}
            onClick={undo}
          >
            <Undo2 size={16} />
          </button>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.historyBtn}`}
            title="Вперёд (Ctrl+Shift+Z)"
            aria-label="Вперёд"
            disabled={!canRedo}
            onClick={redo}
          >
            <Redo2 size={16} />
          </button>

          <button
            type="button"
            className={`${styles.iconBtn} ${styles.activeDevice}`}
            aria-label="Десктоп"
            aria-pressed="true"
            disabled
          >
            <Monitor size={16} />
          </button>
          <button
            type="button"
            className={styles.iconBtn}
            aria-label="Планшет"
            disabled
          >
            <Tablet size={16} />
          </button>
          <button
            type="button"
            className={styles.iconBtn}
            aria-label="Мобильный"
            disabled
          >
            <Smartphone size={16} />
          </button>

          <div className={styles.zoom}>
            <button
              type="button"
              className={styles.zoomBtn}
              aria-label="Уменьшить масштаб"
              disabled
            >
              <Minus size={13} />
            </button>
            <span className={styles.zoomValue}>80%</span>
            <button
              type="button"
              className={styles.zoomBtn}
              aria-label="Увеличить масштаб"
              disabled
            >
              <Plus size={13} />
            </button>
          </div>
        </div>

        <div className={styles.right}>
          <button
            type="button"
            className={`${styles.btn} ${styles.interactiveBtn} ${siteStyleOpen ? styles.activeBtn : ''}`}
            aria-pressed={siteStyleOpen}
            onClick={toggleSiteStyleOpen}
          >
            Стиль
          </button>
          <button
            type="button"
            className={`${styles.rightIconBtn} ${styles.interactiveBtn}`}
            aria-label="Экспорт кода"
            title="Экспорт кода"
            onClick={() => setIsExportOpen(true)}
          >
            <Link size={17} />
          </button>
          <button type="button" className={styles.btn} disabled>
            <Eye size={17} />
            <span>Превью</span>
          </button>
          <button
            type="button"
            className={`${styles.btn} ${styles.primary}`}
            disabled
          >
            Опубликовать
          </button>
        </div>
      </header>

      {isExportOpen && activeLanding && (
        <ExportCodeModal
          landing={{
            kind: activeLanding.kind,
            title: activeLanding.title,
            blocks,
            siteStyle,
          }}
          onClose={() => setIsExportOpen(false)}
        />
      )}
    </>
  );
}
