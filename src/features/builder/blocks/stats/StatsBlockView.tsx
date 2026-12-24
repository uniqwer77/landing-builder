import { useState, type ReactNode } from 'react';
import { StatsSection } from '../../../../../core/StatsSection';
import type {
  Size,
  StatsBlock,
  StatsElementId,
  StatsMetric,
  StatsTextId,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/stats.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<StatsTextId, number>> = {
  desktop: {
    title: 42,
    subtitle: 17,
  },
  tablet: {
    title: 36,
    subtitle: 17,
  },
  mobile: {
    title: 30,
    subtitle: 15,
  },
};

const METRIC_SIZES_BY_DEVICE: Record<DeviceMode, Record<'value' | 'suffix' | 'label', number>> = {
  desktop: {
    value: 58,
    suffix: 29,
    label: 15,
  },
  tablet: {
    value: 50,
    suffix: 25,
    label: 15,
  },
  mobile: {
    value: 42,
    suffix: 21,
    label: 15,
  },
};

const MIN_SIZE: Record<StatsElementId, Size> = {
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 24 },
  grid: { width: 260, height: 96 },
};

interface Props {
  block: StatsBlock;
  index: number;
  total: number;
}

export function StatsBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateStatsMetric = useBuilderStore((s) => s.updateStatsMetric);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: StatsElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'grid' && editingKey.startsWith('metric:')) return true;
    return false;
  };

  const renderElement = (
    id: StatsElementId,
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

  const renderText = (id: StatsTextId, className: string) => (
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

  const renderMetricField = (
    metric: StatsMetric,
    field: 'value' | 'suffix' | 'label',
    className: string,
  ) => {
    const key = `metric:${metric.id}:${field}`;
    return (
      <RichText
        key={key}
        value={metric[field]}
        onChange={(html) =>
          updateStatsMetric(
            block.id,
            metric.id,
            { [field]: html },
            `stats:metric:${field}:${block.id}:${metric.id}`,
          )
        }
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(e) => setEditingKey(e ? key : null)}
        baseSize={METRIC_SIZES_BY_DEVICE[device][field]}
        className={className}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <StatsSection
        block={block}
        editorMode={interactive}
        editingKey={interactive ? editingKey : null}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
        renderMetricField={renderMetricField}
      />
    </div>
  );
}
