import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, PenTool, EyeOff } from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import type { CoverBlock, ElementId, SiteStyle, TextId } from './types';
import { cx } from './cx';
import './cover.css';

export interface CoverSlots {
  renderText?: (id: TextId, className: string) => ReactNode;
  renderElement?: (
    id: ElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean }
  ) => ReactNode;
  renderImage?: (block: CoverBlock) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
}

interface Props extends CoverSlots { block: CoverBlock }

export function CoverSection({ block, renderText, renderElement, renderImage, toolbar, siteStyle }: Props) {
  const text =
    renderText ??
    ((id, className) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const item =
    renderElement ??
    ((id, node) => {
      const o = block.offsets[id];
      return (
        <div style={o ? { transform: `translate(${o.x}px, ${o.y}px)` } : undefined}>
          {node}
        </div>
      );
    });

  const image =
    renderImage ??
    ((b) => {
      const width = b.sizes.image?.width ?? b.image.width;
      const height = b.sizes.image?.height ?? b.image.height;
      const style = {
        '--img-w': typeof width === 'number' ? `${width}px` : width,
        '--img-h': typeof height === 'number' ? `${height}px` : height,
      } as CSSProperties;
      return (
        <div className='cv-image-box' style={style}>
          {b.image.src && <img src={b.image.src} alt="" draggable={false} />}
        </div>
      );
    });

  return (
    <section
      className='cv-block'
      style={siteStyle ? buildSiteStyleVars(siteStyle) : undefined}
      data-block-id={block.id}
      data-theme={block.theme}
      data-hidden={block.hidden ? 'true' : undefined}
      data-layout={block.layout}
      data-spacing={block.spacing}
      data-image={block.showImage}
    >
      {toolbar}
      {block.hidden && (
        <div className='cv-hidden-badge'>
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className='cv-inner'>
        <div className='cv-col'>
          {item('eyebrow',
            <div className='cv-eyebrow'>
              <PenTool size={14} />
              {text('eyebrow', 'cv-eyebrow-text')}
            </div>,
          )}
          {item('title', text('title', 'cv-title'))}
          {item('subtitle', text('subtitle', 'cv-subtitle'))}
          {item('primaryButton',
            <div className={cx('cv-btn', 'cv-primary')}>
              {text('primaryButton', 'cv-btn-text')}
              <ArrowRight size={18} />
            </div>,
          )}
          {item('secondaryButton',
            <div className={cx('cv-btn', 'cv-ghost')}>{text('secondaryButton', 'cv-btn-text')}</div>,
          )}
          {item('badges', text('badges', 'cv-badges'))}
        </div>

        {block.showImage && item('image', image(block))}
      </div>
    </section>
  );
}