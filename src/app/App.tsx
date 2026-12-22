import { useEffect } from 'react';
import { BlockSettingsPanel } from '../features/builder/blocks/BlockSettingsPanel';
import { Canvas } from '../features/builder/components/Canvas';
import { TopBar } from '../features/builder/components/TopBar';
import { LeftSidebar } from '../features/builder/leftSidebar/LeftSidebar';
import { LandingPreview } from '../features/builder/preview/LandingPreview';
import { SiteStylePanel } from '../features/builder/siteStyle/SiteStylePanel';
import { useBuilderStore } from '../features/builder/store/builderStore';
import { MyLandingsScreen, useLandingsStore } from '../features/landings';
import styles from './app.module.css';

function PreviewOverlay() {
  const activeLandingTitle = useLandingsStore(
    (s) => s.landings.find((item) => item.id === s.activeLandingId)?.title ?? 'Лендинг',
  );
  const blocks = useBuilderStore((s) => s.blocks);
  const siteStyle = useBuilderStore((s) => s.siteStyle);
  const setPreview = useBuilderStore((s) => s.setPreview);

  return (
    <LandingPreview
      title={activeLandingTitle}
      blocks={blocks}
      siteStyle={siteStyle}
      onClose={() => setPreview(false)}
    />
  );
}

export default function App() {
  const activeLandingId = useLandingsStore((s) => s.activeLandingId);
  const siteStyleOpen = useBuilderStore((s) => s.siteStyleOpen);
  const preview = useBuilderStore((s) => s.preview);

  // Автоматический импорт при переходе по шаринг-ссылке (#import=LB1:...)
  useEffect(() => {
    const importFromHash = () => {
      const { hash, pathname, search } = window.location;
      if (!hash.includes('import=')) return;
      try {
        useLandingsStore.getState().importLandingFromCode(hash, true);
      } catch {
        // Игнорируем битый хэш, оставаясь на главной странице
      } finally {
        window.history.replaceState(null, '', `${pathname}${search}`);
      }
    };

    importFromHash();
    window.addEventListener('hashchange', importFromHash);
    return () => window.removeEventListener('hashchange', importFromHash);
  }, []);

  // Автосохранение блоков активного лендинга при любых правках в редакторе
  useEffect(() => {
    if (!activeLandingId) return;
    let timer: number | null = null;

    const unsubscribe = useBuilderStore.subscribe((state, prevState) => {
      if (state.blocks === prevState.blocks && state.siteStyle === prevState.siteStyle) return;
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = null;
        useLandingsStore
          .getState()
          .syncActiveLandingBlocks(state.blocks, state.siteStyle);
      }, 800);
    });

    return () => {
      if (timer !== null) {
        window.clearTimeout(timer);
        const { blocks, siteStyle } = useBuilderStore.getState();
        useLandingsStore.getState().syncActiveLandingBlocks(blocks, siteStyle);
      }
      unsubscribe();
    };
  }, [activeLandingId]);

  // Горячие клавиши Undo / Redo работают только внутри редактора лендинга
  useEffect(() => {
    if (!activeLandingId) return;

    const onKey = (e: KeyboardEvent) => {
      if (useBuilderStore.getState().preview) return;
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      const { undo, redo } = useBuilderStore.getState();
      if (e.code === 'KeyZ' && !e.shiftKey) undo();
      else if ((e.code === 'KeyZ' && e.shiftKey) || e.code === 'KeyY') redo();
      else return;
      e.preventDefault();
    };

    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [activeLandingId]);

  if (!activeLandingId) {
    return <MyLandingsScreen />;
  }

  return (
    <>
      <div className={styles.app} inert={preview || undefined}>
        <TopBar />
        <div className={styles.body}>
          <LeftSidebar />
          <main className={styles.stage}>
            <Canvas />
          </main>
          {siteStyleOpen ? <SiteStylePanel /> : <BlockSettingsPanel />}
        </div>
      </div>

      {preview && <PreviewOverlay />}
    </>
  );
}
