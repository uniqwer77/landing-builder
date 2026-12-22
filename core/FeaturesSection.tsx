import type { CSSProperties, ReactNode } from 'react';
import {
  Award,
  Briefcase,
  EyeOff,
  GraduationCap,
  Shield,
  Sparkles,
  Star,
  Target,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import type {
  FeaturesBlock,
  FeaturesElementId,
  FeaturesItem,
  FeaturesTextId,
  SiteStyle,
} from './types';
import './features.css';

const FEATURE_ICONS: readonly LucideIcon[] = [
  Zap,
  GraduationCap,
  Briefcase,
  Shield,
  Award,
  Star,
  Target,
  Sparkles,
];

export interface FeaturesSlots {
  renderText?: (id: FeaturesTextId, className: string) => ReactNode;
  renderItemField?: (
    item: FeaturesItem,
    field: 'title' | 'description',
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: FeaturesElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends FeaturesSlots {
  block: FeaturesBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

function formatItemNumber(index: number): string {
  return String(index + 1).padStart(2, '0');
}

export function FeaturesSection({
  block,
  renderText,
  renderItemField,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: FeaturesTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((item: FeaturesItem, field: 'title' | 'description', className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: FeaturesElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
      const o = block.offsets[id];
      const s = block.sizes[id];
      const boxStyle: CSSProperties | undefined =
        o || s
          ? {
              ...(o ? { transform: `translate(${o.x}px, ${o.y}px)` } : {}),
              ...(s ? { width: `${s.width}px`, height: `${s.height}px` } : {}),
            }
          : undefined;
      return (
        <div className="ft-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="ft-item-box"
            data-full={extra?.fullWidth ? 'true' : undefined}
            style={boxStyle}
          >
            {node}
          </div>
        </div>
      );
    });

  const sectionStyle: CSSProperties | undefined = siteStyle
    ? (buildSiteStyleVars(siteStyle) as CSSProperties)
    : undefined;

  const showEyebrow = editorMode || stripHtmlText(block.content.eyebrow).length > 0;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;
  const effectiveLayout = block.layout === 'dark' ? 'cards4' : block.layout;
  const effectiveTheme = block.theme ?? (block.layout === 'dark' ? 'dark' : 'auto');
  const isNumbered = effectiveLayout === 'numbered';

  return (
    <section
      className="ft-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="features"
      data-layout={effectiveLayout}
      data-theme={effectiveTheme}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="ft-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="ft-wrap">
        <div className="ft-inner">
          <div className="ft-head">
            {showEyebrow && slot('eyebrow', text('eyebrow', 'ft-eyebrow'))}
            {slot('title', text('title', 'ft-title'))}
            {showSubtitle && slot('subtitle', text('subtitle', 'ft-subtitle'))}
          </div>

          {slot(
            'grid',
            <div className="ft-grid">
              {block.items.map((item, idx) => {
                const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
                const showDesc = editorMode || stripHtmlText(item.description).length > 0;
                return (
                  <article key={item.id} className="ft-card">
                    {isNumbered ? (
                      <div className="ft-num" aria-hidden="true">
                        {formatItemNumber(idx)}
                      </div>
                    ) : (
                      <div className="ft-icon" aria-hidden="true">
                        <Icon size={24} strokeWidth={1.9} />
                      </div>
                    )}
                    <div className="ft-body">
                      {itemField(item, 'title', 'ft-card-title')}
                      {showDesc && itemField(item, 'description', 'ft-card-desc')}
                    </div>
                  </article>
                );
              })}
            </div>,
            { fullWidth: true },
          )}
        </div>
      </div>
    </section>
  );
}
