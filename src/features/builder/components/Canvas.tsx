// import { useBuilderStore } from '../store/builderStore';
// import { CoverBlockView } from '../blocks/cover/CoverBlockView';
// import styles from './Canvas.module.css';

// export function Canvas() {
//   const blocks = useBuilderStore((s) => s.blocks);
//   const addCover = useBuilderStore((s) => s.addCover);


//   if (blocks.length === 0) {
//     return (
//       <div className={styles.empty}>
//         <button onClick={addCover}>Добавить блок «Обложка»</button>
//       </div>
//     );
//   }

//   return (
//     <>
//       {blocks.map((block, i) => (
//         <CoverBlockView key={block.id} block={block} index={i} total={blocks.length} />
//       ))}
//     </>
//   );
// }

import { Fragment } from 'react';
import { useBuilderStore } from '../store/builderStore';
import { CoverBlockView } from '../blocks/cover/CoverBlockView';
import { DropSlot } from './DropSlot';
import styles from './Canvas.module.css';

export function Canvas() {
  const blocks = useBuilderStore((s) => s.blocks);
  const addBlock = useBuilderStore((s) => s.addBlock);

  if (blocks.length === 0) {
    return (
      <div className={styles.empty}>
        <DropSlot index={0} />
        <button onClick={() => addBlock('cover')}>Добавить блок «Обложка»</button>
      </div>
    );
  }

  return (
    <>
      {blocks.map((block, i) => (
        <Fragment key={block.id}>
          <DropSlot index={i} />
          <CoverBlockView block={block} index={i} total={blocks.length} />
        </Fragment>
      ))}
      <DropSlot index={blocks.length} />
    </>
  );
}

// export function Canvas() {
//   const blocks = useBuilderStore((s) => s.blocks);
//   const addBlock = useBuilderStore((s) => s.addBlock);

//   return (
//     <div className={styles.editor}>
//       <main className={styles.canvas}>
//         {blocks.length === 0 ? (
//           <div className={styles.empty}>
//             <DropSlot index={0} />
//             <button onClick={() => addBlock('cover')}>Добавить блок «Обложка»</button>
//           </div>
//         ) : (
//           <>
//             {blocks.map((block, i) => (
//               <Fragment key={block.id}>
//                 <DropSlot index={i} />
//                 <CoverBlockView block={block} index={i} total={blocks.length} />
//               </Fragment>
//             ))}
//             <DropSlot index={blocks.length} />
//           </>
//         )}
//       </main>
//     </div>
//   );
// }