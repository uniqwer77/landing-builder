import { useState, type ReactNode } from 'react';
import {
  BonusesSection,
  type BonusItemField,
} from '../../../../../core/BonusesSection';
import type {
  BonusesBlock,
  BonusesElementId,
  BonusesTextId,
  BonusItem,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/bonuses.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<BonusesTextId, number>> = {
  desktop: {
    title: 42,
    subtitle: 17,
    totalLabel: 18,
    totalSum: 18,
  },
  tablet: {
    title: 34,
    subtitle: 17,
    totalLabel: 18,
    totalSum: 18,
  },
  mobile: {
    title: 30,
    subtitle: 17,
    totalLabel: 18,
    totalSum: 18,
  },
};

const MIN_SIZE: Record<BonusesElementId, Size> = {
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 28 },
  items: { width: 240, height: 140 },
  summary: { width: 240, height: 64 },
};

const ITEM_FIELD_SIZES: Record<BonusItemField, number> = {
  title: 20,
  description: 15,
  value: 13,
};

interface Props {
  block: BonusesBlock;
  index: number;
  total: number;
}

export function BonusesBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateBonusItem = useBuilderStore((s) => s.updateBonusItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: BonusesElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'items' && editingKey.startsWith('bnItem:')) return true;
    if (id === 'summary' && (editingKey === 'totalLabel' || editingKey === 'totalSum')) {
      return true;
    }
    return false;
  };

  const renderElement = (
    id: BonusesElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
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
        fullWidth={extra?.fullWidth}
        disabled={!interactive || activeEdit}
        raised={activeEdit}
        onChange={(box) => setElementBox(block.id, id, box)}
      >
        {node}
      </ResizableElement>
    );
  };

  const renderText = (id: BonusesTextId, className: string) => (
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

  const renderItemField = (
    item: BonusItem,
    field: BonusItemField,
    className: string,
  ) => {
    const key = `bnItem:${item.id}:${field}`;
    return (
      <RichText
        key={key}
        value={item[field]}
        onChange={(html) =>
          updateBonusItem(
            block.id,
            item.id,
            { [field]: html },
            `bonuses:item:${field}:${block.id}:${item.id}`,
          )
        }
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(e) => setEditingKey(e ? key : null)}
        baseSize={ITEM_FIELD_SIZES[field]}
        className={className}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <BonusesSection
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
