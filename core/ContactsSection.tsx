import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, EyeOff, Phone } from 'lucide-react';
import { CONTACT_CHANNEL_BY_TYPE } from './contactsDefaults';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import type {
  ContactChannelType,
  ContactsBlock,
  ContactsElementId,
  ContactsItem,
  ContactsTextId,
  SiteStyle,
} from './types';
import './contacts.css';

export interface ContactsSlots {
  renderText?: (id: ContactsTextId, className: string) => ReactNode;
  renderElement?: (
    id: ContactsElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends ContactsSlots {
  block: ContactsBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

function sanitizeHref(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '#';
  if (/^(https?:\/\/|mailto:|tel:|#|\/)/i.test(trimmed)) {
    return trimmed;
  }
  return '#';
}

function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

function ChannelIcon({ channel, size = 22 }: { channel: ContactChannelType; size?: number }) {
  switch (channel) {
    case 'phone':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
        </svg>
      );
    case 'telegram':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.42 4.6a1.1 1.1 0 0 0-1.15-.16L2.88 11.4a1.05 1.05 0 0 0 .06 1.97l4.38 1.45 1.66 5.05a.9.9 0 0 0 1.5.36l2.44-2.4 4.55 3.35a1.1 1.1 0 0 0 1.72-.66l2.7-14.6a1.1 1.1 0 0 0-.47-1.32ZM9.45 14.95l8.36-6.28-6.44 7.5-.33 2.55-1.18-3.6-3.22-1.07 11.5-4.58-8.69 5.48Z" />
        </svg>
      );
    case 'max':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 3.5C7.03 3.5 3 7.2 3 11.77c0 2.13.88 4.07 2.32 5.54-.17 1.25-.67 2.45-1.26 3.17a.4.4 0 0 0 .35.65c1.73-.17 3.37-.78 4.54-1.45.96.24 1.98.37 3.05.37 4.97 0 9-3.7 9-8.28S16.97 3.5 12 3.5Zm3.85 11.2h-1.75v-3.52l-1.56 2.35h-1.08L9.9 11.18v3.52H8.15V8.9h1.7l2.15 3.22 2.15-3.22h1.7v5.8Z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 3a8.92 8.92 0 0 0-7.74 13.34L3 21l4.8-1.26A8.93 8.93 0 1 0 12.04 3Zm0 16.36a7.4 7.4 0 0 1-3.78-1.04l-.27-.16-2.85.75.76-2.78-.18-.28a7.42 7.42 0 1 1 6.32 3.51Zm4.07-5.56c-.22-.11-1.32-.65-1.52-.72-.2-.08-.35-.11-.5.11-.15.22-.57.72-.7.87-.13.15-.26.17-.48.06a6.06 6.06 0 0 1-1.79-1.1 6.72 6.72 0 0 1-1.24-1.54c-.13-.22-.01-.34.1-.45.1-.1.22-.26.33-.39.11-.13.15-.22.22-.37.08-.15.04-.28-.02-.39-.06-.11-.5-1.2-.68-1.65-.18-.43-.36-.37-.5-.38h-.43c-.15 0-.39.06-.59.28-.2.22-.78.76-.78 1.86s.8 2.16.91 2.31c.11.15 1.57 2.4 3.81 3.36.53.23.95.37 1.27.47.53.17 1.02.15 1.4.09.43-.06 1.32-.54 1.5-1.06.19-.52.19-.97.13-1.06-.05-.1-.2-.15-.43-.26Z" />
        </svg>
      );
    case 'vk':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.78 17.5c-5.47 0-8.59-3.75-8.72-10h2.74c.09 4.58 2.11 6.52 3.71 6.92V7.5h2.58v3.95c1.58-.17 3.24-1.97 3.8-3.95h2.58c-.43 2.44-2.23 4.24-3.51 4.98 1.28.6 3.33 2.17 4.11 5.02h-2.84c-.61-1.9-2.13-3.37-4.15-3.57v3.57h-.3Z" />
        </svg>
      );
    case 'email':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.4l8 5.2 8-5.2V7H4Zm16 10V9.77l-7.45 4.84a1 1 0 0 1-1.1 0L4 9.77V17h16Z" />
        </svg>
      );
    case 'website':
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
        </svg>
      );
  }
}

export function ContactsSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: ContactsTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: ContactsElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="cnt-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="cnt-item-box"
            data-full={extra?.fullWidth ? 'true' : undefined}
            style={boxStyle}
          >
            {node}
          </div>
        </div>
      );
    });

  const baseVars = siteStyle ? (buildSiteStyleVars(siteStyle) as Record<string, string | number>) : {};
  const customAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';
  const customAccentFg = customAccent ? getContrastColor(customAccent) : '';
  const sectionStyle: CSSProperties = {
    ...baseVars,
    '--cnt-cols': block.columns,
    ...(customAccent
      ? {
          '--cnt-accent-override': customAccent,
          '--cnt-accent-fg-override': customAccentFg,
        }
      : {}),
  } as CSSProperties;

  const linkProps = (rawHref: string) => {
    const href = sanitizeHref(rawHref);
    const external = isExternalHref(href);
    return {
      href,
      ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
      onClick: editorMode
        ? (e: React.MouseEvent<HTMLAnchorElement>) => {
            e.preventDefault();
          }
        : undefined,
    };
  };

  const renderChannelColor = (item: ContactsItem): string =>
    customAccent || (CONTACT_CHANNEL_BY_TYPE[item.channel]?.color ?? '#7C3AED');
  const channelFg = customAccentFg || '#ffffff';

  if (block.layout === 'bar') {
    const phoneItem = block.items.find((it) => it.channel === 'phone');
    const socialItems = block.items.filter(
      (it) => it.channel !== 'phone' && it.channel !== 'email',
    );
    const barIcons = socialItems.length > 0 ? socialItems : block.items.filter((it) => it.id !== phoneItem?.id);

    return (
      <section
        className="cnt-block cnt-block-bar"
        style={sectionStyle}
        data-block-id={block.id}
        data-block-type="contacts"
        data-layout="bar"
        data-theme={block.theme ?? 'auto'}
        data-spacing={block.spacing}
        data-width={block.contentWidth}
        data-hidden={block.hidden ? 'true' : undefined}
      >
        {toolbar}
        {block.hidden && (
          <div className="cnt-hidden-badge">
            <EyeOff size={14} />
            Скрыт
          </div>
        )}

        <div className="cnt-bar">
          <div className="cnt-bar-inner">
            <nav className="cnt-bar-nav" aria-label="Навигация">
              {block.navLinks.map((link) => (
                <a key={link.id} className="cnt-bar-link" {...linkProps(link.href)}>
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="cnt-bar-brand">
              {text('brandName', 'cnt-bar-brand-name')}
              {(editorMode || stripHtmlText(block.content.brandTagline).length > 0) &&
                text('brandTagline', 'cnt-bar-brand-tag')}
            </div>

            <div className="cnt-bar-right">
              {phoneItem && (
                <a className="cnt-bar-phone" {...linkProps(phoneItem.href)}>
                  {phoneItem.value}
                </a>
              )}
              {barIcons.length > 0 && (
                <div className="cnt-bar-socials">
                  {barIcons.map((item) => (
                    <a
                      key={item.id}
                      className="cnt-bar-soc"
                      title={item.label}
                      aria-label={item.label}
                      {...linkProps(item.href)}
                    >
                      <ChannelIcon channel={item.channel} size={18} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const showEyebrow =
    block.layout === 'cards' && (editorMode || stripHtmlText(block.content.eyebrow).length > 0);
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;

  const renderBody = () => {
    if (block.layout === 'inline') {
      return (
        <div className="cnt-inline">
          {block.items.map((item) => (
            <a key={item.id} className="cnt-chip" {...linkProps(item.href)}>
              <span
                className="cnt-chip-ic"
                style={{ background: renderChannelColor(item), color: channelFg }}
              >
                <ChannelIcon channel={item.channel} size={16} />
              </span>
              <span className="cnt-chip-val">{item.value || item.label}</span>
            </a>
          ))}
        </div>
      );
    }

    if (block.layout === 'buttons') {
      return (
        <div className="cnt-btns">
          {block.items.map((item) => (
            <a
              key={item.id}
              className="cnt-btn"
              style={{ background: renderChannelColor(item), color: channelFg }}
              {...linkProps(item.href)}
            >
              <ChannelIcon channel={item.channel} size={20} />
              <span>{item.label || item.value}</span>
            </a>
          ))}
        </div>
      );
    }

    return (
      <div className="cnt-grid">
        {block.items.map((item) => (
          <a key={item.id} className="cnt-card" data-site-rect {...linkProps(item.href)}>
            <span
              className="cnt-card-ic"
              style={{ background: renderChannelColor(item), color: channelFg }}
            >
              <ChannelIcon channel={item.channel} size={22} />
            </span>
            <span className="cnt-card-meta">
              <span className="cnt-card-label">{item.label}</span>
              <span className="cnt-card-value">{item.value}</span>
            </span>
            <span className="cnt-card-arrow" aria-hidden="true">
              <ArrowRight size={17} strokeWidth={1.7} />
            </span>
          </a>
        ))}
      </div>
    );
  };

  return (
    <section
      className="cnt-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="contacts"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="cnt-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="cnt-wrap">
        <div className="cnt-inner">
          <div className="cnt-head">
            {showEyebrow &&
              slot(
                'eyebrow',
                <div className="cnt-eyebrow-row">
                  <Phone size={15} strokeWidth={1.85} className="cnt-eyebrow-icon" aria-hidden="true" />
                  {text('eyebrow', 'cnt-eyebrow')}
                </div>,
              )}
            {slot('title', text('title', 'cnt-title'))}
            {showSubtitle && slot('subtitle', text('subtitle', 'cnt-subtitle'))}
          </div>

          {slot('content', renderBody(), { fullWidth: true })}
        </div>
      </div>
    </section>
  );
}
