import type { ReactNode } from 'react';
import { Link } from 'wouter';
import { CircleAlert, CircleCheck, CircleHelp, RefreshCw, TriangleAlert } from 'lucide-react';
import { Layout } from '@/components/layout';
import { summary, useStatus } from '@/lib/status';

const LOOK = {
  good: { icon: CircleCheck, text: 'text-emerald-700 dark:text-emerald-400', card: 'border-emerald-600/40 bg-emerald-500/10' },
  warn: { icon: TriangleAlert, text: 'text-amber-700 dark:text-amber-400', card: 'border-amber-600/40 bg-amber-500/10' },
  bad: { icon: CircleAlert, text: 'text-red-700 dark:text-red-400', card: 'border-red-600/40 bg-red-500/10' },
  none: { icon: CircleHelp, text: 'text-muted-foreground', card: 'border-border bg-card' },
};
type Level = keyof typeof LOOK | null;

function Row({ name, detail, level, label }: { name: string; detail: ReactNode; level: Level; label: string }) {
  const { icon: Icon, text } = LOOK[level ?? 'none'];
  return (
    <li className="flex items-center justify-between gap-4 py-4">
      <div className="min-w-0">
        <div className="font-semibold">{name}</div>
        <div className="text-sm text-muted-foreground">{detail}</div>
      </div>
      <span className={`flex shrink-0 items-center gap-2 text-sm font-medium ${text}`}>
        <Icon className="w-4 h-4" aria-hidden="true" />
        {label}
      </span>
    </li>
  );
}

const link = 'text-primary hover:underline';
const MODEL_LABEL = { good: 'Working', warn: 'Unsteady', bad: 'Having problems' };

export default function ServiceStatus() {
  const query = useStatus();
  const { data, isError, isFetching, refetch, dataUpdatedAt, errorUpdatedAt } = query;
  const top = summary(query);
  const { icon: Icon, text, card } = LOOK[top.level ?? 'none'];
  const checkedAt = Math.max(dataUpdatedAt, errorUpdatedAt);
  // After a failed check the last good answer is old news.
  const now = isError ? undefined : data;
  const paused = now?.state === 'paused';

  return (
    <Layout>
      <div className="pt-32 pb-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">App health</h1>
        <p className="text-muted-foreground mb-10 text-lg">See whether iChatAI is working right now, and what to do if it is not working for you.</p>

        <div className={`rounded-3xl border p-6 md:p-8 flex gap-4 ${card}`} role="status">
          <Icon className={`w-8 h-8 shrink-0 ${text}`} aria-hidden="true" />
          <div>
            <h2 className="text-2xl font-bold">{top.title}</h2>
            <p className="mt-1">{top.detail}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
          <span>{checkedAt > 0 && `Checked at ${new Date(checkedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' })}. Checks again every minute.`}</span>
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 font-medium text-foreground hover:bg-muted disabled:opacity-60 transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${isFetching ? 'motion-safe:animate-spin' : ''}`} aria-hidden="true" />
            Check now
          </button>
        </div>

        {now?.announcement && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold">{now.announcement.title || 'News'}</h2>
            <p className="mt-2 whitespace-pre-line">{now.announcement.body}</p>
            {now.announcement.url && <a href={now.announcement.url} className={`mt-2 inline-block ${link}`}>Read more</a>}
          </section>
        )}

        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-2">What was checked</h2>
          <ul className="divide-y divide-border">
            <Row
              name="Your connection to iChatAI"
              detail={now ? `Our server answered this device in ${(now.ms / 1000).toFixed(1)} seconds` : isError ? 'Our server could not be reached from this device' : 'Checking'}
              level={now ? (now.ms > 5000 ? 'warn' : 'good') : isError ? 'bad' : null}
              label={now ? (now.ms > 5000 ? 'Slow' : 'Working') : isError ? 'No answer' : 'Checking'}
            />
            {now?.models.map((model) => (
              <Row
                key={model.name}
                name={model.name}
                detail={model.description || 'AI model'}
                level={paused ? null : model.level}
                label={paused ? 'Paused' : model.level ? MODEL_LABEL[model.level] : 'Too few messages today to tell'}
              />
            ))}
            <Row
              name="Cloud backup"
              detail={<>Runs between your phone and Google Drive. <a href="https://www.google.com/appsstatus/dashboard/" className={link}>See Google's own status page</a></>}
              level={null}
              label="Not checked here"
            />
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-4">If iChatAI still does not work for you</h2>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              Update the app.{' '}
              {now?.version && <>The newest version is <strong>{now.version.name}</strong>{now.version.date && `, released ${now.version.date}`}. </>}
              <a href={now?.version?.url || 'https://appgallery.huawei.com/#/app/C108762671'} className={link}>Get the newest version</a>
            </li>
            <li>If one model has problems, choose another one at the top of the chat.</li>
            <li>Close the app completely and open it again. Your chats are kept.</li>
            <li>If it still fails, <Link href="/contact" className={link}>tell us what happens</Link>.</li>
          </ul>
        </section>
      </div>
    </Layout>
  );
}
