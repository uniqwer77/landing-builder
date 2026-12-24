import { useState, type ReactNode } from 'react';
import {
  TabsSection,
  type TabsItemField,
} from '../../../../../core/TabsSection';
import type {
  Size,
  TabsBlock,
  TabsElementId,
  TabsItem,
  TabsTextId,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/tabs.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<TabsTextId, number>> = {
  desktop: {
    title: 42,
  },
  tablet: {
    title: 34,
  },
  mobile: {
    title: 30,
  },
};

const MIN_SIZE: Record<TabsElementId, Size> = {
  title: { width: 160, height: 32 },
  tabs: { width: 240, height: 140 },
};

interface Props {
  block: TabsBlock;
  index: number;
  total: number;
}

export function TabsBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateTabsItem = useBuilderStore((s) => s.updateTabsItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: TabsElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'tabs' && editingKey.startsWith('tbItem:')) return true;
    return false;
  };

  const renderElement = (
    id: TabsElementId,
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

  const renderText = (id: TabsTextId, className: string) => (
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
    item: TabsItem,
    field: TabsItemField,
    className: string,
  ) => {
    const key = `tbItem:${item.id}:${field}`;
    return (
      <RichText
        key={key}
        value={item[field]}
        onChange={(html) =>
          updateTabsItem(
            block.id,
            item.id,
            { [field]: html },
            `tabs:item:${field}:${block.id}:${item.id}`,
          )
        }
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(e) => setEditingKey(e ? key : null)}
        baseSize={field === 'title' ? 30 : 17}
        className={className}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <TabsSection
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
