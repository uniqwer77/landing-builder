import { useEffect, useMemo, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import type { HtmlBlock } from './types';

export interface HtmlSectionProps {
  block: HtmlBlock;
  wrapperProps?: HTMLAttributes<HTMLElement>;
  showEmptyPlaceholder?: boolean;
  children?: ReactNode;
}

const DEFAULT_IFRAME_HEIGHT = 120;
const MIN_IFRAME_HEIGHT = 40;
const MAX_IFRAME_HEIGHT = 20000;

function buildHtmlSrcDoc(blockId: string, code: string): string {
  const safeId = JSON.stringify(blockId).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      html, body {
        margin: 0;
        padding: 0;
        background: transparent;
        overflow: hidden;
        font-family: Onest, system-ui, -apple-system, sans-serif;
      }
    </style>
  </head>
  <body>
${code}
    <script>
      (function () {
        var ID = ${safeId};
        var lastHeight = 0;
        function postHeight() {
          var docEl = document.documentElement;
          var body = document.body;
          var h = Math.max(
            docEl ? docEl.scrollHeight : 0,
            body ? body.scrollHeight : 0
          );
          if (h > 0 && h !== lastHeight && window.parent && window.parent !== window) {
            lastHeight = h;
            window.parent.postMessage({ type: 'lb:html-resize', id: ID, height: h }, '*');
          }
        }
        window.addEventListener('load', postHeight);
        window.addEventListener('resize', postHeight);
        if (typeof ResizeObserver === 'function' && document.body) {
          var ro = new ResizeObserver(postHeight);
          ro.observe(document.body);
        }
        postHeight();
        setTimeout(postHeight, 120);
      })();
    </script>
  </body>
</html>`;
}

export function HtmlSection({
  block,
  wrapperProps,
  showEmptyPlaceholder = true,
  children,
}: HtmlSectionProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number>(DEFAULT_IFRAME_HEIGHT);

  const trimmedCode = block.code.trim();
  const hasCode = trimmedCode.length > 0;

  const srcDoc = useMemo(
    () => (hasCode ? buildHtmlSrcDoc(block.id, block.code) : ''),
    [block.id, block.code, hasCode],
  );

  useEffect(() => {
    if (!hasCode) return;

    const onMessage = (event: MessageEvent) => {
      const iframe = iframeRef.current;
      if (!iframe || event.source !== iframe.contentWindow) return;
      const data = event.data as { type?: unknown; id?: unknown; height?: unknown } | null;
      if (!data || data.type !== 'lb:html-resize' || data.id !== block.id) return;
      const rawHeight = Number(data.height);
      if (!Number.isFinite(rawHeight)) return;
      const clamped = Math.round(Math.min(MAX_IFRAME_HEIGHT, Math.max(MIN_IFRAME_HEIGHT, rawHeight)));
      setHeight(clamped);
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [block.id, hasCode]);

  if (!hasCode && !showEmptyPlaceholder) {
    return null;
  }

  return (
    <section
      className="ht-block"
      data-theme={block.theme ?? 'auto'}
      data-full-width={block.fullWidth ? 'true' : 'false'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      {...wrapperProps}
    >
      {children}

      <div className="ht-wrap">
        {hasCode ? (
          <iframe
            ref={iframeRef}
            className="ht-iframe"
            data-ht-id={block.id}
            title="HTML-код"
            sandbox="allow-scripts"
            srcDoc={srcDoc}
            style={{ height: `${height}px` }}
            scrolling="no"
          />
        ) : (
          <div className="ht-empty">
            HTML-код · вставьте разметку, виджет или embed в настройках блока
          </div>
        )}
      </div>
    </section>
  );
}
