import './main.css';
import { createRoot, hydrateRoot } from 'react-dom/client';
import type { PageId } from './content';
import { App } from './App';

const el = document.getElementById('app')!;
const app = <App page={(document.documentElement.dataset.page ?? 'home') as PageId} />;
if (el.firstElementChild) hydrateRoot(el, app);
else createRoot(el).render(app);