import type { CSSProperties, ReactNode } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Cpu,
  EyeOff,
  Flame,
  Globe,
  GraduationCap,
  Heart,
  Layers,
  Lightbulb,
  Mail,
  MessageCircle,
  Phone,
  Rocket,
  Shield,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  CardsGridBlock,
  CardsGridElementId,
  CardsGridItem,
  CardsGridTextId,
  SiteStyle,
} from './types';
import './cardsGrid.css';

const ICON_MAP: Record<string, LucideIcon> = {
  bolt: Zap,
  zap: Zap,
  flash: Zap,
  lightning: Zap,
  shield: Shield,
  guarantee: Shield,
  security: Shield,
  briefcase: Briefcase,
  bag: Briefcase,
  portfolio: Briefcase,
  work: Briefcase,
  star: Star,
  favorite: Star,
  users: Users,
  team: Users,
  group: Users,
  people: Users,
  cap: GraduationCap,
  graduation: GraduationCap,
  edu: GraduationCap,
  study: GraduationCap,
  award: Award,
  medal: Award,
  trophy: Award,
  target: Target,
  goal: Target,
  sparkles: Sparkles,
  magic: Sparkles,
  ai: Sparkles,
  check: CheckCircle2,
  done: CheckCircle2,
  clock: Clock,
  time: Clock,
  heart: Heart,
  like: Heart,
  rocket: Rocket,
  launch: Rocket,
  book: BookOpen,
  code: Code2,
  dev: Code2,
  globe: Globe,
  world: Globe,
  layers: Layers,
  stack: Layers,
  message: MessageCircle,
  chat: MessageCircle,
  phone: Phone,
  call: Phone,
  mail: Mail,
  email: Mail,
  flame: Flame,
  fire: Flame,
  lightbulb: Lightbulb,
  idea: Lightbulb,
  compass: Compass,
  cpu: Cpu,
  chip: Cpu,
  chart: TrendingUp,
  trending: TrendingUp,
};

const FALLBACK_ICONS: readonly LucideIcon[] = [Zap, Shield, Briefcase, Star, Users, GraduationCap];

function resolveCardIcon(name: string, index: number): LucideIcon {
  const key = name.trim().toLowerCase();
  if (key && ICON_MAP[key]) return ICON_MAP[key];
  return FALLBACK_ICONS[index % FALLBACK_ICONS.length];
}

export type CardsGridItemField = 'title' | 'text';

export interface CardsGridSlots {
  renderText?: (id: CardsGridTextId, className: string) => ReactNode;
  renderItemField?: (
    item: CardsGridItem,
    field: CardsGridItemField,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: CardsGridElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends CardsGridSlots {
  block: CardsGridBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function CardsGridSection({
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
    ((id: CardsGridTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((item: CardsGridItem, field: CardsGridItemField, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: CardsGridElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="cg-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="cg-item-box"
            data-full={extra?.fullWidth ? 'true' : undefined}
            style={boxStyle}
          >
            {node}
          </div>
        </div>
      );
    });

  const baseVars = siteStyle
    ? (buildSiteStyleVars(siteStyle) as Record<string, string | number>)
    : {};
  const customAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';
  const sectionStyle: CSSProperties | undefined =
    Object.keys(baseVars).length > 0 || customAccent
      ? ({
          ...baseVars,
          ...(customAccent
            ? {
                '--cg-accent-override': customAccent,
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = stripHtmlText(block.content.subtitle).length > 0;
  const showHeader = showTitle || showSubtitle;
  const isImageLayout = block.layout === 'image';

  return (
    <section
      className="cg-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="cardsGrid"
      data-layout={block.layout}
      data-cols={block.columns}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="cg-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="cg-wrap">
        <div className="cg-inner">
          {showHeader && (
            <div className="cg-head">
              {showTitle && slot('title', text('title', 'cg-title'), { fullWidth: true })}
              {showSubtitle &&
                slot('subtitle', text('subtitle', 'cg-subtitle'), { fullWidth: true })}
            </div>
          )}

          {block.items.length > 0 &&
            slot(
              'grid',
              <div className="cg-grid">
                {block.items.map((item, idx) => {
                  const Icon = resolveCardIcon(item.icon, idx);
                  const altText = stripHtmlText(item.title) || 'картинка';
                  const showText = editorMode || stripHtmlText(item.text).length > 0;

                  if (isImageLayout) {
                    return (
                      <article key={item.id} className="cg-card" data-site-rect>
                        <div className="cg-media">
                          {item.image ? (
                            <img className="cg-img" src={item.image} alt={altText} />
                          ) : (
                            <div className="cg-ph">
                              <span className="cg-ph-badge">картинка</span>
                            </div>
                          )}
                        </div>
                        <div className="cg-card-body">
                          {itemField(item, 'title', 'cg-card-title')}
                          {showText && itemField(item, 'text', 'cg-card-text')}
                        </div>
                      </article>
                    );
                  }

                  return (
                    <article key={item.id} className="cg-card" data-site-rect>
                      <div className="cg-icon" aria-hidden="true">
                        <Icon size={24} strokeWidth={1.9} />
                      </div>
                      {itemField(item, 'title', 'cg-card-title')}
                      {showText && itemField(item, 'text', 'cg-card-text')}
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
