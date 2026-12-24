import { useState, type CSSProperties, type ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import type {
  PricingBlock,
  PricingElementId,
  PricingPackage,
  PricingStat,
  PricingTextId,
  SiteStyle,
} from './types';
import './pricing.css';

export interface PricingSlots {
  renderText?: (id: PricingTextId, className: string) => ReactNode;
  renderStatField?: (
    stat: PricingStat,
    field: 'label' | 'value',
    className: string,
  ) => ReactNode;
  renderPackageField?: (
    pkg: PricingPackage,
    field: 'name' | 'price' | 'oldPrice' | 'discount' | 'note',
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: PricingElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  /** В режиме редактора отключает переход по CTA и выделение карточек кликом */
  editorMode?: boolean;
}

interface Props extends PricingSlots {
  block: PricingBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

function getDesktopColumns(count: number): number {
  if (count <= 1) return 1;
  if (count === 2) return 2;
  if (count === 3) return 3;
  if (count === 4) return 4;
  return 3;
}

export function PricingSection({
  block,
  renderText,
  renderStatField,
  renderPackageField,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const [selectedPkgId, setSelectedPkgId] = useState<string | null>(null);

  const text =
    renderText ??
    ((id: PricingTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const statField =
    renderStatField ??
    ((stat: PricingStat, field: 'label' | 'value', className: string) => (
      <div className={className}>{stat[field]}</div>
    ));

  const packageField =
    renderPackageField ??
    ((
      pkg: PricingPackage,
      field: 'name' | 'price' | 'oldPrice' | 'discount' | 'note',
      className: string,
    ) => <span className={className}>{pkg[field]}</span>);

  const item =
    renderElement ??
    ((id: PricingElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="pr-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="pr-item-box"
            data-full={extra?.fullWidth ? 'true' : undefined}
            style={boxStyle}
          >
            {node}
          </div>
        </div>
      );
    });

  const baseVars = siteStyle ? (buildSiteStyleVars(siteStyle) as Record<string, string>) : {};
  const customAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';

  const sectionStyle: CSSProperties | undefined =
    customAccent || siteStyle
      ? ({
          ...baseVars,
          ...(customAccent
            ? {
                '--pr-accent': customAccent,
                '--pr-accent-fg': getContrastColor(customAccent),
                '--pr-accent-on-dark': customAccent,
                '--pr-eyebrow-color': customAccent,
              }
            : {
                '--pr-accent-on-dark': 'var(--site-accent-on-dark, var(--site-accent, #7c3aed))',
              }),
        } as CSSProperties)
      : ({
          '--pr-accent-on-dark': 'var(--site-accent-on-dark, var(--site-accent, #7c3aed))',
        } as CSSProperties);

  const cols = getDesktopColumns(block.packages.length);
  const showEyebrow = editorMode || stripHtmlText(block.content.eyebrow).length > 0;
  const showButtonNote = editorMode || stripHtmlText(block.content.buttonNote).length > 0;

  const handlePackageClick = (pkgId: string) => {
    if (editorMode) return;
    setSelectedPkgId((prev) => (prev === pkgId ? null : pkgId));
  };

  const handleCtaClick = () => {
    if (editorMode) return;
    const active =
      block.packages.find((p) => p.id === selectedPkgId) ??
      block.packages.find((p) => p.featured) ??
      block.packages[0];

    try {
      window.dispatchEvent(
        new CustomEvent('lb:pricing-cta-click', {
          detail: {
            blockId: block.id,
            packageId: active?.id ?? '',
            packageName: active?.name ?? '',
            price: active?.price ?? '',
          },
        }),
      );
    } catch {
      // ignore
    }

    const leadSection = document.querySelector('[data-block-type="leadForm"]');
    if (leadSection && typeof leadSection.scrollIntoView === 'function') {
      leadSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const firstInput = leadSection.querySelector<HTMLElement>('[data-lf-input]');
      if (firstInput) {
        window.setTimeout(() => firstInput.focus(), 350);
      }
    }
  };

  return (
    <section
      className="pr-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="pricing"
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-stats={block.showStats ? 'true' : undefined}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="pr-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="pr-wrap">
        <div className="pr-inner">
          <div className="pr-head">
            {showEyebrow && item('eyebrow', text('eyebrow', 'pr-eyebrow'))}
            {item('title', text('title', 'pr-title'))}
            {item('subtitle', text('subtitle', 'pr-subtitle'))}
          </div>

          {block.showStats && block.stats.length > 0 && (
            <div className="pr-stats-wrap">
              {item(
                'stats',
                <div className="pr-stats">
                  {block.stats.map((stat) => (
                    <div key={stat.id} className="pr-stat">
                      {statField(stat, 'label', 'pr-stat-label')}
                      {statField(stat, 'value', 'pr-stat-value')}
                    </div>
                  ))}
                </div>,
                { fullWidth: true },
              )}
            </div>
          )}

          {block.packages.length > 0 && (
            <div className="pr-pkgs-wrap">
              {item(
                'packages',
                <div
                  className="pr-pkgs"
                  style={{ '--pr-cols': String(cols) } as CSSProperties}
                  data-many={block.packages.length >= 4 ? 'true' : undefined}
                >
                  {block.packages.map((pkg) => {
                    const isSelected = !editorMode && selectedPkgId === pkg.id;
                    return (
                      <div
                        key={pkg.id}
                        className="pr-pkg"
                        data-pr-pkg
                        data-pr-pkg-id={pkg.id}
                        data-pr-pkg-name={pkg.name}
                        data-pr-pkg-price={pkg.price}
                        data-featured={pkg.featured ? 'true' : undefined}
                        data-selected={isSelected ? 'true' : undefined}
                        role={editorMode ? undefined : 'button'}
                        tabIndex={editorMode ? undefined : 0}
                        aria-pressed={editorMode ? undefined : isSelected}
                        onClick={() => handlePackageClick(pkg.id)}
                        onKeyDown={
                          editorMode
                            ? undefined
                            : (e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  handlePackageClick(pkg.id);
                                }
                              }
                        }
                      >
                        {pkg.featured && <span className="pr-pkg-badge">Выгодно</span>}

                        <div className="pr-pkg-head">
                          {packageField(pkg, 'name', 'pr-pkg-name')}
                          {pkg.discount.trim() !== '' &&
                            packageField(pkg, 'discount', 'pr-pkg-disc')}
                        </div>

                        {packageField(pkg, 'price', 'pr-pkg-price')}

                        {pkg.oldPrice.trim() !== '' &&
                          packageField(pkg, 'oldPrice', 'pr-pkg-old')}

                        {pkg.note.trim() !== '' && packageField(pkg, 'note', 'pr-pkg-note')}
                      </div>
                    );
                  })}
                </div>,
                { fullWidth: true },
              )}
            </div>
          )}

          <div className="pr-cta-wrap">
            {item(
              'cta',
              <div className="pr-cta">
                <button
                  type="button"
                  className="pr-btn"
                  data-pr-cta-btn
                  data-editor-mode={editorMode ? 'true' : undefined}
                  tabIndex={editorMode ? -1 : undefined}
                  onClick={handleCtaClick}
                >
                  {text('buttonText', 'pr-btn-text')}
                </button>
                {showButtonNote && text('buttonNote', 'pr-note')}
              </div>,
              { fullWidth: true },
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
