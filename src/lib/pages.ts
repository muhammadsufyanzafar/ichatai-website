export const SITE = 'https://ichatai-website.is-cool.dev';
export const STORE = 'https://appgallery.huawei.com/#/app/C108762671';
export const SUPPORT = 'https://muhammadsufyanzafar.github.io/portfolio/#contact';

/**
 * Every page with the title and text shown in browser tabs, search results and link previews.
 * The build makes one file per address from this list (vite.config.ts), so a new page must be added here too.
 */
export const PAGES: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'iChatAI: AI chat app for Android',
    description: 'Ask questions, write and learn with different AI models. Your chats are saved on your phone, and you can back them up to your own Google Drive.',
  },
  '/about': { title: 'About iChatAI', description: 'What iChatAI does, who makes it and how it pays for the AI models.' },
  '/contact': { title: 'Contact iChatAI', description: 'Send a question, an idea or a problem to the person who makes iChatAI.' },
  '/privacy': { title: 'Privacy Policy of iChatAI', description: 'What iChatAI stores, where your messages go and how to delete your data.' },
  '/terms': { title: 'Terms of Service of iChatAI', description: 'The rules for using iChatAI.' },
  '/release-notes': { title: 'Release notes of iChatAI', description: 'What is new in each version of iChatAI.' },
  '/service-status': { title: 'App health of iChatAI', description: 'See whether iChatAI is working right now, checked live.' },
};
