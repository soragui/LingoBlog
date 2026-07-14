# LingoBlog Next.js — Design Spec

**Date:** 2026-07-14
**Source:** Stitch project `projects/8483716206077612176` (LingoBlog Audio English)

## Overview

Rebuild the 3-screen LingoBlog Audio English learning app as a Next.js project with Tailwind CSS and TypeScript. The app is a podcast-based English learning platform with bilingual (English/Chinese) transcript support.

**Scope:** Static mock data, full UI flow. No real audio playback, no backend.

## Screens

| Route | Title | Description |
|-------|-------|-------------|
| `/` | 首页 - 发现课程 (Home) | Podcast discovery with search, difficulty filters, industry categories, continue-listening progress, featured grid |
| `/player` | 播放页 - 沉浸式学习 (Player) | Bilingual immersive player with artwork, playback controls, interactive transcript with tap-to-define |
| `/profile` | 个人中心 - 学习历程 (Profile) | User stats, daily goal ring, streak/words/hours, word bank, history, account links |

## Architecture

```
src/app/
├── layout.tsx              ← Root: Inter font, global CSS, metadata
├── (main)/
│   ├── layout.tsx          ← Shared: BottomNav + TopAppBar
│   ├── page.tsx            ← / → Home
│   ├── player/
│   │   └── page.tsx        ← /player → Player
│   └── profile/
│       └── page.tsx        ← /profile → Profile
```

- Next.js App Router, 3 routes with a `(main)` route group for shared layout
- Pages are server components; interactivity uses client component islands
- `lucide-react` for icons

## Component Tree

```
src/components/
├── layout/
│   ├── TopAppBar.tsx          ← Back button variant + title variant
│   └── BottomNav.tsx          ← 3 tabs with active state (client)
│
├── home/
│   ├── SearchBar.tsx          ← Search input with icon
│   ├── DifficultyFilter.tsx   ← Horizontal scroll pills (client)
│   ├── IndustryTags.tsx       ← Icon + label chips
│   ├── ContinueListening.tsx  ← Progress card with play button
│   └── PodcastGrid.tsx        ← 2-col grid of PodcastCards
│
├── player/
│   ├── ArtworkCard.tsx        ← Artwork with level badge
│   ├── PlaybackControls.tsx   ← Seek bar, skip, play/pause, speed, loop (client)
│   ├── TranscriptPanel.tsx    ← Bilingual sentence list
│   ├── TranscriptLine.tsx     ← Single sentence + translation (client)
│   └── WordPopup.tsx          ← Definition popup (client)
│
├── profile/
│   ├── ProfileHeader.tsx      ← Avatar, name, level, tags
│   ├── DailyGoalRing.tsx      ← SVG progress ring
│   ├── StatCard.tsx           ← Icon + number + label
│   └── MenuList.tsx           ← Link rows with chevrons
│
└── ui/
    ├── PodcastCard.tsx        ← Shared: artwork, title, duration, level
    └── Pill.tsx               ← Shared: rounded-full chip
```

## Data Model

```ts
interface PodcastEpisode {
  id: string
  title: string
  category: "Tech" | "Business" | "Healthcare" | "Art" | "Law"
  level: "Beginner" | "Intermediate" | "Advanced" | "Native/Business"
  levelCode: "A1" | "A2" | "B1" | "B2" | "C1" | "C2"
  duration: number           // seconds
  progress?: number          // 0-100
  artwork: string            // gradient placeholder
  episode: number
}

interface TranscriptSegment {
  id: string
  english: string
  chinese: string
  activeWords?: { word: string; chinese: string; definition: string }[]
}

interface UserProfile {
  name: string
  level: string
  levelCode: string
  tags: string[]
  dailyGoalMinutes: number
  dailyProgressMinutes: number
  streak: number
  wordsLearned: number
  listeningHours: number
  wordbankNewCount: number
}
```

Mock data in `src/lib/data.ts`. 5–6 podcasts, one full transcript, one user profile. Artwork uses CSS gradient placeholders (no external images).

## Design Tokens

| Token | Tailwind Class |
|-------|---------------|
| Primary text/buttons | `indigo-900` (#312e81) |
| Primary containers | `indigo-800` (#3730a3) |
| Subtle bg, pills | `indigo-100` (#e0e7ff) |
| Secondary accents | `blue-600` (#2563eb) |
| Background | `gray-50` (#f9fafb) |
| Cards | `white` |
| Body text | `gray-800` (#1f2937) |
| Muted text | `gray-400`–`gray-600` |
| Borders | `gray-200` (#e5e7eb) |

- **Font:** Inter (next/font/google), weights 400–700
- **Radius:** `rounded-xl` for cards, `rounded-full` for pills, `rounded-lg` for thumbnails
- **Mobile-first:** `max-w-lg` container (~390px) centered on desktop
- **Icons:** lucide-react

## Interactions (Client Islands)

1. **BottomNav** — active tab highlighting based on `usePathname()`
2. **DifficultyFilter** — horizontal pill selection with active state (single select)
3. **PlaybackControls** — play/pause toggle, seek bar drag (visual only, no audio)
4. **TranscriptLine** — tap a marked word → shows WordPopup
5. **WordPopup** — displays word/translation/definition with save button, auto-dismiss
6. **TopAppBar** — header shadow on scroll (home/profile), back button on player

## File Summary

```
src/
├── app/
│   ├── layout.tsx
│   ├── globals.css
│   ├── (main)/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── player/page.tsx
│   │   └── profile/page.tsx
├── components/
│   ├── layout/TopAppBar.tsx
│   ├── layout/BottomNav.tsx
│   ├── home/SearchBar.tsx
│   ├── home/DifficultyFilter.tsx
│   ├── home/IndustryTags.tsx
│   ├── home/ContinueListening.tsx
│   ├── home/PodcastGrid.tsx
│   ├── player/ArtworkCard.tsx
│   ├── player/PlaybackControls.tsx
│   ├── player/TranscriptPanel.tsx
│   ├── player/TranscriptLine.tsx
│   ├── player/WordPopup.tsx
│   ├── profile/ProfileHeader.tsx
│   ├── profile/DailyGoalRing.tsx
│   ├── profile/StatCard.tsx
│   ├── profile/MenuList.tsx
│   └── ui/PodcastCard.tsx
│   └── ui/Pill.tsx
└── lib/
    ├── data.ts
    └── types.ts
```

**18 components, 3 pages, 2 data files.**
