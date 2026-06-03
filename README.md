# SoComOTT – Android TV App UI

A business-oriented OTT streaming platform UI built with **React + Vite**, designed for the Android TV 10-foot experience.

![SoComOTT](https://img.shields.io/badge/Platform-Android%20TV-3B82F6?style=flat-square) ![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react) ![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)

## Overview

SoComOTT delivers enterprise-grade video content — masterclasses, webinars, leadership courses, and advisor sessions — to corporate professionals via Android TV. This repository contains the frontend UI prototype.

## Features

- **Home Screen** — Hero banner carousel, SoCom Business Advisors, Network Channels, content rails (Newly Added, Trending, Continue Watching)
- **Video Library** — Browse all business courses and webinars
- **Search** — Real-time text search with grid results
- **Video Detail** — Cinematic backdrop, metadata, watchlist toggle, related content
- **Player** — Placeholder player with progress bar
- **Network Channels** — Grid view of all business categories + advisors
- **Profile** — User account, subscription, watchlist, settings
- **Settings** — Playback preferences, notifications, app info
- **Login** — Enterprise authentication gate

## Tech Stack

| Layer     | Technology           |
|-----------|---------------------|
| UI        | React 18            |
| Build     | Vite 5              |
| Styling   | CSS-in-JS (embedded)|
| Fonts     | Space Mono, DM Sans |
| Icons     | Inline SVG          |
| Images    | Custom generated    |

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install & Run

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server starts at `http://localhost:5173`.

## Deploy to Cloudflare Pages

### Option A — Direct Upload
1. Run `npm run build`
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → Workers & Pages → Create → Pages
3. Upload the `dist/` folder
4. Your site is live at `your-project.pages.dev`

### Option B — Git Integration (Recommended)
1. Push this repo to GitHub
2. In Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git
3. Select this repository
4. Set build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Deploy — auto-deploys on every push

## Project Structure

```
socomott-androidtv/
├── index.html                  # Entry HTML
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite configuration
├── public/
│   └── images/
│       ├── banners/            # 1400×600 hero banners (3)
│       ├── thumbnails/         # 480×270 video thumbnails (15)
│       ├── categories/         # 480×270 channel cards (6)
│       └── advisors/           # 300×300 advisor portraits (5)
└── src/
    ├── main.jsx                # React entry point
    └── App.jsx                 # Main application component
```

## Design Tokens

| Token              | Value     | Usage                     |
|--------------------|-----------|---------------------------|
| `--bg-deep`        | `#07090E` | App background            |
| `--accent`         | `#3B82F6` | Primary interactive color |
| `--accent-secondary`| `#10B981`| Secondary highlight       |
| `--text-primary`   | `#EDF2F7` | Headings, titles          |
| `--font-display`   | Space Mono| Display headings          |
| `--font-body`      | DM Sans   | Body text                 |

## License

Proprietary — SoComOTT. All rights reserved.
