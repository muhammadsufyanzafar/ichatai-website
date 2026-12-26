import { Link } from 'wouter';
import { useStatus } from '@/lib/status';
import { Seen } from '../seen';

const STATE = {
  good: { label: 'Working', dot: 'bg-emerald-500' },
  warn: { label: 'Unsteady', dot: 'bg-amber-500' },
  bad: { label: 'Having problems', dot: 'bg-red-500' },
};

/** The same list people see in the app: it changes when the owner changes the models in the control panel. */
export function Models() {
  const { data, isError } = useStatus();
  return (
    <section id="models" className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-24">
        <div>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Pick the model that fits your question</h2>
          <p className="mt-4 text-lg text-muted-foreground">You can switch models at any time, even in the middle of a chat. This is the list in the app right now.</p>
        </div>
        {data && !isError ? (
          <Seen className="min-w-0">
            <ul className="divide-y divide-border border-y border-border">
              {data.models.map((model, i) => (
                <li key={model.name} className="rise flex items-center justify-between gap-6 py-5" style={{ '--i': i }}>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold">{model.name}</h3>
                    {model.description && <p className="text-muted-foreground">{model.description}</p>}
                  </div>
                  {model.level && data.state !== 'paused' && (
                    <span className="flex shrink-0 items-center gap-2 text-sm font-medium"><span className={`size-2.5 rounded-full ${STATE[model.level].dot}`} aria-hidden="true" />{STATE[model.level].label}</span>
                  )}
                </li>
              ))}
            </ul>
          </Seen>
        ) : (
          <p className="self-center text-lg text-muted-foreground">{isError ? <>The list cannot be loaded right now. You find it at the top of every chat in the app. <Link href="/service-status" className="link">App health</Link></> : 'Loading the list'}</p>
        )}
      </div>
    </section>
  );
}
