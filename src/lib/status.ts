import { useQuery } from '@tanstack/react-query';
import { STORE } from './pages';

export const SERVER = import.meta.env.VITE_SERVER_URL ?? 'https://ichatai-server.sufyan-pk444.workers.dev';

type Level = 'good' | 'warn' | 'bad';

/** What the server tells everybody: server/src/status.ts in the app's repository. */
export interface Status {
  state: 'ok' | 'problem' | 'daily_limit' | 'paused';
  message: string;
  models: { name: string; description: string; level: Level | null }[];
  announcement: { title: string; body: string; url: string } | null;
  version: { name: string; date: string; changes: string[]; url: string } | null;
  /** Rewards for each day of the check-in week and for a short ad; empty or 0 = turned off. */
  credits?: { checkIn: number[]; ad: number };
}

export function useStatus() {
  return useQuery({
    queryKey: ['status'],
    queryFn: async () => {
      const started = performance.now();
      const response = await fetch(`${SERVER}/v1/status`, { signal: AbortSignal.timeout(15_000) });
      if (!response.ok) throw new Error(`The server answered ${response.status}`);
      const status: Status = await response.json();
      return { ...status, ms: Math.round(performance.now() - started) };
    },
    // Asks even without internet, so the page can say that this is the problem.
    networkMode: 'always',
    retry: 1,
    staleTime: 60_000,
    refetchInterval: 60_000,
  });
}

/** Where people get the app: the link from the control panel, else the store it is in today. */
export const useStore = () => useStatus().data?.version?.url || STORE;
export const storeLabel = (url: string) => (url.includes('appgallery') ? 'Get it on Huawei AppGallery' : 'Get the app');

/** The free AI replies start again at midnight UTC; people want to know when that is for them. */
export function nextReset(now = new Date()) {
  const reset = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1));
  return reset.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

/** The state in one line, for the footer and the top of the App health page. */
export function summary({ data, isError }: Pick<ReturnType<typeof useStatus>, 'data' | 'isError'>): { level: Level | null; title: string; detail: string } {
  if (isError) {
    return navigator.onLine
      ? { level: 'bad', title: 'iChatAI cannot be reached', detail: 'Our server did not answer. If other websites open normally, the problem is on our side. Your saved chats stay on your phone.' }
      : { level: 'bad', title: 'You are offline', detail: 'Connect to Wi-Fi or mobile data, then check again.' };
  }
  switch (data?.state) {
    case undefined: return { level: null, title: 'Checking iChatAI', detail: 'This takes a moment.' };
    case 'paused': return { level: 'warn', title: 'iChatAI is paused for maintenance', detail: data?.message || 'You can read your saved chats. New messages will work again soon.' };
    case 'daily_limit': return { level: 'warn', title: "Today's free AI replies are used up", detail: `They start again at ${nextReset()} your time.` };
    case 'problem': return { level: 'bad', title: 'AI replies are having problems', detail: 'Many messages get no answer right now. Messages without an answer never cost credits.' };
    case 'ok': return data.models.every((model) => !model.level)
      ? { level: 'good', title: 'iChatAI is online', detail: 'Our server answers. Too few messages were sent in the last 3 hours to say more.' }
      : { level: 'good', title: 'iChatAI is working', detail: 'The server answers and AI replies are coming through.' };
  }
}
