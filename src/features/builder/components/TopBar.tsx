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
import type { LandingKind } from '../../landings/types';
import {
  DEVICE_WIDTHS,
  MAX_ZOOM,
  MIN_ZOOM,
  useBuilderStore,
  type DeviceMode,
} from '../store/builderStore';
import styles from './TopBar.module.css';

const DEVICE_OPTIONS: { mode: DeviceMode; label: string; Icon: typeof Monitor }[] = [
  { mode: 'desktop', label: 'Десктоп', Icon: Monitor },
  { mode: 'tablet', label: 'Планшет', Icon: Tablet },
  { mode: 'mobile', label: 'Мобильный', Icon: Smartphone },
];

function TopBarExportModal({
  kind,
  title,
  onClose,
}: {
  kind: LandingKind;
  title: string;
  onClose: () => void;
}) {
  const blocks = useBuilderStore((s) => s.blocks);
  const siteStyle = useBuilderStore((s) => s.siteStyle);

  return (
    <ExportCodeModal
      landing={{ kind, title, blocks, siteStyle }}
      onClose={onClose}
    />
  );
}

export function TopBar() {
  const canUndo = useBuilderStore((s) => s.past.length > 0);
  const canRedo = useBuilderStore((s) => s.future.length > 0);
  const siteStyleOpen = useBuilderStore((s) => s.siteStyleOpen);
  const device = useBuilderStore((s) => s.device);
  const zoom = useBuilderStore((s) => s.zoom);
  const {
    undo,
    redo,
    setDevice,
    zoomIn,
    zoomOut,
    resetZoom,
    setPreview,
    toggleSiteStyleOpen,
  } = useBuilderStore.getState();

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

          {DEVICE_OPTIONS.map(({ mode, label, Icon }) => {
            const isActive = device === mode;
            return (
              <button
                key={mode}
                type="button"
                className={`${styles.iconBtn} ${styles.interactiveBtn} ${isActive ? styles.activeDevice : ''}`}
                title={`${label} (${DEVICE_WIDTHS[mode]} px)`}
                aria-label={label}
                aria-pressed={isActive}
                onClick={() => setDevice(mode)}
              >
                <Icon size={16} />
              </button>
            );
          })}

          <div className={styles.zoom}>
            <button
              type="button"
              className={styles.zoomBtn}
              title="Уменьшить масштаб"
              aria-label="Уменьшить масштаб"
              disabled={zoom <= MIN_ZOOM}
              onClick={zoomOut}
            >
              <Minus size={13} />
            </button>
            <button
              type="button"
              className={styles.zoomValue}
              title={zoom === 100 ? 'Подогнать масштаб (100%)' : 'Масштаб 100%'}
              aria-label={`Масштаб ${zoom}%`}
              onClick={resetZoom}
            >
              {zoom}%
            </button>
            <button
              type="button"
              className={styles.zoomBtn}
              title="Увеличить масштаб"
              aria-label="Увеличить масштаб"
              disabled={zoom >= MAX_ZOOM}
              onClick={zoomIn}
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
          <button
            type="button"
            className={`${styles.btn} ${styles.interactiveBtn}`}
            title="Собрать и открыть превью лендинга"
            onClick={() => setPreview(true)}
          >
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
        <TopBarExportModal
          kind={activeLanding.kind}
          title={activeLanding.title}
          onClose={() => setIsExportOpen(false)}
        />
      )}
    </>
  );
}
