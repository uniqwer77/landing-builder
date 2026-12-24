import { useState, type CSSProperties, type ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import type { AnchorMenuBlock, AnchorMenuElementId, SiteStyle } from './types';
import './anchorMenu.css';

export interface AnchorMenuSlots {
  renderElement?: (
    id: AnchorMenuElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends AnchorMenuSlots {
  block: AnchorMenuBlock;
}

function sanitizeHref(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '#';
  if (/^(https?:\/\/|mailto:|tel:|#|\/)/i.test(trimmed)) {
    return trimmed;
  }
  return `#${trimmed.replace(/^#+/, '')}`;
}

function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

export function AnchorMenuSection({
  block,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const [activeItemId, setActiveItemId] = useState<string | null>(null);

  const resolvedActiveId =
    activeItemId && block.items.some((it) => it.id === activeItemId)
      ? activeItemId
      : (block.items[0]?.id ?? null);

  const slot =
    renderElement ??
    ((id: AnchorMenuElementId, node: ReactNode) => {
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
        <div className="am-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div className="am-item-box" style={boxStyle}>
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
                '--am-accent-override': customAccent,
                '--am-accent-override-fg': getContrastColor(customAccent),
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const ctaLabel = block.ctaLabel.trim();
  const ctaHref = sanitizeHref(block.ctaHref || '#lead-form');
  const ctaExternal = isExternalHref(ctaHref);

  const navNode = (
    <nav className="am-nav" aria-label="Якорная навигация">
      {block.items.map((item) => {
        const isActive = item.id === resolvedActiveId;
        const label = item.label.trim() || 'Пункт';
        if (editorMode) {
          return (
            <button
              key={item.id}
              type="button"
              className="am-link"
              data-active={isActive ? 'true' : undefined}
              onClick={(e) => {
                e.stopPropagation();
                setActiveItemId(item.id);
              }}
            >
              {label}
            </button>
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
            className="am-link"
            data-active={isActive ? 'true' : undefined}
          >
            {label}
          </a>
        );
      })}
    </nav>
  );

  const ctaNode =
    ctaLabel.length > 0 ? (
      editorMode ? (
        <span className="am-cta">{ctaLabel}</span>
      ) : (
        <a
          className="am-cta"
          href={ctaHref}
          target={ctaExternal ? '_blank' : undefined}
          rel={ctaExternal ? 'noopener noreferrer' : undefined}
        >
          {ctaLabel}
        </a>
      )
    ) : null;

  return (
    <section
      className="am-block"
      data-block-id={block.id}
      data-block-type="anchorMenu"
      data-variant={block.variant}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-sticky={block.sticky ? 'true' : 'false'}
      data-editor={editorMode ? 'true' : undefined}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <div className="am-hidden-badge">
          <EyeOff size={12} />
          Скрыт
        </div>
      )}

      <div className="am-wrap">
        <div className="am-in">
          <div className="am-nav-slot">{slot('nav', navNode)}</div>
          {ctaNode && <div className="am-cta-slot">{slot('cta', ctaNode)}</div>}
        </div>
      </div>
    </section>
  );
}
