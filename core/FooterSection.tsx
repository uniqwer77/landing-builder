import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import type { FooterBlock, FooterElementId, FooterTextId, SiteStyle } from './types';
import './footer.css';

export interface FooterSlots {
  renderText?: (id: FooterTextId, className: string) => ReactNode;
  renderColumnTitle?: (colId: string, title: string, className: string) => ReactNode;
  renderLinkLabel?: (
    colId: string,
    linkId: string,
    label: string,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: FooterElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends FooterSlots {
  block: FooterBlock;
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

function hasVisibleHtml(html: string): boolean {
  return html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim().length > 0;
}

export function FooterSection({
  block,
  renderText,
  renderColumnTitle,
  renderLinkLabel,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: FooterTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: FooterElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div
          className="ft-item-slot"
          data-cv-el={id}
          data-full={extra?.fullWidth ? 'true' : undefined}
          data-resized={s ? 'true' : undefined}
        >
          <div className="ft-item-box" style={boxStyle}>
            {node}
          </div>
        </div>
      );
    });

  const baseVars = siteStyle
    ? (buildSiteStyleVars(siteStyle) as Record<string, string | number>)
    : {};
  const sectionStyle: CSSProperties | undefined =
    Object.keys(baseVars).length > 0 ? (baseVars as CSSProperties) : undefined;

  const showTagline =
    block.variant === 'standard' && (editorMode || hasVisibleHtml(block.content.tagline));
  const showNote = editorMode || hasVisibleHtml(block.content.note);

  return (
    <footer
      className="ft-block"
      data-block-id={block.id}
      data-block-type="footer"
      data-variant={block.variant}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-editor={editorMode ? 'true' : undefined}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <div className="ft-hidden-badge">
          <EyeOff size={12} />
          Скрыт
        </div>
      )}

      <div className="ft-wrap">
        <div className="ft-grid">
          <div className="ft-brand">
            {slot('brand', text('brand', 'ft-brand-name'))}
            {showTagline && slot('tagline', text('tagline', 'ft-tagline'))}
          </div>

          {block.columns.map((col) => {
            const showColTitle =
              block.variant === 'standard' && (editorMode || hasVisibleHtml(col.title));
            return (
              <div key={col.id} className="ft-col">
                {showColTitle &&
                  (renderColumnTitle ? (
                    <div className="ft-col-title-slot">
                      {renderColumnTitle(col.id, col.title, 'ft-col-title')}
                    </div>
                  ) : (
                    <h4
                      className="ft-col-title"
                      dangerouslySetInnerHTML={{ __html: col.title }}
                    />
                  ))}
                <div className="ft-links">
                  {col.links.map((link) => {
                    if (editorMode && renderLinkLabel) {
                      return (
                        <div key={link.id} className="ft-link-slot">
                          {renderLinkLabel(col.id, link.id, link.label, 'ft-link')}
                        </div>
                      );
                    }
                    const html = hasVisibleHtml(link.label) ? link.label : '<p>Ссылка</p>';
                    if (editorMode) {
                      return (
                        <span
                          key={link.id}
                          className="ft-link"
                          dangerouslySetInnerHTML={{ __html: html }}
                        />
                      );
                    }
                    const href = sanitizeHref(link.href);
                    const external = isExternalHref(href);
                    return (
                      <a
                        key={link.id}
                        href={href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        className="ft-link"
                        dangerouslySetInnerHTML={{ __html: html }}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {showNote && (
          <div className="ft-note">
            {slot('note', text('note', 'ft-note-text'), { fullWidth: true })}
          </div>
        )}
      </div>
    </footer>
  );
}
