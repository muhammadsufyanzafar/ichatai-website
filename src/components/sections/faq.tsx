import { useQuery } from '@tanstack/react-query';
import { ChevronDown } from 'lucide-react';
import { Link } from 'wouter';
import { SERVER } from '@/lib/status';

const FAQS = [
  { question: 'Is my data private?', answer: "Your chats and prompts are saved on your device, not on our server. To get a reply, your message is sent through our server to an AI model. Some AI companies, including those behind our free models, may keep messages or use them for training, so please don't send anything you want to keep secret. Our Privacy Policy has the details." },
  { question: 'Does the developer read my chats?', answer: 'No. Messages pass through our server on their way to the AI model, but it does not store them. We only see what you choose to send us: a reply you report, or feedback. Our server also keeps your credit balance and how many messages you have sent. We cannot open the backup in your Google Drive.' },
  { question: 'How does the backup work?', answer: "If you turn on Cloud Sync, the app saves your chats, prompts and settings to a hidden app folder in your own Google Drive. It doesn't clutter your files, and you can delete the backup in the app at any time." },
  { question: 'Which AI models can I use?', answer: 'The list on this page is the one in the app right now. The models come through OpenRouter, a service that connects apps to many AI companies, and the list can change.' },
  { question: 'How do I earn credits?', answer: 'Check in once a day, or watch a short ad if you want more. Free models do not need credits, and you do not need a subscription.' },
  { question: 'Does it work without internet?', answer: 'You can read your saved chats and prompts offline. New messages, backups and check-ins need an internet connection.' },
];

/** Questions the owner wrote for the app in the control panel come after the ones about this website's topics. */
function useQuestions() {
  const { data = [] } = useQuery({
    queryKey: ['faqs'],
    queryFn: async (): Promise<typeof FAQS> => (await fetch(`${SERVER}/v1/faqs`)).json(),
    select: (faqs) => (Array.isArray(faqs) ? faqs : []),
    retry: 1,
    staleTime: Infinity,
  });
  return [...FAQS, ...data.filter((faq) => !FAQS.some((own) => own.question === faq.question))];
}

export function FAQ() {
  return (
    <section id="faq" className="mx-auto grid max-w-6xl gap-10 px-5 pt-20 sm:px-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16 lg:pt-28">
      <div>
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Good questions</h2>
        <p className="mt-4 text-lg text-muted-foreground">Yours is not here? <Link href="/contact" className="link">Ask us</Link>.</p>
      </div>
      <div className="divide-y divide-border border-y border-border">
        {useQuestions().map(({ question, answer }) => (
          <details key={question} className="question group">
            <summary className="flex list-none items-center justify-between gap-6 py-5 text-lg font-semibold">
              {question}
              <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform duration-250 ease-(--ease-out) group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="max-w-2xl whitespace-pre-line pb-6 leading-relaxed text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
