import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { CATALOG, type BlockType } from './catalog';
import { startDrag, endDrag } from '../dnd/dnd';
import { useBuilderStore } from '../store/builderStore';
import styles from './LeftSidebar.module.css';

const ENABLED_BLOCK_TYPES: ReadonlySet<BlockType> = new Set([
  'cover',
  'fullImage',
  'leadForm',
  'pricing',
  'cta',
  'carousel',
  'grid',
  'platform',
  'stats',
  'merits',
  'steps',
  'teachers',
  'heading',
  'features',
  'courses',
  'reviews',
  'locations',
  'contacts',
  'faq',
  'media',
  'image',
  'menu',
  'textCols',
  'gallery',
  'video',
  'timer',
  'pricingTable',
  'logos',
  'map',
  'divider',
  'popup',
  'textPhoto',
  'zigzag',
  'cardsGrid',
  'tabs',
  'checklist',
  'audience',
  'author',
  'schedule',
  'beforeAfter',
  'bonuses',
  'certificate',
  'subscribe',
  'marquee',
  'files',
  'table',
  'html',
  'quiz',
  'calculator',
  'groups',
  'videoReviews',
  'ratings',
  'guarantee',
  'promo',
  'salaries',
  'roadmap',
  'articles',
  'promoBar',
  'anchorMenu',
  'floatingButton',
  'footer',
]);

export function BlocksTab() {
  const addBlock = useBuilderStore((s) => s.addBlock);
  const [query, setQuery] = useState('');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const map = new Map<string, typeof CATALOG>();
    for (const item of CATALOG) {
      if (q && !`${item.title} ${item.hint}`.toLowerCase().includes(q)) continue;
      map.set(item.category, [...(map.get(item.category) ?? []), item]);
    }
    return [...map.entries()];
  }, [query]);

  return (
    <>
      <label className={styles.search}>
        <Search size={15} />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Найти блок..." />
      </label>

      {groups.length === 0 && <p className={styles.empty}>Ничего не найдено</p>}

      {groups.map(([category, items]) => (
        <section key={category} className={styles.group}>
          <button
            className={styles.groupHead}
            onClick={() => setCollapsed((c) => ({ ...c, [category]: !c[category] }))}
          >
            {category}
            <ChevronDown size={14} data-collapsed={collapsed[category] ? 'true' : undefined} />
          </button>

          {!collapsed[category] && (
            <div className={styles.grid}>
              {items.map(({ type, title, hint, icon: Icon }) => {
                const isDisabled = !ENABLED_BLOCK_TYPES.has(type);
                return (
                  <div
                    key={type}
                    className={styles.card}
                    data-disabled={isDisabled ? 'true' : undefined}
                    aria-disabled={isDisabled || undefined}
                    draggable={!isDisabled}
                    tabIndex={isDisabled ? -1 : 0}
                    onDragStart={isDisabled ? undefined : (e) => startDrag(e, { kind: 'new', type })}
                    onDragEnd={isDisabled ? undefined : endDrag}
                    onClick={isDisabled ? undefined : () => addBlock(type)}
                    onKeyDown={isDisabled ? undefined : (e) => e.key === 'Enter' && addBlock(type)}
                  >
                    <div className={styles.preview}><Icon size={20} /></div>
                    <b>{title}</b>
                    <span>{hint}</span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      ))}
    </>
  );
}