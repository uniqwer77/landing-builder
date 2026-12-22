import { useState, type CSSProperties, type ReactNode } from 'react';
import { EyeOff, Menu as MenuIcon, X } from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import type {
  MenuBlock,
  MenuElementId,
  MenuNavItem,
  MenuTextId,
  SiteStyle,
} from './types';
import './menu.css';

export interface MenuSlots {
  renderText?: (id: MenuTextId, className: string) => ReactNode;
  renderNavItem?: (item: MenuNavItem, className: string) => ReactNode;
  renderElement?: (
    id: MenuElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends MenuSlots {
  block: MenuBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

function toTelHref(raw: string): string {
  const digits = stripHtmlText(raw).replace(/[^\d+]/g, '');
  return digits ? `tel:${digits}` : '#';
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

export function MenuSection({
  block,
  renderText,
  renderNavItem,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const text =
    renderText ??
    ((id: MenuTextId, className: string) => (
      <span className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const navItemLabel =
    renderNavItem ??
    ((item: MenuNavItem, className: string) => (
      <span className={className} dangerouslySetInnerHTML={{ __html: item.label }} />
    ));

  const slot =
    renderElement ??
    ((id: MenuElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="mn-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="mn-item-box"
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

  const hasPhone = stripHtmlText(block.content.phone).length > 0;
  const hasButton = stripHtmlText(block.content.buttonText).length > 0;
  const hasLogoImage = block.logoImage.trim().length > 0;

  const logoContent = hasLogoImage ? (
    <img src={block.logoImage} alt={stripHtmlText(block.content.logoText) || 'Логотип'} className="mn-logo-img" />
  ) : (
    <>
      <span className="mn-logo-dot" aria-hidden="true" />
      {text('logoText', 'mn-logo-text')}
    </>
  );

  const logoNode = (
    <div className="mn-logo-slot">
      {slot(
        'logo',
        editorMode ? (
          <div className="mn-logo">{logoContent}</div>
        ) : (
          <a href="#" className="mn-logo">
            {logoContent}
          </a>
        ),
      )}
    </div>
  );

  const navNode = (
    <div className="mn-nav-slot">
      {slot(
        'nav',
        <nav className="mn-nav" aria-label="Основная навигация">
          {block.items.map((item) => {
            if (editorMode) {
              return (
                <span key={item.id} className="mn-nav-link">
                  {navItemLabel(item, 'mn-nav-label')}
                </span>
              );
            }
            const href = sanitizeHref(item.href);
            const external = isExternalHref(href);
            return (
              <a
                key={item.id}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="mn-nav-link"
              >
                {navItemLabel(item, 'mn-nav-label')}
              </a>
            );
          })}
        </nav>,
        { fullWidth: true },
      )}
    </div>
  );

  const rightNode = (
    <div className="mn-right-slot">
      {slot(
        'right',
        <div className="mn-right">
          {hasPhone &&
            (editorMode ? (
              <div className="mn-phone">{text('phone', 'mn-phone-text')}</div>
            ) : (
              <a href={toTelHref(block.content.phone)} className="mn-phone">
                {text('phone', 'mn-phone-text')}
              </a>
            ))}

          {hasButton &&
            (editorMode ? (
              <div className="mn-btn">{text('buttonText', 'mn-btn-text')}</div>
            ) : (
              <a href="#lead-form" className="mn-btn">
                {text('buttonText', 'mn-btn-text')}
              </a>
            ))}

          <button
            type="button"
            className="mn-burger"
            data-mn-burger
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
            onClick={(e) => {
              e.stopPropagation();
              setMobileOpen((v) => !v);
            }}
          >
            <span className="mn-burger-open" aria-hidden="true">
              <MenuIcon size={20} strokeWidth={1.6} />
            </span>
            <span className="mn-burger-close" aria-hidden="true">
              <X size={20} strokeWidth={1.6} />
            </span>
          </button>
        </div>,
      )}
    </div>
  );

  return (
    <section
      className="mn-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="menu"
      data-theme={block.theme ?? 'auto'}
      data-align={block.align}
      data-bordered={block.bordered ? 'true' : 'false'}
      data-spacing={block.spacing}
      data-mobile-open={mobileOpen ? 'true' : undefined}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="mn-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <header className="mn-wrap">
        <div className="mn-in">
          {logoNode}
          {navNode}
          {rightNode}
        </div>
      </header>

      <div className="mn-drawer" data-mn-drawer hidden={!mobileOpen}>
        <nav className="mn-drawer-nav" aria-label="Мобильная навигация">
          {block.items.map((item) => {
            if (editorMode) {
              return (
                <span key={item.id} className="mn-drawer-link">
                  {stripHtmlText(item.label) || 'Пункт меню'}
                </span>
              );
            }
            const href = sanitizeHref(item.href);
            const external = isExternalHref(href);
            return (
              <a
                key={item.id}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="mn-drawer-link"
                onClick={() => setMobileOpen(false)}
              >
                {stripHtmlText(item.label) || 'Пункт меню'}
              </a>
            );
          })}
        </nav>
        {hasPhone && (
          <a
            href={editorMode ? undefined : toTelHref(block.content.phone)}
            className="mn-drawer-phone"
            onClick={editorMode ? (e) => e.preventDefault() : undefined}
          >
            {stripHtmlText(block.content.phone)}
          </a>
        )}
      </div>
    </section>
  );
}
