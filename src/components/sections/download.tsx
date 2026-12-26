import { Link } from 'wouter';
import { storeLabel, useStatus, useStore } from '@/lib/status';
import { SUPPORT } from '@/lib/pages';

export function Download() {
  const version = useStatus().data?.version;
  const store = useStore();
  return (
    <section id="download" className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 lg:pt-32">
      <div className="grid items-center gap-8 rounded-[2.5rem] bg-brand p-8 text-white sm:p-12 md:grid-cols-[1fr_auto] lg:p-16">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">Ask your first question today</h2>
          <p className="mt-4 max-w-lg text-lg text-white/95">
            {version ? <>Version {version.name} is out{version.date && <>, released {version.date}</>}. <Link href="/release-notes" className="underline underline-offset-4">See what is new</Link></> : 'Install the app, open it and start typing. You do not need an account.'}
          </p>
          <a href={store} className="btn mt-8 bg-white px-5 py-4 text-[#17171c] sm:px-7 sm:text-lg">{storeLabel(store)}</a>
          <p className="mt-5 text-sm text-white/95">Planned next: Google Play, Galaxy Store and Amazon Appstore.</p>
        </div>
        <div className="mx-auto grid size-52 place-items-center rounded-full bg-[#ece8fc] lg:size-64">
          <img src="/robot.png" alt="" width={400} height={400} loading="lazy" className="w-[88%]" />
        </div>
      </div>

      {/* Google asks for these facts on the home page of an app that uses Google sign-in. */}
      <dl className="mt-10 grid gap-x-10 gap-y-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div><dt className="font-semibold">App</dt><dd className="mt-1 text-muted-foreground">iChatAI, an AI assistant for chatting, learning and writing</dd></div>
        <div><dt className="font-semibold">Developer</dt><dd className="mt-1 text-muted-foreground">Muhammad Sufyan Zafar, <a href={SUPPORT} className="link">contact</a></dd></div>
        <div><dt className="font-semibold">Why Google sign-in</dt><dd className="mt-1 text-muted-foreground">Only for the backup in your own Google Drive and to keep your credits on a new phone</dd></div>
        <div><dt className="font-semibold">Policies</dt><dd className="mt-1 text-muted-foreground"><Link href="/privacy" className="link">Privacy Policy</Link> and <Link href="/terms" className="link">Terms of Service</Link></dd></div>
      </dl>
    </section>
  );
}
