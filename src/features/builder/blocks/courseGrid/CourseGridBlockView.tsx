import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  CourseGridSection,
  type CourseGridEditableCardField,
} from '../../../../../core/CourseGridSection';
import type {
  CourseGridBlock,
  CourseGridCard,
  CourseGridElementId,
  CourseGridTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/courseGrid.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<CourseGridTextId, number>> = {
  desktop: {
    eyebrow: 13,
    title: 42,
    subtitle: 18,
  },
  tablet: {
    eyebrow: 13,
    title: 36,
    subtitle: 18,
  },
  mobile: {
    eyebrow: 13,
    title: 30,
    subtitle: 15,
  },
};

const MIN_SIZE: Record<CourseGridElementId, Size> = {
  eyebrow: { width: 80, height: 20 },
  title: { width: 140, height: 32 },
  subtitle: { width: 160, height: 24 },
  grid: { width: 320, height: 260 },
};

interface InlinePlainTextProps {
  value: string;
  className: string;
  style?: CSSProperties;
  tag: 'h3' | 'p' | 'span';
  multiline?: boolean;
  editable: boolean;
  editing: boolean;
  onStartEdit: () => void;
  onStopEdit: () => void;
  onChange: (next: string) => void;
}

function InlinePlainText({
  value,
  className,
  style,
  tag,
  multiline = false,
  editable,
  editing,
  onStartEdit,
  onStopEdit,
  onChange,
}: InlinePlainTextProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const safeValue = value ?? '';

  useEffect(() => {
    if (!editing) return;
    const el = multiline ? textareaRef.current : inputRef.current;
    if (el) {
      el.focus();
      el.select();
    }
  }, [editing, multiline]);

  if (editing) {
    if (multiline) {
      return (
        <textarea
          ref={textareaRef}
          rows={3}
          className={`${className} cg-inline-input`}
          style={style}
          value={safeValue}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onStopEdit}
          onKeyDown={(e) => {
            if (e.key === 'Escape' || (e.key === 'Enter' && !e.shiftKey)) {
              e.preventDefault();
              onStopEdit();
            }
          }}
        />
      );
    }

    return (
      <input
        ref={inputRef}
        type="text"
        className={`${className} cg-inline-input`}
        style={style}
        value={safeValue}
        size={Math.max(safeValue.length + 1, 4)}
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

  const Tag = tag;
  return (
    <Tag
      className={editable ? `${className} cg-editable-inline` : className}
      style={style}
      onDoubleClick={(e) => {
        if (!editable) return;
        e.stopPropagation();
        onStartEdit();
      }}
    >
      {safeValue}
    </Tag>
  );
}

interface Props {
  block: CourseGridBlock;
  index: number;
  total: number;
}

export function CourseGridBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateCourseGridCard = useBuilderStore((s) => s.updateCourseGridCard);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: CourseGridElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'grid' && editingKey.startsWith('card:')) return true;
    return false;
  };

  const renderElement = (
    id: CourseGridElementId,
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

  const renderText = (id: CourseGridTextId, className: string) => (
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

  const renderCardField = (
    card: CourseGridCard,
    field: CourseGridEditableCardField,
    className: string,
    style?: CSSProperties,
  ) => {
    const key = `card:${card.id}:${field}`;
    const tag: 'h3' | 'p' | 'span' =
      field === 'title' ? 'h3' : field === 'description' ? 'p' : 'span';

    return (
      <InlinePlainText
        value={card[field]}
        className={className}
        style={style}
        tag={tag}
        multiline={field === 'description'}
        editable={interactive}
        editing={interactive && editingKey === key}
        onStartEdit={() => setEditingKey(key)}
        onStopEdit={() => setEditingKey(null)}
        onChange={(next) =>
          updateCourseGridCard(
            block.id,
            card.id,
            { [field]: next },
            `cg:card:${field}:${block.id}:${card.id}`,
          )
        }
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <CourseGridSection
        block={block}
        editorMode={interactive}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
        renderCardField={renderCardField}
      />
    </div>
  );
}
