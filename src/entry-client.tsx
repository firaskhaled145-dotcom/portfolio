import './main.css';
import { startTransition } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import type { PageId } from './content';
import { App } from './App';

const el = document.getElementById('app')!;
const app = <App page={(document.documentElement.dataset.page ?? 'home') as PageId} />;
/* Als Transition: React übernimmt die fertige Seite in kleinen Schritten und blockiert schwache Handys nicht. */
if (el.firstElementChild) startTransition(() => { hydrateRoot(el, app); });
else createRoot(el).render(app);