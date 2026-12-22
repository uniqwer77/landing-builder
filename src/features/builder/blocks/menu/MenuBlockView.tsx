import { useState, type ReactNode } from 'react';
import { MenuSection } from '../../../../../core/MenuSection';
import type {
  MenuBlock,
  MenuElementId,
  MenuNavItem,
  MenuTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/menu.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<MenuTextId, number>> = {
  desktop: {
    logoText: 22,
    phone: 15,
    buttonText: 14.5,
  },
  tablet: {
    logoText: 22,
    phone: 15,
    buttonText: 14.5,
  },
  mobile: {
    logoText: 22,
    phone: 15,
    buttonText: 14.5,
  },
};

const MIN_SIZE: Record<MenuElementId, Size> = {
  logo: { width: 64, height: 28 },
  nav: { width: 160, height: 24 },
  right: { width: 110, height: 36 },
};

interface Props {
  block: MenuBlock;
  index: number;
  total: number;
}

export function MenuBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateMenuItem = useBuilderStore((s) => s.updateMenuItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: MenuElementId): boolean => {
    if (!editingKey) return false;
    if (id === 'logo' && editingKey === 'logoText') return true;
    if (id === 'nav' && editingKey.startsWith('menu:')) return true;
    if (id === 'right' && (editingKey === 'phone' || editingKey === 'buttonText')) return true;
    return false;
  };

  const renderElement = (
    id: MenuElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => {
    const activeEdit = isElementEditing(id);
    const align =
      id === 'nav' && block.align === 'center' ? 'center' : 'start';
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

  const renderText = (id: MenuTextId, className: string) => (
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

  const renderNavItem = (item: MenuNavItem, className: string) => {
    const key = `menu:${item.id}`;
    return (
      <RichText
        key={key}
        value={item.label}
        onChange={(html) =>
          updateMenuItem(
            block.id,
            item.id,
            { label: html },
            `menu:item:label:${block.id}:${item.id}`,
          )
        }
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(e) => setEditingKey(e ? key : null)}
        baseSize={15}
        className={className}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <MenuSection
        block={block}
        editorMode={interactive}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
        renderNavItem={renderNavItem}
      />
    </div>
  );
}
