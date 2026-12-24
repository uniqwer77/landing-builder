import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  clampBorderRadius,
  getDefaultTextColor,
  getFontStack,
  isValidHexColor,
  MAX_BORDER_RADIUS,
  MIN_BORDER_RADIUS,
  normalizeHexColor,
  SITE_FONTS,
  SITE_PALETTES,
} from '../../../../core/siteStyle';
import type { Theme } from '../../../../core/types';
import { useBuilderStore } from '../store/builderStore';
import { Field, Segmented } from '../ui/controls';
import styles from './SiteStylePanel.module.css';

interface HexColorFieldProps {
  id: string;
  label: string;
  value: string;
  coalesceKey: string;
  onChange: (hex: string, coalesceKey: string) => void;
}

function HexColorField({ id, label, value, coalesceKey, onChange }: HexColorFieldProps) {
  const [draft, setDraft] = useState(value);
  const [focused, setFocused] = useState(false);
  const skipCommitOnBlurRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const pendingHexRef = useRef<string | null>(null);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const cancelScheduledColor = () => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    pendingHexRef.current = null;
  };

  useEffect(() => cancelScheduledColor, []);

  const scheduleColorChange = (hex: string) => {
    pendingHexRef.current = hex;
    if (rafIdRef.current !== null) return;
    rafIdRef.current = window.requestAnimationFrame(() => {
      rafIdRef.current = null;
      const next = pendingHexRef.current;
      pendingHexRef.current = null;
      if (next) {
        onChangeRef.current(next, coalesceKey);
      }
    });
  };

  const commitDraft = (raw: string) => {
    cancelScheduledColor();
    if (isValidHexColor(raw)) {
      const normalized = normalizeHexColor(raw, value);
      setDraft(normalized);
      onChange(normalized, coalesceKey);
    } else {
      setDraft(value);
    }
  };

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <div className={styles.controlBox}>
        <input
          id={id}
          type="text"
          className={styles.textInput}
          value={focused ? draft : value}
          spellCheck={false}
          autoComplete="off"
          onFocus={() => {
            skipCommitOnBlurRef.current = false;
            setDraft(value);
            setFocused(true);
          }}
          onChange={(e) => {
            const next = e.target.value;
            setDraft(next);
            const cleaned = next.trim().replace(/^#/, '');
            if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
              onChange(`#${cleaned.toUpperCase()}`, coalesceKey);
            }
          }}
          onBlur={() => {
            setFocused(false);
            if (skipCommitOnBlurRef.current) {
              skipCommitOnBlurRef.current = false;
              return;
            }
            commitDraft(draft);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              commitDraft(draft);
              skipCommitOnBlurRef.current = true;
              (e.target as HTMLInputElement).blur();
            } else if (e.key === 'Escape') {
              skipCommitOnBlurRef.current = true;
              setDraft(value);
              (e.target as HTMLInputElement).blur();
            }
          }}
        />
        <label
          className={styles.colorPickerWrap}
          style={{ backgroundColor: value }}
          title="Выбрать цвет"
        >
          <input
            type="color"
            className={styles.colorPickerInput}
            aria-label={`${label} — палитра`}
            value={normalizeHexColor(value).toLowerCase()}
            onChange={(e) => {
              const hex = normalizeHexColor(e.target.value, value);
              setDraft(hex);
              scheduleColorChange(hex);
            }}
          />
        </label>
      </div>
    </div>
  );
}

interface RadiusFieldProps {
  value: number;
  onChange: (radius: number) => void;
}

function RadiusField({ value, onChange }: RadiusFieldProps) {
  const [draft, setDraft] = useState(String(value));
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const skipCommitOnBlurRef = useRef(false);

  const commitDraft = (rawDigits: string) => {
    if (rawDigits === '') {
      setDraft(String(value));
      return;
    }
    const clamped = clampBorderRadius(Number.parseInt(rawDigits, 10));
    onChange(clamped);
    setDraft(String(clamped));
  };

  const displayDigits = focused ? draft : String(value);

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor="site-style-radius">
        Скругление углов
      </label>
      <div className={styles.controlBox}>
        <div
          className={styles.radiusArea}
          onMouseDown={(e) => {
            if (e.target !== inputRef.current) {
              e.preventDefault();
              const el = inputRef.current;
              if (el) {
                el.focus();
                const len = el.value.length;
                el.setSelectionRange(len, len);
              }
            }
          }}
        >
          <span className={styles.radiusSizer} data-value={displayDigits || '0'}>
            <input
              ref={inputRef}
              id="site-style-radius"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              className={styles.radiusInput}
              value={displayDigits}
              autoComplete="off"
              onFocus={() => {
                skipCommitOnBlurRef.current = false;
                setDraft(String(value));
                setFocused(true);
              }}
              onChange={(e) => {
                const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 2);
                setDraft(digitsOnly);
                if (digitsOnly !== '') {
                  const clamped = clampBorderRadius(Number.parseInt(digitsOnly, 10));
                  onChange(clamped);
                }
              }}
              onBlur={() => {
                setFocused(false);
                if (skipCommitOnBlurRef.current) {
                  skipCommitOnBlurRef.current = false;
                  return;
                }
                commitDraft(draft);
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  const delta = (e.shiftKey ? 4 : 1) * (e.key === 'ArrowUp' ? 1 : -1);
                  const next = clampBorderRadius(value + delta);
                  onChange(next);
                  setDraft(String(next));
                } else if (e.key === 'Enter') {
                  commitDraft(draft);
                  skipCommitOnBlurRef.current = true;
                  (e.target as HTMLInputElement).blur();
                } else if (e.key === 'Escape') {
                  skipCommitOnBlurRef.current = true;
                  setDraft(String(value));
                  (e.target as HTMLInputElement).blur();
                }
              }}
            />
          </span>
          <span className={styles.staticUnit} aria-hidden="true">
            px
          </span>
        </div>
        <div className={styles.stepper}>
          <button
            type="button"
            className={styles.stepBtn}
            aria-label="Уменьшить скругление"
            disabled={value <= MIN_BORDER_RADIUS}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onChange(clampBorderRadius(value - 2))}
          >
            −
          </button>
          <button
            type="button"
            className={styles.stepBtn}
            aria-label="Увеличить скругление"
            disabled={value >= MAX_BORDER_RADIUS}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onChange(clampBorderRadius(value + 2))}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export function SiteStylePanel() {
  const siteStyle = useBuilderStore((s) => s.siteStyle);
  const updateSiteStyle = useBuilderStore((s) => s.updateSiteStyle);
  const applyGlobalTheme = useBuilderStore((s) => s.applyGlobalTheme);

  const headingOptions = SITE_FONTS.includes(siteStyle.headingFont as (typeof SITE_FONTS)[number])
    ? SITE_FONTS
    : [siteStyle.headingFont, ...SITE_FONTS];

  const bodyOptions = SITE_FONTS.includes(siteStyle.bodyFont as (typeof SITE_FONTS)[number])
    ? SITE_FONTS
    : [siteStyle.bodyFont, ...SITE_FONTS];

  return (
    <aside className={styles.panel} aria-label="Стиль сайта">
      <header className={styles.header}>
        <h2 className={styles.title}>Стиль сайта</h2>
        <p className={styles.subtitle}>Палитра, шрифты и форма — для всех блоков</p>
      </header>

      <div className={styles.body}>
        <Field label="Фон">
          <Segmented<Theme>
            value={siteStyle.theme ?? 'dark'}
            options={[
              { value: 'auto', label: 'Кастом' },
              { value: 'light', label: 'Светлый' },
              { value: 'dark', label: 'Тёмный' },
            ]}
            onChange={(theme) => applyGlobalTheme(theme)}
          />
        </Field>

        <h3 className={styles.sectionTitle}>Палитра</h3>

        <div className={styles.paletteGrid} role="radiogroup" aria-label="Палитра сайта">
          {SITE_PALETTES.map((palette) => {
            const isActive =
              palette.accentColor.toUpperCase() === siteStyle.accentColor.toUpperCase() &&
              palette.backgroundColor.toUpperCase() === siteStyle.backgroundColor.toUpperCase() &&
              getDefaultTextColor(palette.backgroundColor) === siteStyle.textColor.toUpperCase();

            return (
              <button
                key={palette.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                className={styles.paletteCard}
                data-active={isActive ? 'true' : undefined}
                onClick={() =>
                  updateSiteStyle({
                    theme: 'dark',
                    accentColor: palette.accentColor,
                    backgroundColor: palette.backgroundColor,
                    textColor: getDefaultTextColor(palette.backgroundColor),
                  })
                }
              >
                <span className={styles.paletteSwatches} aria-hidden="true">
                  <span
                    className={styles.swatch}
                    style={{ backgroundColor: palette.accentColor }}
                  />
                  <span
                    className={styles.swatch}
                    style={{ backgroundColor: palette.textColor }}
                  />
                </span>
                <span className={styles.paletteName}>{palette.label}</span>
              </button>
            );
          })}
        </div>

        <HexColorField
          id="site-style-accent"
          label="Акцентный цвет"
          value={siteStyle.accentColor}
          coalesceKey="siteStyle:accent"
          onChange={(accentColor, key) => updateSiteStyle({ accentColor, theme: 'auto' }, key)}
        />

        <HexColorField
          id="site-style-bg"
          label="Фон страницы"
          value={siteStyle.backgroundColor}
          coalesceKey="siteStyle:bg"
          onChange={(backgroundColor, key) =>
            updateSiteStyle({ backgroundColor, theme: 'auto' }, key)
          }
        />

        <HexColorField
          id="site-style-text-color"
          label="Цвет шрифта"
          value={siteStyle.textColor}
          coalesceKey="siteStyle:text"
          onChange={(textColor, key) => updateSiteStyle({ textColor, theme: 'auto' }, key)}
        />

        <p className={styles.hint}>Блоки без собственного цвета берут акцент сайта.</p>

        <h3 className={styles.sectionTitle}>Шрифты</h3>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="site-style-heading-font">
            Заголовки
          </label>
          <div className={styles.selectWrap}>
            <select
              id="site-style-heading-font"
              className={styles.select}
              value={siteStyle.headingFont}
              onChange={(e) => updateSiteStyle({ headingFont: e.target.value })}
            >
              {headingOptions.map((font) => (
                <option key={font} value={font}>
                  {font}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className={styles.selectChevron} />
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="site-style-body-font">
            Основной текст
          </label>
          <div className={styles.selectWrap}>
            <select
              id="site-style-body-font"
              className={styles.select}
              value={siteStyle.bodyFont}
              onChange={(e) => updateSiteStyle({ bodyFont: e.target.value })}
            >
              {bodyOptions.map((font) => (
                <option key={font} value={font}>
                  {font}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className={styles.selectChevron} />
          </div>
        </div>

        <div className={styles.fontPreview} aria-label="Пример шрифта">
          <p
            className={styles.fontPreviewHeading}
            style={{ fontFamily: getFontStack(siteStyle.headingFont) }}
          >
            Заголовок Aa
          </p>
          <p
            className={styles.fontPreviewBody}
            style={{ fontFamily: getFontStack(siteStyle.bodyFont) }}
          >
            Основной текст — быстрая коричневая лиса.
          </p>
        </div>

        <h3 className={styles.sectionTitle}>Форма</h3>

        <RadiusField
          value={siteStyle.borderRadius}
          onChange={(borderRadius) => updateSiteStyle({ borderRadius }, 'siteStyle:radius')}
        />
      </div>
    </aside>
  );
}
