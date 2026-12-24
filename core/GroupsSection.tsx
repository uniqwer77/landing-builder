import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { LOW_SEATS_THRESHOLD } from './groupsDefaults';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  GroupItem,
  GroupsBlock,
  GroupsElementId,
  GroupsTextId,
  SiteStyle,
} from './types';
import './groups.css';

export interface GroupsSlots {
  renderText?: (id: GroupsTextId, className: string) => ReactNode;
  renderElement?: (
    id: GroupsElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends GroupsSlots {
  block: GroupsBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function GroupsSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: GroupsTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: GroupsElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
      const o = block.offsets[id];
      const s = block.sizes[id];
      const boxStyle: CSSProperties | undefined =
        o || s
          ? {
              ...(o ? { transform: `translate(${o.x}px, ${o.y}px)` } : {}),
              ...(s ? { width: `${s.width}px`, height: `${s.height}px` } : {}),
            }
          : undefined;
      return (
        <div className="gp-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="gp-item-box"
            data-full={extra?.fullWidth ? 'true' : undefined}
            style={boxStyle}
          >
            {node}
          </div>
        </div>
      );
    });

  const baseVars = siteStyle
    ? (buildSiteStyleVars(siteStyle) as Record<string, string | number>)
    : {};
  const customAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';
  const sectionStyle: CSSProperties | undefined =
    Object.keys(baseVars).length > 0 || customAccent
      ? ({
          ...baseVars,
          ...(customAccent
            ? {
                '--gp-accent-override': customAccent,
                '--gp-accent-fg-override': '#ffffff',
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;

  const handleGroupClick = (item: GroupItem) => {
    if (editorMode) return;
    try {
      window.dispatchEvent(
        new CustomEvent('lb:groups-select', {
          detail: {
            blockId: block.id,
            groupId: item.id,
            name: item.name,
            age: item.age,
            start: item.start,
            days: item.days,
            time: item.time,
            seats: item.seats,
            price: item.price,
          },
        }),
      );
    } catch {
      // ignore in non-browser environments
    }
    const leadForm = document.querySelector('[data-block-type="leadForm"]');
    if (leadForm && typeof leadForm.scrollIntoView === 'function') {
      leadForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderSeats = (seats: number) => {
    const safeSeats = Number.isFinite(seats) ? Math.max(0, Math.round(seats)) : 0;
    const isFew = safeSeats <= LOW_SEATS_THRESHOLD;
    return (
      <span className={isFew ? 'gp-seats gp-seats-few' : 'gp-seats'}>
        {safeSeats}
      </span>
    );
  };

  const renderButton = (item: GroupItem, index: number, className: string) => (
    <button
      type="button"
      className={className}
      data-gp-cta=""
      data-gp-id={item.id}
      data-gp-name={item.name}
      data-gp-age={item.age}
      data-gp-start={item.start}
      data-gp-days={item.days}
      data-gp-time={item.time}
      data-gp-seats={item.seats}
      data-gp-price={item.price}
      onClick={() => handleGroupClick(item)}
    >
      {index === 0 ? (
        text('buttonText', 'gp-btn-label')
      ) : (
        <span
          className="gp-btn-label"
          dangerouslySetInnerHTML={{ __html: block.content.buttonText }}
        />
      )}
    </button>
  );

  const listNode =
    block.groups.length === 0 ? (
      <div className="gp-empty">Добавьте группы в панели настроек справа</div>
    ) : block.layout === 'table' ? (
      <div className="gp-table-scroll">
        <table className="gp-table">
          <thead>
            <tr>
              <th>Группа</th>
              <th>Старт</th>
              <th className="gp-col-days">Дни и время</th>
              <th>Мест</th>
              <th>Цена</th>
              <th aria-label="Действие" />
            </tr>
          </thead>
          <tbody>
            {block.groups.map((item, idx) => (
              <tr key={item.id}>
                <td className="gp-td-name">
                  <div className="gp-name">{item.name}</div>
                  {item.age && <div className="gp-sub">{item.age}</div>}
                </td>
                <td className="gp-td-start">{item.start}</td>
                <td className="gp-td-days gp-col-days">
                  <div>{item.days}</div>
                  {item.time && <div className="gp-sub">{item.time}</div>}
                </td>
                <td className="gp-td-seats">{renderSeats(item.seats)}</td>
                <td className="gp-td-price">{item.price}</td>
                <td className="gp-td-action">
                  {renderButton(item, idx, 'gp-btn gp-table-btn')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ) : (
      <div className="gp-cards">
        {block.groups.map((item, idx) => (
          <article key={item.id} className="gp-card" data-site-rect>
            <h3 className="gp-card-name">{item.name}</h3>
            {item.age && <div className="gp-card-age">{item.age}</div>}

            <div className="gp-card-rows">
              <div className="gp-card-row">
                <span className="gp-card-key">Старт</span>
                <span className="gp-card-val">{item.start}</span>
              </div>
              <div className="gp-card-row">
                <span className="gp-card-key">Дни</span>
                <span className="gp-card-val">{item.days}</span>
              </div>
              <div className="gp-card-row">
                <span className="gp-card-key">Время</span>
                <span className="gp-card-val">{item.time}</span>
              </div>
              <div className="gp-card-row">
                <span className="gp-card-key">Мест</span>
                {renderSeats(item.seats)}
              </div>
            </div>

            <div className="gp-card-price">{item.price}</div>
            {renderButton(item, idx, 'gp-btn gp-card-btn')}
          </article>
        ))}
      </div>
    );

  return (
    <section
      className="gp-block"
      data-block-id={block.id}
      data-block-type="groups"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <div className="gp-hidden-badge">
          <EyeOff size={13} />
          Блок скрыт — не виден в превью и публикации
        </div>
      )}

      <div className="gp-wrap">
        <div className="gp-inner">
          <div className="gp-stack">
            {(showTitle || showSubtitle) && (
              <div className="gp-head">
                {showTitle && slot('title', text('title', 'gp-title'))}
                {showSubtitle && slot('subtitle', text('subtitle', 'gp-subtitle'))}
              </div>
            )}

            <div className="gp-content-wrap">
              {slot('list', listNode, { fullWidth: true })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
