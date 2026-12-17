export type TextId = 'eyebrow' | 'title' | 'subtitle' | 'primaryButton' | 'secondaryButton' | 'badges';
export type ElementId = TextId | 'image';
export type DeviceMode = 'desktop' | 'tablet' | 'mobile';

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
 