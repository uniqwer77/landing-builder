import { useBuilderStore } from '../store/builderStore';
import { CoverBlockView } from '../blocks/cover/CoverBlockView';
import styles from './Canvas.module.css';

export function Canvas() {
  const blocks = useBuilderStore((s) => s.blocks);
  const addCover = useBuilderStore((s) => s.addCover);


  if (blocks.length === 0) {
    return (
      <div className={styles.empty}>
        <button onClick={addCover}>Добавить блок «Обложка»</button>
      </div>
    );
  }

  return (
    <>
      {blocks.map((block, i) => (
        <CoverBlockView key={block.id} block={block} index={i} total={blocks.length} />
      ))}
    </>
  );
}
