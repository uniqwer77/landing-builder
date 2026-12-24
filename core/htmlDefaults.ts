import type { HtmlBlock } from './types';

export function createHtml(): HtmlBlock {
  return {
    id: crypto.randomUUID(),
    type: 'html',
    theme: 'dark',
    fullWidth: false,
    spacing: 'normal',
    contentWidth: 'normal',
    code: '',
    hidden: false,
  };
}
