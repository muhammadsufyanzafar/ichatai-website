import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { Link, useLocation } from 'wouter';
import { useTheme } from 'next-themes';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useStore } from '@/lib/status';
import { lessMotion } from './seen';

const NAV_LINKS = [
  { href: '/#features', label: 'Features' },
  { href: '/#models', label: 'Models' },
  { href: '/#faq', label: 'Questions' },
  { href: '/release-notes', label: 'Release notes' },
  { href: '/service-status', label: 'App health' },
  { href: '/contact', label: 'Contact' },
];

export function NavLink({ href, label, className = '', onClick }: { href: string; label: string; className?: string; onClick?: () => void }) {
  const [location] = useLocation();
  const current = location === href;
  const look = `${className} transition-colors ${current ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`;
  // On the home page a plain link does it: the browser scrolls and remembers the place.
  if (location === '/' && href.startsWith('/#')) return <a href={href.slice(1)} className={look} onClick={onClick}>{label}</a>;
  return <Link href={href} className={look} aria-current={current ? 'page' : undefined} onClick={onClick}>{label}</Link>;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const { resolvedTheme, setTheme } = useTheme();
  const store = useStore();
  const dark = resolvedTheme !== 'light';

  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  const switchTheme = () => {
    const change = () => setTheme(dark ? 'light' : 'dark');
    if (!document.startViewTransition || lessMotion()) change();
    else document.startViewTransition(() => flushSync(change));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
          <img src="/logo.png" alt="" width={36} height={36} className="size-9 rounded-xl" />
          iChatAI
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-7 text-[0.94rem] font-medium">
          {NAV_LINKS.map((link) => <NavLink key={link.href} {...link} className="whitespace-nowrap py-2.5" />)}
        </nav>

        <div className="flex items-center gap-1 lg:gap-3">
          <button onClick={switchTheme} className="grid size-11 place-items-center rounded-full text-muted-foreground hover:text-foreground transition-colors" aria-label={dark ? 'Use the light look' : 'Use the dark look'}>
            {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
          <a href={store} className="btn btn-main hidden px-5 py-2.5 text-[0.94rem] sm:inline-flex">Get the app</a>
          <button onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-full lg:hidden" aria-label="Menu" aria-expanded={open} aria-controls="menu">
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <div id="menu" inert={!open} className={`grid lg:hidden transition-[grid-template-rows] duration-250 ease-(--ease-out) ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <nav aria-label="Main" className="overflow-hidden">
          <div className="flex flex-col px-5 pb-6 sm:px-8">
            {NAV_LINKS.map((link) => <NavLink key={link.href} {...link} className="border-b border-border py-3.5 text-lg font-medium" onClick={() => setOpen(false)} />)}
            <a href={store} className="btn btn-main mt-5 sm:hidden">Get the app</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
