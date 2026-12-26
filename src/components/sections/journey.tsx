import { Building2, Route, Server, Smartphone } from 'lucide-react';
import { Link } from 'wouter';
import { Seen } from '../seen';

const STOPS = [
  { icon: Smartphone, name: 'Your phone', text: 'Saves your chats. When you send a message, it goes out over an encrypted connection.' },
  { icon: Server, name: 'Our server', text: 'Checks your credits and passes the message on. It does not store messages or replies, except a reply you report to us.' },
  { icon: Route, name: 'OpenRouter', text: 'Brings the message to the model you picked and the reply back to you.' },
  { icon: Building2, name: 'The AI company', text: 'Writes the reply. Some companies, including those behind the free models, may keep messages or train on them.' },
];

/** Where a message goes. The dot makes the trip once, and each stop lights up when it gets there. */
export function Journey() {
  return (
    <section className="mt-24 border-y border-border bg-card lg:mt-32">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <h2 className="max-w-3xl text-3xl font-bold tracking-tight md:text-4xl">Where your message goes</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">The AI models do not run on your phone, so your message has to travel. This is the way it takes.</p>

        <Seen className="journey relative mt-14">
          <div aria-hidden="true" className="absolute bottom-3 left-6 top-6 w-0.5 bg-border lg:bottom-auto lg:left-6 lg:right-[calc(25%-3rem)] lg:h-0.5 lg:w-auto">
            <div className="trip absolute inset-0"><span className="absolute -left-[5px] -top-1.5 size-3 rounded-full bg-peach ring-4 ring-peach/25 lg:-left-1.5 lg:-top-[5px]" /></div>
          </div>
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {STOPS.map(({ icon: Icon, name, text }, i) => (
              <li key={name} className="grid grid-cols-[3rem_1fr] gap-5 lg:block" style={{ '--i': i }}>
                {/* On phones the line runs behind the whole list; the last stop covers the rest of it. */}
                <div className={`relative ${i === STOPS.length - 1 ? 'max-lg:bg-card' : ''}`}>
                  <span className="stop grid size-12 place-items-center rounded-full"><Icon className="size-5" aria-hidden="true" /></span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold lg:mt-5">{name}</h3>
                  <p className="mt-2 text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Seen>

        <p className="mt-12 max-w-2xl text-lg">Please do not send anything you want to keep secret. The <Link href="/privacy" className="link">Privacy Policy</Link> says exactly what is stored, for how long and how to delete it.</p>
      </div>
    </section>
  );
}
