# 💬 UnQChat

A fully functional WhatsApp-inspired chat application built with **React + Vite**.
Works entirely in the browser — all chats, contacts, statuses and settings are saved
locally (localStorage), so it can be deployed as a static site on **Cloudflare Pages**.

> 🧪 Local functional demo — no backend needed. Messages, auto-replies, statuses,
> calls, dark/light theme and more all work out of the box.

## ✨ Features

- **Onboarding** — set your name, status & avatar colour
- **Chats** — start a chat, send messages with **delivered/read ticks**, pin, mute,
  clear & delete chats, search
- **Smart auto-replies** — contacts reply back automatically with timers + unread badges
- **Emoji picker** & attachment menu
- **Status** — post status updates, view others' statuses in a story-style viewer
- **Calls tab** — incoming/outgoing/missed call history
- **Profile settings** — edit name/about, switch avatar colour
- **Dark & light themes** (WhatsApp-style)
- **Responsive** — desktop & mobile layouts
- **Persistence** — everything saved to localStorage

## 🚀 Getting started

```bash
npm install
npm run dev        # start dev server
npm run build      # production build (outputs to dist/)
npm run preview    # preview the production build
```

## ☁️ Deploy to Cloudflare Pages

### Option A — connect Git (recommended)
1. Push this repo to GitHub.
2. In the Cloudflare dashboard go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Choose this repo.
4. Build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Deploy 🎉

### Option B — direct upload
1. Run `npm run build`.
2. In Cloudflare Pages → Create → **Direct Upload**.
3. Upload the `dist/` folder.

## 🧱 Tech stack

- React 18
- Vite 5
- Plain CSS (no UI framework needed)
- localStorage for persistence

## 📁 Project structure

```
src/
  components/   # Sidebar, ChatWindow, Status, Modals, etc.
  context/      # AppContext (state + persistence)
  data/         # seed contacts/chats/statuses
  utils/        # helpers
  index.css     # all styling + themes
public/         # static assets, _redirects for SPA
```

Made with ❤️ by Sandeep Gaddam.
