import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import type {
  HeadingBlock,
  HeadingElementId,
  HeadingTextId,
  SiteStyle,
} from './types';
import './heading.css';

export interface HeadingSlots {
  renderText?: (id: HeadingTextId, className: string) => ReactNode;
  renderElement?: (
    id: HeadingElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends HeadingSlots {
  block: HeadingBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function HeadingSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: HeadingTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: HeadingElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="hd-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="hd-item-box"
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

  const showEyebrow = editorMode || stripHtmlText(block.content.eyebrow).length > 0;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;

  return (
    <section
      className="hd-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="heading"
      data-layout={block.layout}
      data-align={block.align}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="hd-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="hd-wrap">
        <div className="hd-inner">
          <div className="hd-content">
            {showEyebrow && slot('eyebrow', text('eyebrow', 'hd-eyebrow'))}
            {slot('title', text('title', 'hd-title'))}
            {showSubtitle && slot('subtitle', text('subtitle', 'hd-subtitle'))}
          </div>
        </div>
      </div>
    </section>
  );
}
