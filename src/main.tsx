import {createRoot} from 'react-dom/client';
import { lazy, Suspense } from 'react';
import App from './App.tsx';
const FindCleanerPage = lazy(() => import('./FindCleanerPage'));
import './index.css';

createRoot(document.getElementById('root')!).render(window.location.pathname.replace(/\/+$/, '') === '/find-a-cleaner'
  ? <Suspense fallback={<div role="status" className="route-loading">Opening your request…</div>}><FindCleanerPage /></Suspense>
  : <App />);
