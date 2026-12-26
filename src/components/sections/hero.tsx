import { storeLabel, useStore } from '@/lib/status';
import { ChatDemo } from './chat-demo';

export function Hero() {
  const store = useStore();
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-16 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-28 lg:pt-20">
      <div>
        <h1 className="enter text-[11.2vw] font-extrabold leading-[1.04] tracking-[-0.035em] sm:text-6xl xl:text-7xl">Chat with AI. <span className="block">Keep your chats.</span></h1>
        {/* Google checks this page for the app's name, what it does and why it asks for Google Drive. */}
        <p className="enter mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl" style={{ '--i': 1 }}>
          iChatAI is an Android app for asking questions, learning and writing with different AI models. Your chats are saved on your phone, and you can back them up to your own Google Drive.
        </p>
        <div className="enter mt-9 flex flex-wrap gap-3" style={{ '--i': 2 }}>
          <a href={store} className="btn btn-main px-7 py-4 text-lg">{storeLabel(store)}</a>
          <a href="#features" className="btn btn-quiet px-7 py-4 text-lg">See what it does</a>
        </div>
        <p className="enter mt-5 text-sm text-muted-foreground" style={{ '--i': 3 }}>Free to use, for Android.</p>
      </div>

      <div className="enter relative" style={{ '--i': 3 }}>
        <div className="absolute -top-14 right-2 z-10 grid size-28 place-items-center rounded-full bg-[#ece8fc] sm:right-[calc(50%-12rem)] lg:-right-2 lg:size-32 xl:right-0">
          <img src="/robot.png" alt="The iChatAI robot waves" width={400} height={400} className="w-[88%] origin-bottom animate-[wave_900ms_var(--ease-in-out)_900ms_2]" />
        </div>
        <ChatDemo />
      </div>
    </section>
  );
}
