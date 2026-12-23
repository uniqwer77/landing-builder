import { useEffect, useRef, useState, type ReactNode } from 'react';
import { LogosSection } from '../../../../../core/LogosSection';
import type {
  LogosBlock,
  LogosElementId,
  LogosItem,
  LogosTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/logos.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<LogosTextId, number>> = {
  desktop: {
    label: 13.5,
  },
  tablet: {
    label: 13.5,
  },
  mobile: {
    label: 13,
  },
};

const MIN_SIZE: Record<LogosElementId, Size> = {
  label: { width: 100, height: 22 },
  logos: { width: 260, height: 74 },
};

interface InlinePlainTextProps {
  value: string;
  className: string;
  editable: boolean;
  editing: boolean;
  onStartEdit: () => void;
  onStopEdit: () => void;
  onChange: (next: string) => void;
}

function InlinePlainText({
  value,
  className,
  editable,
  editing,
  onStartEdit,
  onStopEdit,
  onChange,
}: InlinePlainTextProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  if (editing) {
    return (
      <input
        ref={inputRef}
        type="text"
        className={`${className} lg-inline-input`}
        value={value}
        size={Math.max(value.length + 1, 4)}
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
      className={editable ? `${className} lg-editable-inline` : className}
      onDoubleClick={(e) => {
        if (!editable) return;
        e.stopPropagation();
        onStartEdit();
      }}
    >
      {value || 'Партнёр'}
    </span>
  );
}

interface Props {
  block: LogosBlock;
  index: number;
  total: number;
}

export function LogosBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateLogosItem = useBuilderStore((s) => s.updateLogosItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: LogosElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'logos' && editingKey.startsWith('logo:')) return true;
    return false;
  };

  const renderElement = (
    id: LogosElementId,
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

  const renderText = (key: LogosTextId, className: string) => (
    <RichText
      key={`${block.id}:${key}`}
      value={block.content[key]}
      className={className}
      baseSize={TEXT_SIZES_BY_DEVICE[device][key]}
      editable={interactive}
      editing={interactive && editingKey === key}
      onEditingChange={(ed) => setEditingKey(ed ? key : null)}
      onChange={(html) => updateContent(block.id, key, html)}
    />
  );

  const renderItem = (item: LogosItem, duplicate = false) => {
    if (item.image) {
      return (
        <img
          className="lg-card-img"
          src={item.image}
          alt={item.name || 'Логотип партнёра'}
          loading="lazy"
        />
      );
    }

    if (duplicate) {
      return <span className="lg-card-name">{item.name || 'Партнёр'}</span>;
    }

    const editKey = `logo:${item.id}`;
    return (
      <InlinePlainText
        value={item.name}
        className="lg-card-name"
        editable={interactive}
        editing={editingKey === editKey}
        onStartEdit={() => setEditingKey(editKey)}
        onStopEdit={() => setEditingKey((cur) => (cur === editKey ? null : cur))}
        onChange={(name) =>
          updateLogosItem(
            block.id,
            item.id,
            { name },
            `logos:item:name:${block.id}:${item.id}`,
          )
        }
      />
    );
  };

  return (
    <LogosSection
      block={block}
      renderText={renderText}
      renderItem={renderItem}
      renderElement={renderElement}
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
    </LogosSection>
  );
}
