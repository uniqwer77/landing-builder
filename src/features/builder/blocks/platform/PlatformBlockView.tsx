import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PlatformSection } from '../../../../../core/PlatformSection';
import type {
  PlatformBlock,
  PlatformBullet,
  PlatformElementId,
  PlatformScreen,
  PlatformTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/platform.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<PlatformTextId, number>> = {
  desktop: {
    eyebrow: 13,
    title: 38,
    description: 18,
    buttonText: 16.5,
  },
  tablet: {
    eyebrow: 13,
    title: 34,
    description: 18,
    buttonText: 16.5,
  },
  mobile: {
    eyebrow: 13,
    title: 30,
    description: 15,
    buttonText: 16.5,
  },
};

const MIN_SIZE: Record<PlatformElementId, Size> = {
  eyebrow: { width: 100, height: 22 },
  title: { width: 140, height: 34 },
  description: { width: 160, height: 28 },
  bullets: { width: 200, height: 48 },
  button: { width: 140, height: 42 },
  media: { width: 240, height: 180 },
};

interface InlinePlainTextProps {
  value: string;
  placeholder?: string;
  className: string;
  editable: boolean;
  editing: boolean;
  onStartEdit: () => void;
  onStopEdit: () => void;
  onChange: (next: string) => void;
}

function InlinePlainText({
  value,
  placeholder,
  className,
  editable,
  editing,
  onStartEdit,
  onStopEdit,
  onChange,
}: InlinePlainTextProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const safeValue = value ?? '';

  useEffect(() => {
    if (!editing) return;
    const el = inputRef.current;
    if (el) {
      el.focus();
      el.select();
    }
  }, [editing]);

  if (editing) {
    return (
      <input
        ref={inputRef}
        type="text"
        className={`${className} pl-inline-input`}
        value={safeValue}
        placeholder={placeholder}
        size={Math.max(safeValue.length + 1, 8)}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onStopEdit}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === 'Escape') {
            e.preventDefault();
            onStopEdit();
          }
        }}
      />
    );
  }

  return (
    <span
      className={editable ? `${className} pl-editable-inline` : className}
      onDoubleClick={(e) => {
        if (!editable) return;
        e.stopPropagation();
        onStartEdit();
      }}
    >
      {safeValue || placeholder || ''}
    </span>
  );
}

interface Props {
  block: PlatformBlock;
  index: number;
  total: number;
}

export function PlatformBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updatePlatformBullet = useBuilderStore((s) => s.updatePlatformBullet);
  const updatePlatformScreen = useBuilderStore((s) => s.updatePlatformScreen);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;
  const isCentered = block.layout === 'big' || block.layout === 'gallery';

  const safeSlideIndex =
    block.screens.length > 0
      ? Math.min(Math.max(activeSlideIndex, 0), block.screens.length - 1)
      : 0;

  const isElementEditing = (id: PlatformElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'button' && editingKey === 'buttonText') return true;
    if (id === 'bullets' && editingKey.startsWith('bullet:')) return true;
    if (id === 'media' && editingKey.startsWith('screen:')) return true;
    return false;
  };

  const renderElement = (
    id: PlatformElementId,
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
        align={isCentered ? 'center' : 'start'}
        disabled={!interactive || activeEdit}
        raised={activeEdit}
        onChange={(box) => setElementBox(block.id, id, box)}
        {...extra}
      >
        {node}
      </ResizableElement>
    );
  };

  const renderText = (id: PlatformTextId, className: string) => (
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

  const renderBulletText = (bullet: PlatformBullet, className: string) => {
    const key = `bullet:${bullet.id}`;
    return (
      <InlinePlainText
        value={bullet.text}
        placeholder="Выгода платформы"
        className={className}
        editable={interactive}
        editing={interactive && editingKey === key}
        onStartEdit={() => setEditingKey(key)}
        onStopEdit={() => setEditingKey(null)}
        onChange={(next) =>
          updatePlatformBullet(
            block.id,
            bullet.id,
            { text: next },
            `pl:bullet:${block.id}:${bullet.id}`,
          )
        }
      />
    );
  };

  const renderScreenCaption = (screen: PlatformScreen, className: string) => {
    const key = `screen:${screen.id}`;
    return (
      <InlinePlainText
        value={screen.caption}
        placeholder="экран платформы"
        className={className}
        editable={interactive}
        editing={interactive && editingKey === key}
        onStartEdit={() => setEditingKey(key)}
        onStopEdit={() => setEditingKey(null)}
        onChange={(next) =>
          updatePlatformScreen(
            block.id,
            screen.id,
            { caption: next },
            `pl:screen:${block.id}:${screen.id}`,
          )
        }
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <PlatformSection
        block={block}
        editorMode={interactive}
        activeSlideIndex={safeSlideIndex}
        onActiveSlideIndexChange={setActiveSlideIndex}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
        renderBulletText={renderBulletText}
        renderScreenCaption={renderScreenCaption}
      />
    </div>
  );
}
