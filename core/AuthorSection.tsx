import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import type {
  AuthorAchievement,
  AuthorBlock,
  AuthorElementId,
  AuthorTextId,
  SiteStyle,
} from './types';
import './author.css';

export type AuthorAchievementField = 'value' | 'label';

export interface AuthorSlots {
  renderText?: (id: AuthorTextId, className: string) => ReactNode;
  renderAchievementField?: (
    item: AuthorAchievement,
    field: AuthorAchievementField,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: AuthorElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends AuthorSlots {
  block: AuthorBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function AuthorSection({
  block,
  renderText,
  renderAchievementField,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: AuthorTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const achievementField =
    renderAchievementField ??
    ((item: AuthorAchievement, field: AuthorAchievementField, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: AuthorElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="ax-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="ax-item-box"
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
  const customAccentFg = customAccent ? getContrastColor(customAccent) : '';
  const sectionStyle: CSSProperties | undefined =
    Object.keys(baseVars).length > 0 || customAccent
      ? ({
          ...baseVars,
          ...(customAccent
            ? {
                '--ax-accent-override': customAccent,
                '--ax-accent-fg-override': customAccentFg,
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showEyebrow = editorMode || stripHtmlText(block.content.eyebrow).length > 0;
  const showRole = editorMode || stripHtmlText(block.content.role).length > 0;
  const showBio = editorMode || stripHtmlText(block.content.bio).length > 0;
  const showButton = stripHtmlText(block.content.buttonText).length > 0;
  const altText = stripHtmlText(block.content.name) || 'фото';

  const mediaNode = (
    <div className="ax-media" data-site-rect>
      {block.image ? (
        <img className="ax-img" src={block.image} alt={altText} />
      ) : (
        <div className="ax-ph">
          <span className="ax-ph-badge">фото</span>
        </div>
      )}
    </div>
  );

  const buttonNode = editorMode ? (
    <div className="ax-btn cv-btn" role="button" tabIndex={0}>
      {text('buttonText', 'ax-btn-text')}
    </div>
  ) : (
    <button type="button" className="ax-btn cv-btn">
      {text('buttonText', 'ax-btn-text')}
    </button>
  );

  return (
    <section
      className="ax-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="author"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="ax-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="ax-wrap">
        <div className="ax-inner">
          <div className="ax-grid">
            <div className="ax-media-col">
              {slot('media', mediaNode, {
                fullWidth: block.layout !== 'center',
                lockAspectRatio: true,
              })}
            </div>

            <div className="ax-text-col">
              {showEyebrow && slot('eyebrow', text('eyebrow', 'ax-eyebrow'))}
              {slot('name', text('name', 'ax-name'), { fullWidth: true })}
              {showRole && slot('role', text('role', 'ax-role'), { fullWidth: true })}
              {showBio && slot('bio', text('bio', 'ax-bio'), { fullWidth: true })}

              {block.achievements.length > 0 &&
                slot(
                  'achievements',
                  <div className="ax-ach">
                    {block.achievements.map((item) => (
                      <div key={item.id} className="ax-ach-item">
                        {achievementField(item, 'value', 'ax-ach-val')}
                        {achievementField(item, 'label', 'ax-ach-label')}
                      </div>
                    ))}
                  </div>,
                  { fullWidth: true },
                )}

              {showButton && slot('button', buttonNode)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
