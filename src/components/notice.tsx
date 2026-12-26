import { Link } from 'wouter';
import { summary, useStatus } from '@/lib/status';

/** What people should know before they open the app: a pause or problem, and the owner's announcement. All from the control panel. */
export function Notice() {
  const query = useStatus();
  const news = query.data?.announcement;
  const trouble = query.data && !query.isError && query.data.state !== 'ok' ? summary(query) : null;
  return (
    <div className={`grid transition-[grid-template-rows] duration-300 ease-(--ease-out) ${trouble || news ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
      <div className="overflow-hidden divide-y divide-border">
        {trouble && (
          <div className="bg-amber-500/15 px-5 py-3 text-center text-sm">
            <strong>{trouble.title}.</strong> {trouble.detail} <Link href="/service-status" className="link">App health</Link>
          </div>
        )}
        {news && (
          <div className="bg-tint px-5 py-3 text-center text-sm">
            <strong>{news.title}</strong> <span className="whitespace-pre-line">{news.body}</span>{' '}
            {news.url && <a href={news.url} className="link">Read more</a>}
          </div>
        )}
      </div>
    </div>
  );
}
