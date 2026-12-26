# iChatAI Website

The website of iChatAI, an AI chat app for Android: what the app does, live app health, release notes, help and the legal pages.

## Connected to the server

The website shows what the owner sets in the control panel, without publishing the website again. All requests are in `src/lib/status.ts`, `faq.tsx` and `contact.tsx`; the server is in the app's repository, folder `server`.

| On the website | From the control panel |
|---|---|
| Bar at the top of every page | Announcement, maintenance mode, problems |
| Model list and App health | Models and how they are doing right now |
| Check-in week and ad reward | Pricing |
| Questions | English questions in Content, after the ones in `faq.tsx` |
| Newest version, download link, release notes | App update in Content |
| Contact form | Messages arrive in the Inbox |

If the server does not answer, the pages still work with their own text.

## Rules

- `/privacy`, `/terms`, `/release-notes` and `/service-status` are opened by the app. Never rename them.
- A new page needs a route in `src/App.tsx` and an entry in `src/lib/pages.ts`. The build makes one file per address from that list, and the sitemap.
- The home page keeps the app's name, its purpose, why it uses Google Drive, and links to the privacy policy and terms. Google checks this.
- Only claims that are true in the app. When the server stores something new, change `src/pages/privacy.tsx` too.
- Colours and motion are in `src/index.css`. Animations use `transform` and `opacity`, stay short, and only fade for people who ask for less motion. The guides in `.claude/skills` (MIT, by Emil Kowalski) say more.

## Tech Stack

React 19, TypeScript, Vite, Tailwind CSS, Wouter for routing, TanStack Query.

## Project Structure

- src/components – header, footer, page frame, and the sections of the home page
- src/pages – one file per page
- src/lib – page list and server connection
- public – pictures and files for search engines

## Getting Started

### Prerequisites

- Node.js (18+ recommended)
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

This starts the local Vite development server. It uses the live server; set `VITE_SERVER_URL` to use a local one.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Deploy

```bash
npm run deploy
```

This puts the built site from the dist folder on GitHub Pages. It can take up to 5 minutes until everybody sees it.

## Contribution

Contributions are welcome. If you want to improve the site, feel free to open an issue or submit a pull request.

## Notes

This project is currently set up as a frontend/static website and is suitable for hosting on platforms such as GitHub Pages, Netlify, or Vercel.
