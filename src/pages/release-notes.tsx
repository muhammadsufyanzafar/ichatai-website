import { Link } from 'wouter';
import { Page, Prose } from '@/components/page';
import { useStatus, useStore } from '@/lib/status';

export default function ReleaseNotes() {
  // The newest version comes from the control panel, the same text the app shows when it offers an update.
  const newest = useStatus().data?.version;
  const store = useStore();
  return (
    <Page title="Release notes" intro="What is new in each version of iChatAI.">
      <Prose>
        {newest && newest.name !== '2.0' && (
          <section>
            <h2 className="!mt-0">Version {newest.name}</h2>
            {newest.date && <p>Released {newest.date}</p>}
            <ul>{newest.changes.map((change) => <li key={change}>{change}</li>)}</ul>
            <p><a href={store}>Get this version</a></p>
          </section>
        )}

        <h2>Version 2.0</h2>
        <p>Released August 2026</p>

        <h3>New</h3>
        <ul>
          <li>The whole app in 10 languages: English, Arabic, Chinese, French, German, Hindi, Italian, Portuguese, Spanish and Urdu.</li>
          <li>Notifications: a reminder for the daily check-in, and news about the app. You choose which ones you want.</li>
          <li>Quick prompts at the message field, to start a chat with one tap.</li>
        </ul>

        <h3>Better</h3>
        <ul>
          <li>Cloud Sync checks that a backup really arrived in Google Drive, and says more clearly what to do when it did not.</li>
          <li>The menu and the message field were redesigned.</li>
        </ul>

        <h3>Fixed</h3>
        <ul>
          <li>Google sign-in and permission errors that stopped the backup.</li>
          <li>Feedback that could not be sent.</li>
        </ul>

        <p>Something does not work, or you miss something? <Link href="/contact">Tell us</Link>.</p>
      </Prose>
    </Page>
  );
}
