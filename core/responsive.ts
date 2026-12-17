import type {
  CoverBlock,
  DeviceBoxMap,
  DeviceMode,
  ElementBox,
  ElementId,
  Offset,
  ResponsiveBoxes,
  Size,
} from './types';

export const DEVICE_MODES: readonly DeviceMode[] = ['desktop', 'tablet', 'mobile'] as const;

export const DEVICE_WIDTHS: Record<DeviceMode, number> = {
  desktop: 1180,
  tablet: 768,
  mobile: 414,
};

export const ELEMENT_IDS: readonly ElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'primaryButton',
  'secondaryButton',
  'badges',
  'image',
] as const;

const ELEMENT_ID_SET = new Set<string>(ELEMENT_IDS);

export function createEmptyDeviceBoxMap(): DeviceBoxMap {
  return { offsets: {}, sizes: {} };
}

export function createEmptyResponsiveBoxes(): Record<DeviceMode, DeviceBoxMap> {
  return {
    desktop: createEmptyDeviceBoxMap(),
    tablet: createEmptyDeviceBoxMap(),
    mobile: createEmptyDeviceBoxMap(),
  };
}

export function sanitizeOffsetMap(raw: unknown): Partial<Record<ElementId, Offset>> {
  const result: Partial<Record<ElementId, Offset>> = {};
  if (!raw || typeof raw !== 'object') return result;

  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!ELEMENT_ID_SET.has(key) || !value || typeof value !== 'object') continue;
    const obj = value as Record<string, unknown>;
    if (
      typeof obj.x === 'number' &&
      Number.isFinite(obj.x) &&
      typeof obj.y === 'number' &&
      Number.isFinite(obj.y)
    ) {
      result[key as ElementId] = { x: Math.round(obj.x), y: Math.round(obj.y) };
    }
  }

  return result;
}

export function sanitizeSizeMap(raw: unknown): Partial<Record<ElementId, Size>> {
  const result: Partial<Record<ElementId, Size>> = {};
  if (!raw || typeof raw !== 'object') return result;

  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!ELEMENT_ID_SET.has(key) || !value || typeof value !== 'object') continue;
    const obj = value as Record<string, unknown>;
    if (
      typeof obj.width === 'number' &&
      Number.isFinite(obj.width) &&
      obj.width > 0 &&
      typeof obj.height === 'number' &&
      Number.isFinite(obj.height) &&
      obj.height > 0
    ) {
      result[key as ElementId] = {
        width: Math.max(1, Math.round(obj.width)),
        height: Math.max(1, Math.round(obj.height)),
      };
    }
  }

  return result;
}

/**
 * Нормализует карту позиций и размеров для всех 3 устройств.
 */
export function sanitizeResponsiveBoxes(
  rawResponsive: unknown,
): Record<DeviceMode, DeviceBoxMap> {
  const resObj =
    rawResponsive && typeof rawResponsive === 'object'
      ? (rawResponsive as Record<string, unknown>)
      : {};

  const rawDesktop =
    resObj.desktop && typeof resObj.desktop === 'object'
      ? (resObj.desktop as Record<string, unknown>)
      : null;

  const readSecondary = (mode: 'tablet' | 'mobile'): DeviceBoxMap => {
    const rawMode =
      resObj[mode] && typeof resObj[mode] === 'object'
        ? (resObj[mode] as Record<string, unknown>)
        : null;
    return {
      offsets: sanitizeOffsetMap(rawMode?.offsets),
      sizes: sanitizeSizeMap(rawMode?.sizes),
    };
  };

  return {
    desktop: {
      offsets: sanitizeOffsetMap(rawDesktop?.offsets),
      sizes: sanitizeSizeMap(rawDesktop?.sizes),
    },
    tablet: readSecondary('tablet'),
    mobile: readSecondary('mobile'),
  };
}

/**
 * Приводит карту позиций и размеров блока к валидному виду для всех 3 устройств.
 */
export function normalizeBlockResponsive(block: CoverBlock): CoverBlock {
  return {
    ...block,
    responsive: sanitizeResponsiveBoxes(block.responsive),
  };
}

export function getDeviceBoxes(block: CoverBlock, device: DeviceMode): DeviceBoxMap {
  const branch = block.responsive?.[device];
  return {
    offsets: branch?.offsets ?? {},
    sizes: branch?.sizes ?? {},
  };
}

export function getElementBoxForDevice(
  block: CoverBlock,
  device: DeviceMode,
  el: ElementId,
): ElementBox {
  const boxes = getDeviceBoxes(block, device);
  return {
    offset: boxes.offsets[el],
    size: boxes.sizes[el],
  };
}

export function hasDeviceBoxOverrides(block: CoverBlock, device: DeviceMode): boolean {
  const boxes = getDeviceBoxes(block, device);
  return Object.keys(boxes.offsets).length > 0 || Object.keys(boxes.sizes).length > 0;
}

export function setElementBoxForDevice(
  block: CoverBlock,
  device: DeviceMode,
  el: ElementId,
  box: ElementBox,
): CoverBlock {
  const current = getDeviceBoxes(block, device);
  const nextOffsets = box.offset ? { ...current.offsets, [el]: box.offset } : current.offsets;
  const nextSizes = box.size ? { ...current.sizes, [el]: box.size } : current.sizes;
  const nextDeviceMap: DeviceBoxMap = {
    offsets: nextOffsets,
    sizes: nextSizes,
  };

  const baseResponsive: ResponsiveBoxes = {
    desktop: getDeviceBoxes(block, 'desktop'),
    tablet: getDeviceBoxes(block, 'tablet'),
    mobile: getDeviceBoxes(block, 'mobile'),
    [device]: nextDeviceMap,
  };

  return {
    ...block,
    responsive: baseResponsive,
  };
}

export function resetDeviceBoxes(block: CoverBlock, device: DeviceMode): CoverBlock {
  const empty = createEmptyDeviceBoxMap();
  const baseResponsive: ResponsiveBoxes = {
    desktop: getDeviceBoxes(block, 'desktop'),
    tablet: getDeviceBoxes(block, 'tablet'),
    mobile: getDeviceBoxes(block, 'mobile'),
    [device]: empty,
  };

  return {
    ...block,
    responsive: baseResponsive,
  };
}
