import type { FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { CircleCheck } from 'lucide-react';
import { Link } from 'wouter';
import { Page } from '@/components/page';
import { SERVER } from '@/lib/status';
import { SUPPORT } from '@/lib/pages';

const field = 'mt-2 w-full rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_45%,transparent)] bg-card px-4 py-3 text-base';

/** Puts the message into the Inbox of the control panel. */
async function send(form: FormData) {
  // Without a content type, so the browser does not have to ask the server for permission first.
  const response = await fetch(`${SERVER}/v1/contact`, { method: 'POST', body: JSON.stringify(Object.fromEntries(form)), signal: AbortSignal.timeout(15_000) })
    .catch(() => { throw new Error('We could not reach our server. Check your internet connection and try again.'); });
  if (response.ok) return;
  const answer = await response.json().catch(() => null);
  throw new Error(answer?.error?.message ?? 'Your message could not be sent. Please try again later.');
}

export default function Contact() {
  const { mutate, isPending, isSuccess, error, reset } = useMutation({ mutationFn: send, networkMode: 'always' });
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    mutate(new FormData(event.currentTarget));
  };

  return (
    <Page title="Contact" intro="A question, an idea or a problem: your message goes straight to the person who makes iChatAI.">
      <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        {isSuccess ? (
          <div role="status" className="enter self-start rounded-[2rem] border border-emerald-600/40 bg-emerald-500/10 p-8">
            <CircleCheck className="size-9 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold">Your message has arrived</h2>
            <p className="mt-2 text-lg">The answer comes to the e-mail address you gave.</p>
            <button onClick={() => reset()} className="btn btn-quiet mt-6">Write another message</button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-6">
            <label className="block font-semibold">
              Your e-mail address
              <input name="email" type="email" required maxLength={200} autoComplete="email" className={`${field} font-normal`} />
            </label>
            <label className="block font-semibold">
              Your message
              <textarea name="message" required maxLength={5000} rows={8} className={`${field} resize-y font-normal`} />
            </label>
            {/* A trap for programs that fill in every field. */}
            <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            {error && <p role="alert" className="rounded-2xl border border-red-600/40 bg-red-500/10 px-4 py-3">{error.message} You can also use the <a href={SUPPORT} className="link">developer's own page</a>.</p>}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <button disabled={isPending} className="btn btn-main px-7 py-3.5 text-lg disabled:opacity-60">{isPending ? 'Sending' : 'Send message'}</button>
              <p className="text-sm text-muted-foreground">We use your address only to answer you. <Link href="/privacy" className="link">Privacy Policy</Link></p>
            </div>
          </form>
        )}

        <aside className="space-y-10 text-muted-foreground">
          <section>
            <h2 className="text-xl font-bold text-foreground">Is something not working?</h2>
            <p className="mt-2"><Link href="/service-status" className="link">App health</Link> shows whether the problem is on our side.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-foreground">This helps us find a problem</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>your phone and its Android version</li>
              <li>the version of iChatAI, which you find in the app under About</li>
              <li>what you did just before it happened</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-bold text-foreground">Another way to reach us</h2>
            <p className="mt-2">Use the contact form in the <a href={SUPPORT} className="link">developer's portfolio</a>.</p>
          </section>
        </aside>
      </div>
    </Page>
  );
}
