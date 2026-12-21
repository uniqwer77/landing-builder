import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  CarouselSection,
  type CarouselEditableCourseField,
} from '../../../../../core/CarouselSection';
import type {
  CarouselBlock,
  CarouselCourse,
  CarouselElementId,
  CarouselTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/carousel.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<CarouselTextId, number>> = {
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

const MIN_SIZE: Record<CarouselElementId, Size> = {
  eyebrow: { width: 80, height: 20 },
  title: { width: 140, height: 32 },
  subtitle: { width: 160, height: 24 },
  carousel: { width: 320, height: 320 },
};

interface InlinePlainTextProps {
  value: string;
  className: string;
  asHeading?: boolean;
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
  asHeading = false,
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
          className={`${className} cr-inline-input`}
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
        className={`${className} cr-inline-input`}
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

  const Tag = asHeading ? 'h3' : 'span';

  return (
    <Tag
      className={editable ? `${className} cr-editable-inline` : className}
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
  block: CarouselBlock;
  index: number;
  total: number;
}

export function CarouselBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateCarouselCourse = useBuilderStore((s) => s.updateCarouselCourse);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  useEffect(() => {
    const onFocusSlide = (e: Event) => {
      const detail = (e as CustomEvent<{ blockId?: string; index?: number }>).detail;
      if (detail?.blockId === block.id && typeof detail.index === 'number') {
        setActiveIndex(detail.index);
      }
    };
    window.addEventListener('lb:carousel-focus', onFocusSlide);
    return () => window.removeEventListener('lb:carousel-focus', onFocusSlide);
  }, [block.id]);

  const safeActiveIndex =
    block.courses.length > 0
      ? Math.min(Math.max(activeIndex, 0), block.courses.length - 1)
      : 0;

  const isElementEditing = (id: CarouselElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'carousel' && editingKey.startsWith('course:')) return true;
    return false;
  };

  const renderElement = (
    id: CarouselElementId,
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

  const renderText = (id: CarouselTextId, className: string) => (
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

  const renderCourseField = (
    course: CarouselCourse,
    field: CarouselEditableCourseField,
    className: string,
  ) => {
    const key = `course:${course.id}:${field}`;
    return (
      <InlinePlainText
        value={course[field]}
        className={className}
        asHeading={field === 'title'}
        multiline={field === 'description'}
        editable={interactive}
        editing={interactive && editingKey === key}
        onStartEdit={() => setEditingKey(key)}
        onStopEdit={() => setEditingKey(null)}
        onChange={(next) =>
          updateCarouselCourse(
            block.id,
            course.id,
            { [field]: next },
            `cr:course:${field}:${block.id}:${course.id}`,
          )
        }
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <CarouselSection
        block={block}
        editorMode={interactive}
        activeIndex={safeActiveIndex}
        onActiveIndexChange={setActiveIndex}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
        renderCourseField={renderCourseField}
      />
    </div>
  );
}
