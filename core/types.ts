export type TextId = 'eyebrow' | 'title' | 'subtitle' | 'primaryButton' | 'secondaryButton' | 'badges';
export type ElementId = TextId | 'image';
export type DeviceMode = 'desktop' | 'tablet' | 'mobile';

export type LeadFormTextId =
  | 'eyebrow'
  | 'title'
  | 'subtitle'
  | 'formTitle'
  | 'formSubtitle'
  | 'submitButton'
  | 'privacyNote';

export type LeadFormElementId = 'eyebrow' | 'title' | 'subtitle' | 'perks' | 'formCard';

export type AnyTextId = TextId | LeadFormTextId;
export type AnyElementId = ElementId | LeadFormElementId;

export interface Offset { x: number; y: number }

export interface Size { width: number; height: number }
export interface ElementBox {
  offset?: Offset;
  size?: Size;
}

export interface DeviceBoxMap {
  offsets: Partial<Record<ElementId, Offset>>;
  sizes: Partial<Record<ElementId, Size>>;
}

export type ResponsiveBoxes = Partial<Record<DeviceMode, DeviceBoxMap>>;

export type Layout = 'split' | 'center';
export type Theme = 'dark' | 'light';
export type Spacing = 'compact' | 'normal' | 'spacious';

export type LeadFormLayout = 'split' | 'card';
export type LeadFormTheme = 'dark' | 'light' | 'accent';
export type LeadFormFieldType = 'name' | 'phone' | 'email' | 'text' | 'textarea';

export interface LeadFormField {
  id: string;
  type: LeadFormFieldType;
  label: string;
  placeholder: string;
  required: boolean;
  enabled: boolean;
}

export interface LeadFormConsent {
  id: string;
  text: string;
  linkText: string;
  linkHref: string;
  required: boolean;
  enabled: boolean;
  defaultChecked: boolean;
}

export interface ImageData {
  src?: string;
  width?: number | string;
  height?: number | string;
}

export interface SiteStyle {
  accentColor: string;
  textColor: string;
  backgroundColor: string;
  headingFont: string;
  bodyFont: string;
  borderRadius: number;
}

export interface CoverBlock {
  id: string;
  type: 'cover';
  layout: Layout;
  theme: Theme;
  spacing: Spacing;
  showImage: boolean;
  content: Record<TextId, string>;
  responsive: ResponsiveBoxes;
  image: ImageData;
  hidden: boolean;
}

export interface LeadFormBlock {
  id: string;
  type: 'leadForm';
  layout: LeadFormLayout;
  theme: LeadFormTheme;
  spacing: Spacing;
  showEyebrow: boolean;
  showPerks: boolean;
  showPrivacyNote: boolean;
  content: Record<LeadFormTextId, string>;
  perks: string[];
  fields: LeadFormField[];
  consents: LeadFormConsent[];
  successTitle: string;
  successMessage: string;
  redirectUrl: string;
  offsets: Partial<Record<LeadFormElementId, Offset>>;
  sizes: Partial<Record<LeadFormElementId, Size>>;
  hidden: boolean;
}

export type LandingBlock = CoverBlock | LeadFormBlock;
