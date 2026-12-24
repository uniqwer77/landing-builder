import type { CSSProperties, ReactNode } from 'react';
import { EyeOff, MessageCircle, MessageSquare, Phone, Send } from 'lucide-react';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import { FLOATING_BUTTON_DEFAULT_LABELS } from './floatingButtonDefaults';
import type {
  FloatingButtonBlock,
  FloatingButtonChannel,
  FloatingButtonElementId,
  SiteStyle,
} from './types';
import './floatingButton.css';

export interface FloatingButtonSlots {
  renderElement?: (
    id: FloatingButtonElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends FloatingButtonSlots {
  block: FloatingButtonBlock;
}

function ChannelIcon({ channel, size = 22 }: { channel: FloatingButtonChannel; size?: number }) {
  switch (channel) {
    case 'whatsapp':
      return <MessageCircle size={size} strokeWidth={1.9} />;
    case 'max':
      return <MessageSquare size={size} strokeWidth={1.9} />;
    case 'phone':
      return <Phone size={size} strokeWidth={1.9} />;
    case 'telegram':
    default:
      return <Send size={size} strokeWidth={1.9} />;
  }
}

export function FloatingButtonSection({
  block,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const slot =
    renderElement ??
    ((id: FloatingButtonElementId, node: ReactNode) => {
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
        <div className="fb-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div className="fb-item-box" style={boxStyle}>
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
                '--fb-accent-override': customAccent,
                '--fb-accent-override-fg': getContrastColor(customAccent),
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const displayLabel =
    block.label.trim() || FLOATING_BUTTON_DEFAULT_LABELS[block.channel] || 'Связаться';
  const rawUrl = block.url.trim();
  const href = rawUrl || '#';
  const isExternal = /^https?:\/\//i.test(rawUrl);
  const positionWord = block.position === 'left' ? 'слева' : 'справа';

  const buttonInner = (
    <>
      <span className="fb-icon" aria-hidden="true">
        <ChannelIcon channel={block.channel} size={22} />
      </span>
      {!block.iconOnly && <span className="fb-label">{displayLabel}</span>}
    </>
  );

  if (!editorMode) {
    return (
      <section
        className="fb-block fb-block-fixed"
        data-block-id={block.id}
        data-block-type="floatingButton"
        data-channel={block.channel}
        data-position={block.position}
        data-icon-only={block.iconOnly ? 'true' : 'false'}
        data-theme={block.theme ?? 'auto'}
        data-spacing={block.spacing}
        data-width={block.contentWidth}
        data-hidden={block.hidden ? 'true' : undefined}
        style={sectionStyle}
      >
        <a
          className="fb-fab"
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          aria-label={displayLabel}
          title={block.iconOnly ? displayLabel : undefined}
        >
          {buttonInner}
        </a>
      </section>
    );
  }

  return (
    <section
      className="fb-block fb-block-editor"
      data-block-id={block.id}
      data-block-type="floatingButton"
      data-channel={block.channel}
      data-position={block.position}
      data-icon-only={block.iconOnly ? 'true' : 'false'}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <div className="fb-hidden-badge">
          <EyeOff size={12} />
          Скрыт
        </div>
      )}

      <div className="fb-ed-shell">
        <div className="fb-ed-inner">
          <div className="fb-ed-btn-wrap">
            {slot(
              'button',
              <span className="fb-fab fb-fab-preview" aria-label={displayLabel}>
                {buttonInner}
              </span>,
            )}
          </div>

          <div className="fb-ed-info">
            <h4 className="fb-ed-title">
              <Send size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>Плавающая кнопка</span>
            </h4>
            <p className="fb-ed-desc">
              Не занимает места на странице — в предпросмотре висит {positionWord} снизу поверх
              всего контента.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
