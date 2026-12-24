import { useState, type ReactNode } from 'react';
import { MapSection } from '../../../../../core/MapSection';
import type {
  MapBlock,
  MapElementId,
  MapTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/map.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<MapTextId, number>> = {
  desktop: {
    title: 42,
    subtitle: 16,
    address: 15.5,
    hint: 13.5,
    buttonText: 14,
  },
  tablet: {
    title: 36,
    subtitle: 16,
    address: 15.5,
    hint: 13.5,
    buttonText: 14,
  },
  mobile: {
    title: 30,
    subtitle: 15,
    address: 15.5,
    hint: 13.5,
    buttonText: 14,
  },
};

const MIN_SIZE: Record<MapElementId, Size> = {
  title: { width: 140, height: 32 },
  subtitle: { width: 140, height: 22 },
  map: { width: 280, height: 220 },
};

interface Props {
  block: MapBlock;
  index: number;
  total: number;
}

export function MapBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<MapTextId | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: MapElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'map') {
      if (editingKey === 'address' || editingKey === 'hint' || editingKey === 'buttonText') {
        return true;
      }
      if (block.view === 'full' && (editingKey === 'title' || editingKey === 'subtitle')) {
        return true;
      }
    }
    return false;
  };

  const renderElement = (
    id: MapElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => {
    const activeEdit = isElementEditing(id);
    return (
      <ResizableElement
        elementId={id}
        bounds={boundsSelector}
        offset={block.offsets[id]}
        size={block.sizes[id]}
        minWidth={MIN_SIZE[id].width}
        minHeight={MIN_SIZE[id].height}
        align="center"
        disabled={!interactive || activeEdit}
        raised={activeEdit}
        onChange={(box) => setElementBox(block.id, id, box)}
        {...extra}
      >
        {node}
      </ResizableElement>
    );
  };

  const renderText = (key: MapTextId, className: string) => {
    const baseSize =
      key === 'title' && block.view === 'full' ? 20 : TEXT_SIZES_BY_DEVICE[device][key];
    return (
      <RichText
        key={`${block.id}:${key}`}
        value={block.content[key]}
        className={className}
        baseSize={baseSize}
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(ed) => setEditingKey(ed ? key : null)}
        onChange={(html) => updateContent(block.id, key, html)}
      />
    );
  };

  return (
    <MapSection
      block={block}
      renderText={renderText}
      renderElement={renderElement}
      editorMode={interactive}
      wrapperProps={{
        'data-block-id': block.id,
        'data-selected': selected && interactive ? 'true' : undefined,
        'data-hidden': block.hidden ? 'true' : undefined,
        onPointerDown: interactive ? () => selectBlock(block.id) : undefined,
      } as React.HTMLAttributes<HTMLElement>}
    >
      {selected && interactive && (
        <BlockToolbar block={block} index={index} total={total} />
      )}
    </MapSection>
  );
}
