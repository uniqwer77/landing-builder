import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { clampMarqueeSpeed } from './marqueeDefaults';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type { MarqueeBlock, MarqueeElementId, MarqueeItem, SiteStyle } from './types';
import './marquee.css';

export interface MarqueeSlots {
  renderItem?: (item: MarqueeItem, duplicate: boolean) => ReactNode;
  renderElement?: (
    id: MarqueeElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; align?: 'start' | 'center' },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  paused?: boolean;
}

interface Props extends MarqueeSlots {
  block: MarqueeBlock;
}

export function MarqueeSection({
  block,
  renderItem,
  renderElement,
  toolbar,
  siteStyle,
  paused = false,
}: Props) {
  const slot =
    renderElement ??
    ((
      id: MarqueeElementId,
      node: ReactNode,
      extra?: { fullWidth?: boolean; align?: 'start' | 'center' },
    ) => {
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
          className="mq-item-slot"
          data-cv-el={id}
          data-align={extra?.align ?? 'center'}
          data-resized={s ? 'true' : undefined}
        >
          <div
            className="mq-item-box"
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
                '--mq-accent-override': customAccent,
                '--mq-accent-fg-override': '#ffffff',
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const baseItems: MarqueeItem[] =
    block.items.length > 0 ? block.items : [{ id: 'fallback', text: 'Набор открыт' }];
  const repeatCount = Math.max(1, Math.ceil(4 / baseItems.length));
  const groupItems: Array<{ item: MarqueeItem; copyIndex: number }> = [];
  for (let copyIndex = 0; copyIndex < repeatCount; copyIndex += 1) {
    for (const item of baseItems) {
      groupItems.push({ item, copyIndex });
    }
  }

  const speed = clampMarqueeSpeed(block.speed);
  const durationSec = Math.max(4, Math.round(((groupItems.length * 20) / (speed + 1)) * 10) / 10);

  const renderMarqueeItem = (item: MarqueeItem, duplicate: boolean) =>
    renderItem ? (
      renderItem(item, duplicate)
    ) : (
      <span className="mq-text">{item.text || 'Тезис'}</span>
    );

  const stripNode = (
    <div
      className="mq-strip"
      data-paused={paused ? 'true' : undefined}
      style={{ '--mq-duration': `${durationSec}s` } as CSSProperties}
    >
      <div className="mq-track">
        <div className="mq-group">
          {groupItems.map(({ item, copyIndex }) => (
            <span key={`a-${copyIndex}-${item.id}`} className="mq-item">
              <span className="mq-symbol" aria-hidden="true">
                ✦
              </span>
              {renderMarqueeItem(item, copyIndex > 0)}
            </span>
          ))}
        </div>
        <div className="mq-group" aria-hidden="true">
          {groupItems.map(({ item, copyIndex }) => (
            <span key={`b-${copyIndex}-${item.id}`} className="mq-item">
              <span className="mq-symbol" aria-hidden="true">
                ✦
              </span>
              {renderMarqueeItem(item, true)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section
      className="mq-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="marquee"
      data-variant={block.variant}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="mq-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="mq-wrap">
        <div className="mq-inner">{slot('track', stripNode, { fullWidth: true })}</div>
      </div>
    </section>
  );
}
