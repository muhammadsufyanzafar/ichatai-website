import { useState, type ReactNode } from 'react';
import { Check, Cloud, Flame, Gem, Smartphone } from 'lucide-react';
import { useStatus } from '@/lib/status';
import { Seen } from '../seen';

const Text = ({ title, children }: { title: string; children: ReactNode }) => (
  <div>
    <h3 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h3>
    <div className="mt-4 max-w-md space-y-4 text-lg text-muted-foreground">{children}</div>
  </div>
);
const panel = 'min-w-0 rounded-[2rem] border border-border bg-card p-5 sm:p-8';

const FOLDERS = [
  { name: 'Study', color: '#7dd3fc', prompts: [['Explain it simply', 'Explain this topic as if I hear about it for the first time, then ask me three questions about it.'], ['Exam plan', 'Make a plan for the next seven days from this list of chapters. Keep one evening free.']] },
  { name: 'Work', color: '#ffcfa8', prompts: [['Polite reply', 'Write a short, friendly answer to this e-mail and keep all dates and numbers.'], ['Cover letter', 'Write a cover letter for this job from my notes. No more than one page.']] },
  { name: 'Code', color: '#a78bfa', prompts: [['Find the bug', 'Read this code, tell me what goes wrong and show only the lines to change.'], ['Explain an error', 'Say in plain words what this error means and what to check first.']] },
];

function Prompts() {
  const [open, setOpen] = useState(0);
  return (
    <div className={panel}>
      <div className="relative grid grid-cols-3 rounded-full bg-muted p-1" role="group" aria-label="Example folders">
        <span aria-hidden="true" className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-background shadow-sm transition-transform duration-250 ease-(--ease-in-out)" style={{ transform: `translateX(${open * 100}%)` }} />
        {FOLDERS.map((folder, i) => (
          <button key={folder.name} onClick={() => setOpen(i)} aria-pressed={open === i} className={`relative flex items-center justify-center gap-2 rounded-full py-2.5 font-medium transition-colors ${open === i ? '' : 'text-muted-foreground'}`}>
            <span className="size-2.5 rounded-full" style={{ background: folder.color }} aria-hidden="true" />{folder.name}
          </button>
        ))}
      </div>
      {/* All folders lie on the same spot, so the box never changes its height. */}
      <div className="mt-5 grid">
        {FOLDERS.map((folder, i) => (
          <ul key={folder.name} inert={open !== i} className={`col-start-1 row-start-1 divide-y divide-border transition-[opacity,transform] duration-200 ease-(--ease-out) ${open === i ? '' : 'translate-y-1.5 opacity-0'}`}>
            {folder.prompts.map(([title, text]) => (
              <li key={title} className="py-4"><h4 className="font-semibold">{title}</h4><p className="mt-1 text-muted-foreground">{text}</p></li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

const CHATS = ['Trip', 'Biology', 'Recipes'];
const STEPS = ['Back up', 'Restore on the new phone', 'Start again'];

/** The chats go from the old phone to the person's own Google Drive, and from there to the new phone. */
function Backup() {
  const [step, setStep] = useState(0);
  const places = [
    { icon: Smartphone, name: 'Your phone', filled: true },
    { icon: Cloud, name: 'Your Google Drive', filled: step >= 1 },
    { icon: Smartphone, name: 'Your new phone', filled: step >= 2 },
  ];
  return (
    <div className={panel}>
      <ul className="grid grid-cols-3 gap-2 sm:gap-4" aria-live="polite">
        {places.map(({ icon: Icon, name, filled }) => (
          <li key={name} className="min-w-0 rounded-2xl bg-background p-3 sm:p-4">
            <Icon className={`size-6 transition-colors duration-300 ${filled ? 'text-primary' : 'text-muted-foreground'}`} aria-hidden="true" />
            <h4 className="mt-2 text-sm font-semibold leading-snug sm:min-h-0 min-h-[2.75em]">{name}</h4>
            <div className="mt-3 space-y-1.5">
              {CHATS.map((chat, i) => (
                <div key={chat} aria-hidden={!filled} className={`truncate rounded-lg bg-tint px-2.5 py-1.5 text-xs transition-[opacity,transform] duration-400 ease-(--ease-out) ${filled ? '' : '-translate-x-6 opacity-0'}`} style={{ transitionDelay: filled ? `${i * 70}ms` : '0ms' }}>{chat}</div>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <button onClick={() => setStep((step + 1) % STEPS.length)} className="btn btn-main mt-5 w-full">{STEPS[step]}</button>
    </div>
  );
}

function CheckIn({ rewards }: { rewards: number[] }) {
  const [day, setDay] = useState(1);
  const sum = rewards.slice(0, day).reduce((a, b) => a + b, 0);
  const done = day === rewards.length;
  return (
    <div className={panel}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="flex items-center gap-3 text-lg font-semibold" aria-live="polite">
          <Flame className={`size-7 ${done ? 'text-amber-500' : 'text-primary'}`} aria-hidden="true" />
          Day {day} of {rewards.length}: {sum} credits earned
        </p>
        <button onClick={() => setDay(done ? 1 : day + 1)} className="btn btn-main">{done ? 'Start again' : 'Check in'}</button>
      </div>
      <ol className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-7 sm:gap-3">
        {rewards.map((reward, i) => {
          const got = i < day;
          const jackpot = i === rewards.length - 1;
          return (
            <li key={i} className={`flex flex-col items-center gap-1 rounded-2xl border py-4 transition-[background-color,border-color,transform] duration-300 ease-(--ease-out) ${jackpot ? 'max-sm:col-span-2' : ''} ${got ? (jackpot ? 'scale-105 border-transparent bg-peach text-[#17171c]' : 'border-primary bg-tint') : 'border-border'}`}>
              <span className="text-sm">Day {i + 1}</span>
              <span className="text-xl font-bold tabular-nums">+{reward}</span>
              {jackpot ? <Gem className="size-4" aria-hidden="true" /> : <Check className={`size-4 text-primary transition-opacity duration-200 ${got ? '' : 'opacity-0'}`} aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function Features() {
  // Until the server answers: the rewards the app starts with.
  const { checkIn, ad } = useStatus().data?.credits ?? { checkIn: [5, 10, 15, 20, 25, 30, 100], ad: 20 };
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 pt-20 sm:px-8 lg:pt-28">
      <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight md:text-5xl">Small things that make every day easier</h2>

      <Seen className="mt-14 grid items-center gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <Text title="Save the prompts you use often">
          <p>Write a good prompt once and use it again with a tap. Put your prompts in folders, search them and give them tags.</p>
        </Text>
        <div className="rise"><Prompts /></div>
      </Seen>

      <Seen className="mt-20 grid items-center gap-8 lg:mt-28 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="rise max-lg:order-last"><Backup /></div>
        <Text title="A new phone, the same chats">
          <p>Turn on Cloud Sync and the app saves a backup to a hidden folder in your own Google Drive, by itself or when you tap it.</p>
          <p>We cannot open that backup. Only the app can, after you sign in.</p>
        </Text>
      </Seen>

      {checkIn.length > 0 && (
        <Seen className="mt-20 lg:mt-28">
          <Text title="Earn credits by coming back">
            <p>Some models can use credits. Check in each day to earn them{ad > 0 && <>, or watch a short ad for {ad} more</>}. A full week ends with the biggest reward.</p>
          </Text>
          <div className="rise mt-8"><CheckIn rewards={checkIn} /></div>
        </Seen>
      )}
    </section>
  );
}
