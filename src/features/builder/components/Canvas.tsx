import { Fragment, useMemo } from 'react';
import { buildSiteStyleVars } from '../../../../core/siteStyle';
import { CoverBlockView } from '../blocks/cover/CoverBlockView';
import { useBuilderStore } from '../store/builderStore';
import styles from './Canvas.module.css';
import { DropSlot } from './DropSlot';

export function Canvas() {
  const blocks = useBuilderStore((s) => s.blocks);
  const siteStyle = useBuilderStore((s) => s.siteStyle);
  const addBlock = useBuilderStore((s) => s.addBlock);

  const siteVars = useMemo(() => buildSiteStyleVars(siteStyle), [siteStyle]);

  if (blocks.length === 0) {
    return (
      <div className={`${styles.siteRoot} ${styles.siteRootEmpty}`} style={siteVars} data-site-root>
        <div className={styles.empty}>
          <DropSlot index={0} />
          <button type="button" onClick={() => addBlock('cover')}>
            Добавить блок «Обложка»
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.siteRoot} style={siteVars} data-site-root>
      {blocks.map((block, i) => (
        <Fragment key={block.id}>
          <DropSlot index={i} />
          <CoverBlockView block={block} index={i} total={blocks.length} />
        </Fragment>
      ))}
      <DropSlot index={blocks.length} />
    </div>
  );
}
