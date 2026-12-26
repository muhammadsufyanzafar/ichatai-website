import { Link } from 'wouter';
import { Page, Prose } from '@/components/page';
import { SUPPORT } from '@/lib/pages';

export default function About() {
  return (
    <Page title="About iChatAI" intro="An AI chat app for Android, made and looked after by one developer, Muhammad Sufyan Zafar.">
      <Prose>
        <h2>What it is for</h2>
        <p>
          iChatAI puts different AI models into one simple chat. You ask a question, get help with a text, let something be explained to you, or send a photo and ask about it. If one model does not give you a good answer, you can ask another one in the same chat.
        </p>

        <h2>What matters to us</h2>
        <ul>
          <li><strong>Your chats belong to you.</strong> They are saved on your phone. A backup goes to your own Google Drive, and only if you turn it on.</li>
          <li><strong>You know where your messages go.</strong> An AI company has to receive a message to answer it. Our <Link href="/privacy">Privacy Policy</Link> says who that is and what they may do with it.</li>
          <li><strong>You can see when something is broken.</strong> <Link href="/service-status">App health</Link> shows whether the app and each model are working, live.</li>
          <li><strong>It should speak your language.</strong> The app comes in 10 languages, from Arabic to Urdu.</li>
        </ul>

        <h2>How it is paid for</h2>
        <p>
          The app is free. It shows short ads that you can choose to watch in exchange for credits, and you can also earn credits by checking in each day. There is nothing to buy in the app at the moment.
        </p>

        <h2>Who makes it</h2>
        <p>
          Muhammad Sufyan Zafar designs, builds and supports iChatAI. You can see more of this work <a href={SUPPORT}>in the portfolio</a>, or <Link href="/contact">send a message</Link> with a question or an idea.
        </p>
      </Prose>
    </Page>
  );
}
