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
import { useBuilderStore } from '../store/builderStore';
import styles from './TopBar.module.css';

export function TopBar() {
  const canUndo = useBuilderStore((s) => s.past.length > 0);
  const canRedo = useBuilderStore((s) => s.future.length > 0);
  const { undo, redo } = useBuilderStore.getState();

  return (
    <header
      className={styles.bar}
      onMouseDown={(e) => e.preventDefault()}
    >
      <div className={styles.left}>
        <button type="button" className={styles.btn} disabled>
          <ChevronLeft size={16} />
          <span>Лендинги</span>
        </button>

        <div className={styles.titleGroup}>
          <span className={styles.title}>Курс «Дизайн интерфейсов»</span>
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
        <button type="button" className={styles.btn} disabled>
          Стиль
        </button>
        <button
          type="button"
          className={styles.rightIconBtn}
          aria-label="Ссылка"
          disabled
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
  );
}
