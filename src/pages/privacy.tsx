import { Link } from 'wouter';
import { Page, Prose } from '@/components/page';

export default function Privacy() {
  return (
    <Page title="Privacy Policy" intro="Last updated: December 2026" contents>
      <Prose>
        <h2>Introduction</h2>
        <p>
          This Privacy Policy explains what information iChatAI (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) handles when you use our Android application and website, where it goes, and how to delete it.
        </p>

        <h2>In Short</h2>
        <ul>
          <li>Your chats are saved on your phone. Our server does not keep a copy.</li>
          <li>To get a reply, your message is sent over the internet to an AI model.</li>
          <li>Some companies that run AI models, including those behind our free models, may keep messages or use them to train their models. Please do not send anything you want to keep secret.</li>
        </ul>

        <h2>App Identity and Contact</h2>
        <p>
          iChatAI is an AI assistant application developed by Muhammad Sufyan Zafar. You can write to the developer on our <Link href="/contact">contact page</Link>.
        </p>

        <h2>What Happens to Your Messages</h2>
        <p>When you send a message, the app also sends what the AI model needs to answer it:</p>
        <ul>
          <li>earlier messages of the same chat, or a summary of them</li>
          <li>pictures and files you attach</li>
          <li>your custom instructions, and things the app remembered about you if Memory is on</li>
        </ul>
        <p>
          This goes over an encrypted connection (HTTPS) to our server, which passes it to OpenRouter. OpenRouter passes it to the company that runs the AI model. Our server does not store your messages, attachments, or the replies. Older versions of the app connect to OpenRouter directly, without our server.
        </p>
        <p>
          We do not use your messages to train AI models. The companies that run the models follow their own rules: some may keep your messages or use them for training, and we cannot undo that once a message has been sent. OpenRouter explains this in <a href="https://openrouter.ai/privacy">its privacy policy</a>.
        </p>

        <h2>What Stays on Your Phone</h2>
        <p>
          Your chats, custom prompts, memories, profile, and app settings are stored on your device. They leave it only when you send a message, as described above, or when you turn on Cloud Sync.
        </p>

        <h2>What Our Server Keeps</h2>
        <ul>
          <li><strong>Your account:</strong> a random account ID, when you first and last used the app, your credit balance, and how many messages, check-ins, and reward ads you have used. We keep this until you delete your account.</li>
          <li><strong>Credit history:</strong> when you earned or spent credits. Deleted after 180 days.</li>
          <li><strong>Health numbers:</strong> how many replies worked or failed for each AI model, without your account ID or any message text. Deleted after 30 days.</li>
          <li><strong>Replies you report:</strong> the reported reply, your reason, and any details you add. The rest of the chat is not sent.</li>
          <li><strong>Feedback you send:</strong> your text, plus technical details such as your phone model, Android version, free memory and storage, battery level, connection type, language, region, time zone, and the screens you opened in the app. We may also file feedback in our issue tracker on GitHub.</li>
          <li><strong>Messages from the contact form on this website:</strong> your email address and what you wrote, so that we can answer.</li>
        </ul>
        <p>
          Once we have dealt with a report, feedback, or a message, our server deletes it 90 days after you sent it. Our server also uses your IP address for a moment to block abuse, but does not store it.
        </p>

        <h2>Google Sign-In and Cloud Sync</h2>
        <p>
          You can use iChatAI without signing in. If you sign in with Google, Google gives us your name, email address, and profile picture. They are kept with your account in Firebase, a Google service, so that your credits can follow you to a new phone.
        </p>
        <p>
          We use this information only to authenticate your account, provide cloud sync features, and support the core experience of the app. We do not collect or store your Google password, and we do not share your Google account information with unrelated third parties.
        </p>
        <p>
          If you turn on Cloud Sync, the app saves a backup of your chats, memories, prompts, and settings to a hidden app folder (AppDataFolder) in your own Google Drive. You choose what is included. We do not have access to this backup.
        </p>

        <h2>Third-Party Services</h2>
        <ul>
          <li><strong>OpenRouter</strong> and the AI companies behind it receive your messages to write the replies.</li>
          <li><strong>Cloudflare</strong> runs our server, so your connection, including your IP address, passes through it.</li>
          <li><strong>Firebase (Google)</strong> provides sign-in, notifications, protection against fake copies of the app, usage statistics (Analytics), and crash reports (Crashlytics). Crash reports contain a random ID for your installation, technical details about your phone, and the screens you opened. We do not send your chats to Analytics or Crashlytics.</li>
          <li><strong>Google AdMob</strong> shows the reward ads. It may collect device identifiers, such as your advertising ID, to show relevant ads.</li>
          <li><strong>Google Drive</strong> stores your backup if you turn on Cloud Sync.</li>
          <li><strong>GitHub</strong> may hold the feedback you send us.</li>
        </ul>

        <h2>App Permissions</h2>
        <ul>
          <li><strong>Internet:</strong> to reach the AI models, our server, and your backup.</li>
          <li><strong>Camera (optional):</strong> only when you take a photo for a chat or your profile.</li>
          <li><strong>Notifications (optional):</strong> for reminders, announcements, and sync updates.</li>
          <li><strong>Advertising ID:</strong> used by Google AdMob for the reward ads.</li>
        </ul>

        <h2>Deleting Your Data</h2>
        <ul>
          <li><strong>Your backup:</strong> delete it on the Cloud Sync screen in the app. Do this first, because deleting your account does not remove the backup from your Google Drive.</li>
          <li><strong>Your account:</strong> open Account Details in the app and choose Delete Account. This erases your chats and settings on the phone, and your account and credit history on our server.</li>
        </ul>
        <p>
          Reports and feedback you already sent stay without your account ID until they are deleted as described above; to have a copy on GitHub removed, please contact us. If an account was blocked for abuse, we keep its ID so that it stays blocked. Messages already sent to an AI company follow that company&apos;s rules.
        </p>

        <h2>Age</h2>
        <p>iChatAI is intended for people aged 13 and older.</p>

        <h2>This Website</h2>
        <p>
          This website has no ads and no visitor tracking. It is hosted by GitHub, loads its fonts from Google, and asks our server for the state of iChatAI, so all three receive your IP address. If you change between the light and dark look, your browser remembers it.
        </p>

        <h2>Changes to This Policy</h2>
        <p>If something changes, we will update this page and the date at the top.</p>

        <h2>Contact Us</h2>
        <p>
          If you have any questions or concerns about this Privacy Policy, please use our <Link href="/contact">contact page</Link>, or the page of the developer, Muhammad Sufyan Zafar: <a href="https://muhammadsufyanzafar.github.io/portfolio/#contact">https://muhammadsufyanzafar.github.io/portfolio/#contact</a>.
        </p>
      </Prose>
    </Page>
  );
}
