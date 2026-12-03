import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Dev only: drop the server-linked stylesheet now that Vite's HMR-managed copy is loaded.
if (import.meta.hot) document.querySelector('link[data-ssr-dev-css]')?.remove();

// Enable scroll-reveal styles only when JS runs and the visitor hasn't asked for reduced motion.
// Without this class every element renders fully visible (SSR, crawlers, no-JS).
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('reveal-ready');
}

const container = document.getElementById('root')!;
const initialPath = window.location.pathname || '/';

if (container.hasChildNodes() && container.innerHTML.trim() !== '<!--SSR_HTML-->') {
  hydrateRoot(container, <App initialPath={initialPath} />);
} else {
  createRoot(container).render(<App initialPath={initialPath} />);
}
