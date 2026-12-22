import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, PenTool, EyeOff } from 'lucide-react';
import { DEVICE_WIDTHS, getElementBoxForDevice } from './responsive';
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

function formatProportionalOffsetX(px: number, baseWidth: number): string {
  if (px === 0) return '0px';
  const ratio = Number((px / baseWidth).toFixed(6));
  return `calc(${ratio} * 100cqi)`;
}

export function CoverSection({ block, renderText, renderElement, renderImage, toolbar, siteStyle }: Props) {
  const text =
    renderText ??
    ((id, className) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const item =
    renderElement ??
    ((id, node) => {
      const desktop = getElementBoxForDevice(block, 'desktop', id);
      const tablet = getElementBoxForDevice(block, 'tablet', id);
      const mobile = getElementBoxForDevice(block, 'mobile', id);

      const vars: Record<string, string> = {};

      if (desktop.offset) {
        if (desktop.offset.x !== 0) vars['--el-x-desktop'] = `${desktop.offset.x}px`;
        if (desktop.offset.y !== 0) vars['--el-y-desktop'] = `${desktop.offset.y}px`;
      }
      if (desktop.size) {
        vars['--el-w-desktop'] = `${desktop.size.width}px`;
        vars['--el-h-desktop'] = `${desktop.size.height}px`;
      }

      if (tablet.offset) {
        if (tablet.offset.x !== 0) {
          vars['--el-x-tablet'] = formatProportionalOffsetX(tablet.offset.x, DEVICE_WIDTHS.tablet);
        }
        if (tablet.offset.y !== 0) vars['--el-y-tablet'] = `${tablet.offset.y}px`;
      }
      if (tablet.size) {
        vars['--el-w-tablet'] = `${tablet.size.width}px`;
        vars['--el-h-tablet'] = `${tablet.size.height}px`;
      }

      if (mobile.offset) {
        if (mobile.offset.x !== 0) {
          vars['--el-x-mobile'] = formatProportionalOffsetX(mobile.offset.x, DEVICE_WIDTHS.mobile);
        }
        if (mobile.offset.y !== 0) vars['--el-y-mobile'] = `${mobile.offset.y}px`;
      }
      if (mobile.size) {
        vars['--el-w-mobile'] = `${mobile.size.width}px`;
        vars['--el-h-mobile'] = `${mobile.size.height}px`;
      }

      const boxStyle = Object.keys(vars).length > 0 ? (vars as CSSProperties) : undefined;

      return (
        <div
          className='cv-item-slot'
          data-cv-el={id}
          data-resized-desktop={desktop.size ? 'true' : undefined}
          data-resized-tablet={tablet.size ? 'true' : undefined}
          data-resized-mobile={mobile.size ? 'true' : undefined}
        >
          <div className='cv-item-box' style={boxStyle}>
            {node}
          </div>
        </div>
      );
    });

  const image =
    renderImage ??
    ((b) => {
      const width = b.image.width;
      const height = b.image.height;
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
      data-theme={block.theme ?? 'auto'}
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