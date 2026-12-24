import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { DEFAULT_IMAGE_PLACEHOLDER } from './imageDefaults';
import { buildSiteStyleVars } from './siteStyle';
import type { ImageBlock, ImageElementId, SiteStyle } from './types';
import './image.css';

export interface ImageSlots {
  renderElement?: (
    id: ImageElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends ImageSlots {
  block: ImageBlock;
}

export function ImageSection({
  block,
  renderElement,
  toolbar,
  siteStyle,
}: Props) {
  const slot =
    renderElement ??
    ((id: ImageElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
          className="img-item-slot"
          data-cv-el={id}
          data-resized={s ? 'true' : undefined}
        >
          <div
            className="img-item-box"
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
  const sectionStyle: CSSProperties | undefined =
    Object.keys(baseVars).length > 0 ? (baseVars as CSSProperties) : undefined;

  const placeholderLabel = block.placeholder.trim() || DEFAULT_IMAGE_PLACEHOLDER;

  const mediaFrame = (
    <div className="img-frame">
      {block.image ? (
        <img
          className="img-photo"
          src={block.image}
          alt={placeholderLabel}
          draggable={false}
        />
      ) : (
        <div className="img-ph">
          <span className="img-ph-badge">{placeholderLabel}</span>
        </div>
      )}
    </div>
  );

  return (
    <section
      className="img-block"
      data-block-id={block.id}
      data-block-type="image"
      data-theme={block.theme ?? 'auto'}
      data-full={block.fullWidth ? 'true' : 'false'}
      data-shadow={block.shadow ? 'true' : 'false'}
      data-ratio={block.aspectRatio}
      data-width={block.contentWidth}
      data-spacing={block.spacing}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <span className="img-hidden-badge" aria-hidden="true">
          <EyeOff size={12} /> Скрыт
        </span>
      )}

      <div className="img-wrap">
        <div className="img-inner">
          {slot('media', mediaFrame, { fullWidth: true })}
        </div>
      </div>
    </section>
  );
}
