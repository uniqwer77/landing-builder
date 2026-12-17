import { useState, type ReactNode } from 'react';
import { LeadFormSection } from '../../../../../core/LeadFormSection';
import type {
  LeadFormBlock,
  LeadFormElementId,
  LeadFormTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/leadForm.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<LeadFormTextId, number>> = {
  desktop: {
    eyebrow: 13,
    title: 40,
    subtitle: 18,
    formTitle: 22,
    formSubtitle: 14,
    submitButton: 17,
    privacyNote: 12,
  },
  tablet: {
    eyebrow: 13,
    title: 34,
    subtitle: 18,
    formTitle: 22,
    formSubtitle: 14,
    submitButton: 17,
    privacyNote: 12,
  },
  mobile: {
    eyebrow: 13,
    title: 29,
    subtitle: 16,
    formTitle: 22,
    formSubtitle: 14,
    submitButton: 17,
    privacyNote: 12,
  },
};

const CARD_TEXT_IDS: ReadonlySet<string> = new Set([
  'formTitle',
  'formSubtitle',
  'submitButton',
  'privacyNote',
]);

const MIN_SIZE: Record<LeadFormElementId, Size> = {
  eyebrow: { width: 96, height: 20 },
  title: { width: 140, height: 30 },
  subtitle: { width: 160, height: 24 },
  perks: { width: 180, height: 36 },
  formCard: { width: 280, height: 260 },
};

interface Props {
  block: LeadFormBlock;
  index: number;
  total: number;
}

export function LeadFormBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const forceSuccessPreview = useBuilderStore((s) => s.successPreviewBlockId === block.id);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateLeadFormPerk = useBuilderStore((s) => s.updateLeadFormPerk);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: LeadFormElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'perks' && editingKey.startsWith('perk:')) return true;
    if (id === 'formCard' && CARD_TEXT_IDS.has(editingKey)) return true;
    return false;
  };

  const renderElement = (
    id: LeadFormElementId,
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
        align={block.layout === 'card' && id !== 'formCard' ? 'center' : 'start'}
        disabled={!interactive || activeEdit}
        raised={activeEdit}
        onChange={(box) => setElementBox(block.id, id, box)}
        {...extra}
      >
        {node}
      </ResizableElement>
    );
  };

  const renderText = (id: LeadFormTextId, className: string) => (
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

  const renderPerkText = (perkIndex: number, html: string, className: string) => {
    const key = `perk:${perkIndex}`;
    return (
      <RichText
        value={html}
        onChange={(nextHtml) => updateLeadFormPerk(block.id, perkIndex, nextHtml)}
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(e) => setEditingKey(e ? key : null)}
        baseSize={16}
        className={className}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <LeadFormSection
        block={block}
        editorMode={interactive}
        forceSuccessPreview={interactive && forceSuccessPreview}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
        renderPerkText={renderPerkText}
      />
    </div>
  );
}
