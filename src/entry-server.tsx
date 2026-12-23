import { renderToString } from 'react-dom/server';
import { App } from './App';
import type { PageId } from './content';

export { content } from './content';
export const render = (page: PageId) => renderToString(<App page={page} />);