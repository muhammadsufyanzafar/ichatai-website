import { Link } from 'wouter';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import { summary, useStatus, useStore } from '@/lib/status';
import { SUPPORT } from '@/lib/pages';
import { NavLink } from './navbar';

const DOT = { good: 'bg-emerald-500', warn: 'bg-amber-500', bad: 'bg-red-500' };

const GROUPS = [
  { title: 'App', links: [['Features', '/#features'], ['Models', '/#models'], ['Release notes', '/release-notes'], ['App health', '/service-status']] },
  { title: 'Help', links: [['Questions', '/#faq'], ['Contact', '/contact'], ['About', '/about']] },
  { title: 'Legal', links: [['Privacy Policy', '/privacy'], ['Terms of Service', '/terms']] },
];

const SOCIAL = [
  { name: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/muhammadsufyanzafar' },
  { name: 'Twitter', icon: Twitter, url: 'https://twitter.com/m_sufyan_zafar' },
  { name: 'GitHub', icon: Github, url: 'https://github.com/muhammadsufyanzafar' },
  { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/muhammad-sufyanzafar-pk' },
];

export function Footer() {
  const { level, title } = summary(useStatus());
  const store = useStore();
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Link href="/" className="flex w-fit items-center gap-2.5 text-lg font-bold tracking-tight">
              <img src="/logo.png" alt="" width={36} height={36} className="size-9 rounded-xl" />
              iChatAI
            </Link>
            <p className="mt-4 max-w-sm text-muted-foreground">An AI chat app for Android, made by <a href={SUPPORT} className="link">Muhammad Sufyan Zafar</a>.</p>
            <Link href="/service-status" className="mt-5 flex w-fit items-center gap-2.5 text-sm font-medium hover:text-primary transition-colors">
              <span className={`size-2.5 rounded-full ${level ? DOT[level] : 'bg-muted-foreground'}`} aria-hidden="true" />
              {title}
            </Link>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="font-semibold">{group.title}</h2>
                <ul className="mt-3 space-y-2.5 text-muted-foreground">
                  {group.links.map(([label, href]) => <li key={href}><NavLink href={href} label={label} /></li>)}
                  {group.title === 'App' && <li><a href={store} className="hover:text-foreground transition-colors">Download</a></li>}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-6 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Muhammad Sufyan Zafar. All rights reserved.</p>
          <div className="-mr-3 flex">
            {SOCIAL.map(({ name, icon: Icon, url }) => (
              <a key={name} href={url} aria-label={name} className="grid size-11 place-items-center rounded-full hover:text-foreground transition-colors"><Icon className="size-5" /></a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
