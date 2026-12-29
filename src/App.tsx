import React from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { resolvePageByPath, splitLocale } from './data/pagesRegistry';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LanguageBar } from './components/LanguageSwitch';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { ChatLauncher } from './components/ChatLauncher';
import { HomePage } from './pages/HomePage';
import { ProductOverviewPage } from './pages/ProductOverviewPage';
import { PricingPage } from './pages/PricingPage';
import { BookDemoPage } from './pages/BookDemoPage';
import { ContactPage } from './pages/ContactPage';
import { ComparePage } from './pages/ComparePage';
import { GenericContentPage } from './pages/GenericContentPage';
import { STRATEGIC_PAGE_PATHS, StrategicPage } from './pages/StrategicPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { IntegrationsPage } from './pages/IntegrationsPage';

function AppShell() {
  const { pathname } = useRouter();
  const page = resolvePageByPath(pathname);

  let content: React.ReactNode;
  if (!page) {
    content = <NotFoundPage />;
  } else if (page.blog?.kind === 'index') {
    content = <BlogIndexPage key={page.path} page={page} />;
  } else if (page.blog?.kind === 'post') {
    content = <BlogPostPage key={page.path} page={page} />;
  } else if (page.category === 'home') {
    content = <HomePage page={page} />;
  } else if (STRATEGIC_PAGE_PATHS.includes(page.path.replace(/^\/de(?=\/)/, ''))) {
    content = <StrategicPage page={page} />;
  } else if (page.path === '/integrations' || page.path === '/de/integrations') {
    content = <IntegrationsPage page={page} />;
  } else if (page.path === '/product') {
    content = <ProductOverviewPage page={page} />;
  } else if (page.path === '/pricing' || page.path === '/de/pricing') {
    content = <PricingPage page={page} />;
  } else if (page.path === '/book-a-demo' || page.path === '/de/book-a-demo') {
    content = <BookDemoPage page={page} />;
  } else if (page.category === 'contact') {
    content = <ContactPage page={page} />;
  } else if (page.category === 'compare' || page.category === 'alternatives') {
    content = <ComparePage page={page} />;
  } else {
    content = <GenericContentPage page={page} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 btn-primary px-3 py-2 text-xs"
      >
        {splitLocale(pathname).locale === 'de' ? 'Zum Inhalt springen' : 'Skip to main content'}
      </a>
      <LanguageBar />
      <Navbar />
      <main id="main-content" className="flex-1">
        {content}
      </main>
      <Footer />
      <ChatLauncher />
      <CookieConsentBanner />
</div>
  );
}

export default function App({ initialPath }: { initialPath?: string }) {
  const resolvedInitialPath =
    initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');

  return (
    <RouterProvider initialPath={resolvedInitialPath}>
      <AppShell />
    </RouterProvider>
  );
}
