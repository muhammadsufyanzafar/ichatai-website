import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useStatus } from '@/lib/status';
import { lessMotion } from '../seen';

const TALK = [
  { ask: 'What can you do?', answer: 'Answer questions, explain things you want to learn, write and improve texts, and help with code. You can also send me a photo and ask about it.' },
  { ask: 'Where are my chats saved?', answer: 'On your phone. If you turn on Cloud Sync, a backup goes to your own Google Drive. Our server does not keep your chats.' },
  { ask: 'What does it cost?', answer: 'The app and its free models cost nothing. Some models can use credits. You earn those by checking in each day or watching a short ad.' },
  { ask: 'Do you speak my language?', answer: 'The app comes in 10 languages: English, Arabic, Chinese, French, German, Hindi, Italian, Portuguese, Spanish and Urdu.' },
];

/** The chat screen of the app. Visitors ask by tapping a question, and the answers appear word by word like in the app. */
export function ChatDemo() {
  const [asked, setAsked] = useState<number[]>([]);
  const [words, setWords] = useState(0);
  const chat = useRef<HTMLDivElement>(null);
  const model = useStatus().data?.models[0]?.name;

  const last = asked.at(-1);
  const total = last === undefined ? 0 : TALK[last].answer.split(' ').length;
  const ask = (i: number) => {
    setWords(0);
    setAsked((before) => [...before, i]);
  };

  // The first question asks itself, so people see what this is.
  useEffect(() => {
    const timer = setTimeout(() => setAsked((before) => (before.length ? before : [0])), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    chat.current!.scrollTop = chat.current!.scrollHeight;
    if (words >= total) return;
    const timer = setTimeout(() => setWords(lessMotion() ? total : words + 1), words ? 45 : 700);
    return () => clearTimeout(timer);
  }, [asked, words, total]);

  const left = TALK.map((_, i) => i).filter((i) => !asked.includes(i));

  return (
    <figure className="mx-auto w-full max-w-[23rem]">
      <div className="flex h-[33rem] flex-col overflow-hidden rounded-[2.25rem] border border-border bg-background shadow-2xl shadow-brand/20 ring-8 ring-card">
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <img src="/logo.png" alt="" width={36} height={36} className="size-9 rounded-full" />
          <div className="leading-tight">
            <div className="font-semibold">iChatAI</div>
            <div className="text-sm text-muted-foreground">{model ?? 'Free model'}</div>
          </div>
        </div>

        <div ref={chat} tabIndex={0} role="log" aria-label="Example chat" className="flex-1 space-y-5 overflow-y-auto px-5 py-5 text-[0.95rem] leading-relaxed">
          {asked.map((i, at) => {
            const current = at === asked.length - 1;
            const answer = TALK[i].answer.split(' ');
            return (
              <div key={i} className="space-y-4">
                <p className="enter ml-auto w-fit max-w-[85%] rounded-3xl rounded-br-lg bg-muted px-4 py-2.5">{TALK[i].ask}</p>
                <p className="min-h-[1.6em]">
                  <span className="sr-only">{TALK[i].answer}</span>
                  <span aria-hidden="true">
                    {current ? answer.slice(0, words).join(' ') : TALK[i].answer}
                    {current && words < total && <span className="ml-1 inline-block size-2.5 animate-pulse rounded-full bg-primary" />}
                  </span>
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex min-h-[7.25rem] flex-wrap content-end gap-2 border-t border-border p-4">
          {left.map((i) => (
            <button key={i} onClick={() => ask(i)} className="btn bg-tint px-4 py-2 text-sm">{TALK[i].ask}</button>
          ))}
          {left.length === 0 && <button onClick={() => setAsked([])} className="btn btn-quiet px-4 py-2 text-sm"><RotateCcw className="size-4" aria-hidden="true" />Start again</button>}
        </div>
      </div>
      <figcaption className="mt-5 text-center text-sm text-muted-foreground">A demo with prepared answers. Tap a question.</figcaption>
    </figure>
  );
}
