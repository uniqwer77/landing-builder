import { useState, type CSSProperties, type ReactNode } from 'react';
import {
  ArrowRight,
  BarChart2,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  EyeOff,
  Monitor,
  Zap,
} from 'lucide-react';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import type {
  PlatformBlock,
  PlatformBullet,
  PlatformElementId,
  PlatformScreen,
  PlatformTextId,
  SiteStyle,
} from './types';
import './platform.css';

const BULLET_ICONS = [Zap, Check, Clock, BarChart2] as const;

export interface PlatformSlots {
  renderText?: (id: PlatformTextId, className: string) => ReactNode;
  renderBulletText?: (bullet: PlatformBullet, className: string) => ReactNode;
  renderScreenCaption?: (screen: PlatformScreen, className: string) => ReactNode;
  renderElement?: (
    id: PlatformElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  /** В режиме редактора отключает переход к лид-форме по кнопке */
  editorMode?: boolean;
  activeSlideIndex?: number;
  onActiveSlideIndexChange?: (index: number) => void;
}

interface Props extends PlatformSlots {
  block: PlatformBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function PlatformSection({
  block,
  renderText,
  renderBulletText,
  renderScreenCaption,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
  activeSlideIndex,
  onActiveSlideIndexChange,
}: Props) {
  const [internalSlide, setInternalSlide] = useState(0);
  const screens = block.screens;
  const maxSlide = Math.max(0, screens.length - 1);
  const currentSlide = Math.min(Math.max(activeSlideIndex ?? internalSlide, 0), maxSlide);

  const setSlide = (next: number) => {
    const clamped = Math.min(Math.max(next, 0), maxSlide);
    if (onActiveSlideIndexChange) {
      onActiveSlideIndexChange(clamped);
    } else {
      setInternalSlide(clamped);
    }
  };

  const text =
    renderText ??
    ((id: PlatformTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const bulletText =
    renderBulletText ??
    ((bullet: PlatformBullet, className: string) => (
      <span className={className}>{bullet.text}</span>
    ));

  const screenCaption =
    renderScreenCaption ??
    ((screen: PlatformScreen, className: string) => (
      <span className={className}>{screen.caption || 'экран платформы'}</span>
    ));

  const item =
    renderElement ??
    ((id: PlatformElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="pl-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="pl-item-box"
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
                '--pl-accent': customAccent,
                '--pl-accent-fg': getContrastColor(customAccent),
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showEyebrow = editorMode || stripHtmlText(block.content.eyebrow).length > 0;
  const showDescription = editorMode || stripHtmlText(block.content.description).length > 0;
  const showButton = editorMode || stripHtmlText(block.content.buttonText).length > 0;

  const handleCtaClick = () => {
    if (editorMode) return;
    const leadSection = document.querySelector('[data-block-type="leadForm"]');
    if (leadSection && typeof leadSection.scrollIntoView === 'function') {
      leadSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const firstInput = leadSection.querySelector<HTMLElement>('[data-lf-input]');
      if (firstInput) {
        window.setTimeout(() => {
          try {
            firstInput.focus({ preventScroll: true });
          } catch {
            firstInput.focus();
          }
        }, 350);
      }
    }
  };

  const renderBrowserMockup = (screen: PlatformScreen) => (
    <div className="pl-browser" data-pl-screen-id={screen.id}>
      <div className="pl-browser-bar" aria-hidden="true">
        <span className="pl-browser-dot" />
        <span className="pl-browser-dot" />
        <span className="pl-browser-dot" />
        <div className="pl-browser-url">platform.school</div>
      </div>
      <div className="pl-browser-body">
        <div className="pl-ph">{screenCaption(screen, 'pl-ph-label')}</div>
      </div>
    </div>
  );

  const renderEyebrowNode = () => (
    <div className="pl-eyebrow-row">
      <Monitor size={15} strokeWidth={2} className="pl-eyebrow-icon" aria-hidden="true" />
      {text('eyebrow', 'pl-eyebrow')}
    </div>
  );

  const renderBulletsNode = (horizontal: boolean) => (
    <div className={horizontal ? 'pl-bullrow' : 'pl-bullets'}>
      {block.bullets.map((bullet, idx) => {
        const Icon = BULLET_ICONS[idx % BULLET_ICONS.length];
        return (
          <div key={bullet.id} className="pl-bullet">
            <span className="pl-bullet-ic" aria-hidden="true">
              <Icon size={17} strokeWidth={2} />
            </span>
            {bulletText(bullet, 'pl-bullet-text')}
          </div>
        );
      })}
    </div>
  );

  const renderButtonNode = () => {
    const inner = (
      <>
        {text('buttonText', 'pl-btn-text')}
        <ArrowRight size={18} strokeWidth={2.2} className="pl-btn-icon" aria-hidden="true" />
      </>
    );

    if (editorMode) {
      return (
        <div className="pl-btn" data-pl-cta>
          {inner}
        </div>
      );
    }

    return (
      <button type="button" className="pl-btn" data-pl-cta onClick={handleCtaClick}>
        {inner}
      </button>
    );
  };

  const firstScreen: PlatformScreen = screens[0] ?? {
    id: 'fallback-screen',
    caption: 'дашборд ученика',
  };

  const renderMediaContent = () => {
    if (block.layout === 'split' || block.layout === 'split-reverse') {
      return renderBrowserMockup(firstScreen);
    }

    if (block.layout === 'big') {
      const rest = screens.slice(1);
      return (
        <div className="pl-bigstack">
          {renderBrowserMockup(firstScreen)}
          {rest.length > 0 && (
            <div className="pl-biggrid">
              {rest.map((screen) => (
                <div key={screen.id}>{renderBrowserMockup(screen)}</div>
              ))}
            </div>
          )}
        </div>
      );
    }

    if (block.layout === 'gallery') {
      const list = screens.length > 0 ? screens : [firstScreen];
      return (
        <div className="pl-gallery">
          {list.map((screen) => (
            <div key={screen.id}>{renderBrowserMockup(screen)}</div>
          ))}
        </div>
      );
    }

    // layout === 'carousel'
    const list = screens.length > 0 ? screens : [firstScreen];
    return (
      <div className="pl-carwrap" data-pl-car>
        <div className="pl-carview" data-pl-vp>
          <div
            className="pl-cartrack"
            data-pl-track
            style={{ '--pl-index': String(currentSlide) } as CSSProperties}
          >
            {list.map((screen) => (
              <div key={screen.id} className="pl-carslide" data-pl-slide>
                {renderBrowserMockup(screen)}
              </div>
            ))}
          </div>
        </div>

        {list.length > 1 && (
          <div className="pl-carnav">
            <button
              type="button"
              className="pl-nav-btn"
              data-pl-prev
              aria-label="Предыдущий экран"
              disabled={currentSlide <= 0}
              onClick={(e) => {
                e.stopPropagation();
                setSlide(currentSlide - 1);
              }}
            >
              <ChevronLeft size={20} strokeWidth={2} />
            </button>

            <div className="pl-cardots" role="tablist" aria-label="Экраны платформы">
              {list.map((screen, idx) => (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  className="pl-dot"
                  data-pl-dot={String(idx)}
                  data-active={idx === currentSlide ? 'true' : undefined}
                  aria-selected={idx === currentSlide}
                  aria-label={screen.caption || `Экран ${idx + 1}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlide(idx);
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              className="pl-nav-btn"
              data-pl-next
              aria-label="Следующий экран"
              disabled={currentSlide >= list.length - 1}
              onClick={(e) => {
                e.stopPropagation();
                setSlide(currentSlide + 1);
              }}
            >
              <ChevronRight size={20} strokeWidth={2} />
            </button>
          </div>
        )}
      </div>
    );
  };

  const isCentered = block.layout === 'big' || block.layout === 'gallery';

  return (
    <section
      className="pl-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="platform"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="pl-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="pl-wrap">
        <div className="pl-inner">
          {isCentered ? (
            <div className="pl-centered">
              <div className="pl-head">
                {showEyebrow && item('eyebrow', renderEyebrowNode())}
                {item('title', text('title', 'pl-title'))}
                {showDescription && item('description', text('description', 'pl-lead'))}
              </div>

              {block.layout === 'big' &&
                block.bullets.length > 0 &&
                item('bullets', renderBulletsNode(true), { fullWidth: true })}

              {item('media', <div className="pl-media">{renderMediaContent()}</div>, {
                fullWidth: true,
              })}
            </div>
          ) : (
            <div className="pl-grid">
              <div className="pl-text">
                {showEyebrow && item('eyebrow', renderEyebrowNode())}
                {item('title', text('title', 'pl-title'))}
                {showDescription && item('description', text('description', 'pl-lead'))}
                {block.bullets.length > 0 &&
                  item('bullets', renderBulletsNode(false), { fullWidth: true })}
                {showButton && item('button', renderButtonNode())}
              </div>

              <div className="pl-media">
                {item('media', renderMediaContent(), { fullWidth: true })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
