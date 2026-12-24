import { useState, type ReactNode } from 'react';
import {
  AuthorSection,
  type AuthorAchievementField,
} from '../../../../../core/AuthorSection';
import type {
  AuthorAchievement,
  AuthorBlock,
  AuthorElementId,
  AuthorTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/author.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<AuthorTextId, number>> = {
  desktop: {
    eyebrow: 13,
    name: 40,
    role: 17,
    bio: 17,
    buttonText: 16.5,
  },
  tablet: {
    eyebrow: 13,
    name: 34,
    role: 17,
    bio: 17,
    buttonText: 16.5,
  },
  mobile: {
    eyebrow: 13,
    name: 28,
    role: 17,
    bio: 17,
    buttonText: 16.5,
  },
};

const MIN_SIZE: Record<AuthorElementId, Size> = {
  media: { width: 160, height: 160 },
  eyebrow: { width: 80, height: 20 },
  name: { width: 160, height: 32 },
  role: { width: 160, height: 24 },
  bio: { width: 180, height: 36 },
  achievements: { width: 200, height: 60 },
  button: { width: 120, height: 42 },
};

const ACHIEVEMENT_FIELD_SIZES: Record<AuthorAchievementField, number> = {
  value: 30,
  label: 13.5,
};

interface Props {
  block: AuthorBlock;
  index: number;
  total: number;
}

export function AuthorBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateAuthorAchievement = useBuilderStore((s) => s.updateAuthorAchievement);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: AuthorElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'button' && editingKey === 'buttonText') return true;
    if (id === 'achievements' && editingKey.startsWith('axAch:')) return true;
    return false;
  };

  const renderElement = (
    id: AuthorElementId,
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
        align={block.layout === 'center' ? 'center' : 'left'}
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

  const renderText = (id: AuthorTextId, className: string) => (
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

  const renderAchievementField = (
    item: AuthorAchievement,
    field: AuthorAchievementField,
    className: string,
  ) => {
    const key = `axAch:${item.id}:${field}`;
    return (
      <RichText
        key={key}
        value={item[field]}
        onChange={(html) =>
          updateAuthorAchievement(
            block.id,
            item.id,
            { [field]: html },
            `author:ach:${field}:${block.id}:${item.id}`,
          )
        }
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(e) => setEditingKey(e ? key : null)}
        baseSize={ACHIEVEMENT_FIELD_SIZES[field]}
        className={className}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <AuthorSection
        block={block}
        editorMode={interactive}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
        renderAchievementField={renderAchievementField}
      />
    </div>
  );
}
