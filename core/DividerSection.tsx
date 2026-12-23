import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { clampDividerHeight } from './dividerDefaults';
import type { DividerBlock } from './types';

export interface DividerSectionProps {
  block: DividerBlock;
  wrapperProps?: HTMLAttributes<HTMLElement>;
  children?: ReactNode;
}

export function DividerSection({ block, wrapperProps, children }: DividerSectionProps) {
  const height = clampDividerHeight(block.height);
  const inlineStyle: CSSProperties = {
    ...(wrapperProps?.style ?? {}),
    ['--dv-height' as string]: `${height}px`,
    ...(block.color ? { ['--dv-color' as string]: block.color } : {}),
  };

  return (
    <section
      className="dv-block"
      data-theme={block.theme ?? 'auto'}
      data-style={block.showLine ? block.lineStyle : 'spacer'}
      data-width={block.width}
      {...wrapperProps}
      style={inlineStyle}
    >
      {children}

      {block.showLine && (
        <div className="dv-wrap" aria-hidden="true">
          {block.lineStyle === 'solid' && <span className="dv-line dv-line-solid" />}
          {block.lineStyle === 'dashed' && <span className="dv-line dv-line-dashed" />}
          {block.lineStyle === 'dots' && (
            <span className="dv-dots">
              <i className="dv-dot" />
              <i className="dv-dot" />
              <i className="dv-dot" />
            </span>
          )}
          {block.lineStyle === 'accent' && <span className="dv-accentbar" />}
        </div>
      )}
    </section>
  );
}
