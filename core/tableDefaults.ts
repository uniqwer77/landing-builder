import type { TableBlock, TableRow } from './types';

export const DEFAULT_TABLE_HEADER_ROW = 'Параметр | Онлайн | Очно';

export function parseTableCells(raw: string): string[] {
  return raw.split('|').map((cell) => cell.trim());
}

export function formatTableCells(cells: string[]): string {
  return cells.map((cell) => cell.trim()).join(' | ');
}

export const createDefaultTableRows = (): TableRow[] => [
  {
    id: 'tb-row-1',
    cells: 'Длительность урока | 60 минут | 90 минут',
  },
  {
    id: 'tb-row-2',
    cells: 'Размер группы | до 6 | до 8',
  },
  {
    id: 'tb-row-3',
    cells: 'Запись занятий | Да | Нет',
  },
  {
    id: 'tb-row-4',
    cells: 'Стоимость в месяц | 4 900 ₽ | 5 600 ₽',
  },
];

export const createNewTableRow = (columnCount = 3, index?: number): TableRow => {
  const safeCols = Math.max(1, columnCount);
  const cells = Array.from({ length: safeCols }, (_, colIdx) =>
    colIdx === 0 ? `Параметр${index ? ` ${index}` : ''}` : '—',
  );
  return {
    id: `tb-row-${crypto.randomUUID().slice(0, 8)}`,
    cells: formatTableCells(cells),
  };
};

export const createTable = (): TableBlock => ({
  id: crypto.randomUUID(),
  type: 'table',
  layout: 'striped',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  content: {
    title: '<p>Сравнение форматов</p>',
    subtitle: '',
  },
  headerRow: DEFAULT_TABLE_HEADER_ROW,
  rows: createDefaultTableRows(),
  offsets: {},
  sizes: {},
  hidden: false,
});
