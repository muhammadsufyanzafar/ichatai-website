import { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import NotFound from '@/pages/not-found';
import Home from '@/pages/home';
import Privacy from '@/pages/privacy';
import Terms from '@/pages/terms';
import ReleaseNotes from '@/pages/release-notes';
import About from '@/pages/about';
import Contact from '@/pages/contact';
import ServiceStatus from '@/pages/service-status';
import { PAGES } from '@/lib/pages';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';

const queryClient = new QueryClient();

/** A new page starts at its top, or at the part named after the # in the address. */
function usePageStart() {
  const [location] = useLocation();
  useEffect(() => {
    document.title = (PAGES[location.replace(/(.)\/$/, '$1')] ?? { title: 'Page not found - iChatAI' }).title;
    const part = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (part) part.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);
}

function Router() {
  usePageStart();
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route path="/release-notes" component={ReleaseNotes} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      {/* The app opens this address: keep it. */}
      <Route path="/service-status" component={ServiceStatus} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
        <WouterRouter base={(import.meta.env.BASE_URL ?? '/').replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
