import { useState, type ReactNode } from 'react';
import {
  LocationsSection,
  type LocationsItemField,
} from '../../../../../core/LocationsSection';
import type {
  LocationsBlock,
  LocationsElementId,
  LocationsItem,
  LocationsTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/locations.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<LocationsTextId, number>> = {
  desktop: {
    eyebrow: 13,
    title: 42,
    subtitle: 18,
  },
  tablet: {
    eyebrow: 13,
    title: 36,
    subtitle: 17,
  },
  mobile: {
    eyebrow: 13,
    title: 30,
    subtitle: 15,
  },
};

const MIN_SIZE: Record<LocationsElementId, Size> = {
  eyebrow: { width: 80, height: 20 },
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 24 },
  content: { width: 280, height: 180 },
};

interface Props {
  block: LocationsBlock;
  index: number;
  total: number;
}

export function LocationsBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateLocationsItem = useBuilderStore((s) => s.updateLocationsItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;
  const isCenteredHead = block.layout === 'top' || block.layout === 'cards';

  const isElementEditing = (id: LocationsElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'content' && editingKey.startsWith('loc:')) return true;
    return false;
  };

  const renderElement = (
    id: LocationsElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => {
    const activeEdit = isElementEditing(id);
    const align = id === 'content' ? 'center' : isCenteredHead ? 'center' : 'start';
    return (
      <ResizableElement
        elementId={id}
        bounds={boundsSelector}
        offset={block.offsets[id]}
        size={block.sizes[id]}
        minWidth={MIN_SIZE[id].width}
        minHeight={MIN_SIZE[id].height}
        align={align}
        fullWidth={extra?.fullWidth}
        lockAspectRatio={extra?.lockAspectRatio}
        disabled={!interactive || activeEdit}
        raised={activeEdit}
        onChange={(box) => setElementBox(block.id, id, box)}
      >
        {node}
      </ResizableElement>
    );
  };

  const renderText = (id: LocationsTextId, className: string) => (
    <RichText
      value={block.content[id]}
      onChange={(html) => updateContent(block.id, id, html)}
      editable={interactive}
      editing={interactive && editingKey === id}
      onEditingChange={(e) => setEditingKey(e ? id : null)}
      baseSize={TEXT_SIZES_BY_DEVICE[device][id]}
      className={className}
    />
  );

  const getItemFieldSize = (field: LocationsItemField): number => {
    switch (field) {
      case 'name':
        return block.layout === 'cards' ? 18 : 17;
      case 'address':
        return 14;
      case 'phone':
      case 'hours':
        return 13;
    }
  };

  const renderItemField = (
    item: LocationsItem,
    field: LocationsItemField,
    className: string,
  ) => {
    const key = `loc:${item.id}:${field}`;
    return (
      <RichText
        key={key}
        value={item[field]}
        onChange={(html) =>
          updateLocationsItem(
            block.id,
            item.id,
            { [field]: html },
            `locations:item:${field}:${block.id}:${item.id}`,
          )
        }
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(e) => setEditingKey(e ? key : null)}
        baseSize={getItemFieldSize(field)}
        className={className}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <LocationsSection
        block={block}
        editorMode={interactive}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
        renderItemField={renderItemField}
      />
    </div>
  );
}
