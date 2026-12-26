import { ReactNode } from 'react';
import { Navbar } from './navbar';
import { Notice } from './notice';
import { Footer } from './footer';
import { BackToTop } from './back-to-top';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 btn btn-main">Skip to the content</a>
      <Navbar />
      <Notice />
      <main id="main" tabIndex={-1} className="flex-1 overflow-x-clip break-words outline-none">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
