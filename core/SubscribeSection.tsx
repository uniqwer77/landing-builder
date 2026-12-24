import { useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import { validateSubscribeEmail } from './subscribeRuntime';
import type {
  SiteStyle,
  SubscribeBlock,
  SubscribeElementId,
  SubscribeTextId,
} from './types';
import './subscribe.css';

export interface SubscribeSlots {
  renderText?: (id: SubscribeTextId, className: string) => ReactNode;
  renderElement?: (
    id: SubscribeElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; align?: 'start' | 'center' },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends SubscribeSlots {
  block: SubscribeBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function SubscribeSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const text =
    renderText ??
    ((id: SubscribeTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((
      id: SubscribeElementId,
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
          className="sub-item-slot"
          data-cv-el={id}
          data-align={extra?.align ?? 'center'}
          data-resized={s ? 'true' : undefined}
        >
          <div
            className="sub-item-box"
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
  const customAccentFg = customAccent ? getContrastColor(customAccent) : '';
  const sectionStyle: CSSProperties | undefined =
    Object.keys(baseVars).length > 0 || customAccent
      ? ({
          ...baseVars,
          ...(customAccent
            ? {
                '--sub-accent-override': customAccent,
                '--sub-accent-fg-override': customAccentFg,
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showDescription = editorMode || stripHtmlText(block.content.description).length > 0;
  const showNote = editorMode || stripHtmlText(block.content.note).length > 0;
  const placeholder = block.placeholder.trim() || 'Ваш email';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editorMode) return;
    const err = validateSubscribeEmail(email);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    setSubmitted(true);
    try {
      window.dispatchEvent(
        new CustomEvent('lb:subscribe-submitted', {
          detail: { blockId: block.id, email: email.trim() },
        }),
      );
    } catch {
      // ignore in SSR
    }
  };

  const formNode = (
    <div className="sub-form-wrap">
      <form
        className="sub-form"
        data-sub-form
        data-invalid={error ? 'true' : undefined}
        hidden={submitted || undefined}
        noValidate
        onSubmit={handleSubmit}
      >
        <div className="sub-form-row">
          <input
            type="email"
            name="email"
            className="sub-input"
            data-sub-input
            placeholder={placeholder}
            value={editorMode ? '' : email}
            readOnly={editorMode}
            tabIndex={editorMode ? -1 : undefined}
            aria-label={placeholder}
            onChange={
              editorMode
                ? undefined
                : (e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }
            }
          />
          {editorMode ? (
            <div className="sub-btn" role="button" tabIndex={-1}>
              {text('buttonText', 'sub-btn-text')}
            </div>
          ) : (
            <button type="submit" className="sub-btn">
              {text('buttonText', 'sub-btn-text')}
            </button>
          )}
        </div>
        <p className="sub-error" data-sub-error hidden={!error || undefined}>
          {error}
        </p>
      </form>

      <div className="sub-success" data-sub-success hidden={!submitted || undefined}>
        <span>Спасибо! Вы подписаны на новости.</span>
        <button
          type="button"
          className="sub-success-reset"
          data-sub-reset
          onClick={() => {
            setSubmitted(false);
            setEmail('');
            setError('');
          }}
        >
          Подписать другой email
        </button>
      </div>
    </div>
  );

  return (
    <section
      className="sub-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="subscribe"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="sub-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="sub-wrap">
        <div className="sub-surface">
          {slot('title', text('title', 'sub-title'), { fullWidth: true, align: 'center' })}
          {showDescription &&
            slot('description', text('description', 'sub-desc'), {
              fullWidth: true,
              align: 'center',
            })}
          {slot('form', formNode, { fullWidth: true, align: 'center' })}
          {showNote &&
            slot('note', text('note', 'sub-note'), { fullWidth: true, align: 'center' })}
        </div>
      </div>
    </section>
  );
}
