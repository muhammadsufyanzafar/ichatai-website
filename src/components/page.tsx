import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Layout } from './layout';

/** The frame of every page except the home page. With `contents`, long texts get a list of their headings beside them. */
export function Page({ title, intro, contents = false, children }: { title: string; intro: ReactNode; contents?: boolean; children: ReactNode }) {
  const body = useRef<HTMLDivElement>(null);
  const [headings, setHeadings] = useState<{ id: string; text: string }[]>([]);

  useEffect(() => {
    if (!contents) return;
    setHeadings([...body.current!.querySelectorAll('h2')].map((h) => {
      const text = h.textContent!;
      h.id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      return { id: h.id, text };
    }));
  }, [contents]);

  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-5 pt-14 sm:px-8 lg:pt-20">
        <h1 className="enter text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h1>
        <p className="enter mt-4 max-w-2xl text-lg text-muted-foreground" style={{ '--i': 1 }}>{intro}</p>

        <div className={contents ? 'mt-12 grid gap-12 lg:grid-cols-[14rem_minmax(0,1fr)]' : 'mt-12'}>
          {contents && (
            <nav aria-label="On this page" className="hidden lg:block">
              <ul className="sticky top-24 space-y-2.5 border-l border-border pl-5 text-sm text-muted-foreground">
                {headings.map(({ id, text }) => <li key={id}><a href={`#${id}`} className="hover:text-foreground transition-colors">{text}</a></li>)}
              </ul>
            </nav>
          )}
          <div ref={body} className="min-w-0">{children}</div>
        </div>
      </div>
    </Layout>
  );
}

/** Running text with headings and lists. */
export const Prose = ({ children }: { children: ReactNode }) => (
  <div className="prose prose-lg dark:prose-invert max-w-[44rem] prose-headings:tracking-tight prose-h2:text-2xl prose-a:text-primary prose-a:underline-offset-4 prose-headings:text-foreground prose-strong:text-foreground prose-p:text-foreground/85 prose-li:text-foreground/85 [&>:first-child]:mt-0">
    {children}
  </div>
);
