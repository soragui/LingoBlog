# LingoBlog Next.js Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 3-screen LingoBlog English learning app as a Next.js project with Tailwind CSS, TypeScript, lucide-react icons, and static mock data.

**Architecture:** Next.js App Router with a `(main)` route group sharing a TopAppBar + BottomNav layout. Pages are server components; interactive elements (tab selection, word tap, play/pause toggle) are client component islands. Mock data lives in `src/lib/data.ts`, shared types in `src/lib/types.ts`.

**Tech Stack:** Next.js 15, React 19, Tailwind CSS 4, TypeScript, lucide-react, next/font/google (Inter)

## Global Constraints

- TypeScript strict mode enabled
- All pages are server components; `"use client"` only on interactive leaves
- Mobile-first: `max-w-lg` container centered on desktop
- No external images — artwork uses CSS gradient placeholders
- No audio playback — player controls are visual-only toggles
- Design tokens: indigo-900 primary, gray-50 background, white cards, Inter font
- No `eslint` disable comments or `any` types
- No new dependencies beyond `lucide-react`

---

### Task 1: Scaffold Next.js project

**Files:**
- Create: all project scaffold files via `create-next-app`
- Test: `npm run dev` starts without errors

**Produces:** Working Next.js project at `/home/soragui/Work/open_learn/nextjs/`

- [ ] **Step 1: Run create-next-app**

```bash
cd /home/soragui/Work/open_learn/nextjs && npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --no-import-alias --turbopack
```

When prompted about overwriting existing files, answer "yes" (the directory only has `.claude/`, `github_clone/`, and `docs/`).

- [ ] **Step 2: Verify project structure**

```bash
ls src/app/layout.tsx src/app/page.tsx src/app/globals.css tailwind.config.ts tsconfig.json
```

Expected: All 5 files exist.

- [ ] **Step 3: Verify dev server starts**

```bash
npm run dev &
sleep 8 && curl -s -o /dev/null -w "%{http_code}" http://localhost:3000
```

Expected: `200`. Then `kill %1`.

- [ ] **Step 4: Install lucide-react**

```bash
npm install lucide-react
```

- [ ] **Step 5: Commit**

```bash
git init && git add -A && git commit -m "chore: scaffold Next.js project with Tailwind CSS and TypeScript

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 2: Configure Tailwind and global styles

**Files:**
- Modify: `src/app/globals.css`
- Modify: `tailwind.config.ts` (or the Tailwind 4 CSS config)

**Interfaces:**
- Produces: Tailwind theme with Inter font, design token colors available as utility classes

**Note:** Tailwind CSS v4 (default in latest create-next-app) uses CSS-based configuration in `globals.css` via `@theme` blocks, not `tailwind.config.ts`. If `tailwind.config.ts` exists instead, use that.

- [ ] **Step 1: Replace `src/app/globals.css`**

If the project uses Tailwind v4 (check for `@import "tailwindcss"` at top of globals.css), replace with:

```css
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
}

body {
  @apply bg-gray-50 text-gray-800 antialiased;
}
```

If the project uses Tailwind v3 (`tailwind.config.ts` exists), write:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply bg-gray-50 text-gray-800 antialiased;
}
```

- [ ] **Step 2: Verify Tailwind is working**

```bash
npm run dev &
sleep 5 && curl -s http://localhost:3000 | grep -q "bg-gray-50\|antialiased"
```

Expected: exit code 0. Then `kill %1`.

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "style: configure Tailwind with design tokens and Inter font

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 3: Create types and mock data

**Files:**
- Create: `src/lib/types.ts`
- Create: `src/lib/data.ts`

**Interfaces:**
- Produces:
  - `PodcastEpisode` type (id, title, category, level, levelCode, duration, progress?, episode)
  - `TranscriptSegment` type (id, english, chinese, activeWords?)
  - `ActiveWord` type (word, chinese, definition)
  - `UserProfile` type (name, level, levelCode, tags, dailyGoalMinutes, dailyProgressMinutes, streak, wordsLearned, listeningHours, wordbankNewCount)
  - `podcasts: PodcastEpisode[]` — 5 mock episodes
  - `transcript: TranscriptSegment[]` — 6 mock segments
  - `userProfile: UserProfile` — 1 mock user

- [ ] **Step 1: Write `src/lib/types.ts`**

```ts
export type Category = "Tech" | "Business" | "Healthcare" | "Art" | "Law";

export type Level = "Beginner" | "Intermediate" | "Advanced" | "Native/Business";

export type LevelCode = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface PodcastEpisode {
  id: string;
  title: string;
  category: Category;
  level: Level;
  levelCode: LevelCode;
  duration: number; // seconds
  progress?: number; // 0-100
  gradient: string; // CSS gradient for artwork placeholder
  episode: number;
}

export interface ActiveWord {
  word: string;
  chinese: string;
  definition: string;
}

export interface TranscriptSegment {
  id: string;
  english: string;
  chinese: string;
  activeWords?: ActiveWord[];
}

export interface UserProfile {
  name: string;
  level: Level;
  levelCode: LevelCode;
  tags: string[];
  dailyGoalMinutes: number;
  dailyProgressMinutes: number;
  streak: number;
  wordsLearned: number;
  listeningHours: number;
  wordbankNewCount: number;
}
```

- [ ] **Step 2: Write `src/lib/data.ts`**

```ts
import type { PodcastEpisode, TranscriptSegment, UserProfile } from "./types";

export const podcasts: PodcastEpisode[] = [
  {
    id: "1",
    title: "The Future of AI Ethics",
    category: "Tech",
    level: "Intermediate",
    levelCode: "B2",
    duration: 1320,
    progress: 65,
    gradient: "from-indigo-500 to-blue-600",
    episode: 42,
  },
  {
    id: "2",
    title: "Mastering Cross-Cultural Negotiations",
    category: "Business",
    level: "Advanced",
    levelCode: "C1",
    duration: 1080,
    gradient: "from-blue-600 to-cyan-500",
    episode: 18,
  },
  {
    id: "3",
    title: "Precision Medicine: New Horizons",
    category: "Healthcare",
    level: "Intermediate",
    levelCode: "B1",
    duration: 1440,
    gradient: "from-emerald-500 to-teal-600",
    episode: 24,
  },
  {
    id: "4",
    title: "Sustainability in Modern Architecture",
    category: "Art",
    level: "Beginner",
    levelCode: "A2",
    duration: 900,
    gradient: "from-amber-500 to-orange-600",
    episode: 15,
  },
  {
    id: "5",
    title: "The Rise of Rust in System Dev",
    category: "Tech",
    level: "Advanced",
    levelCode: "C1",
    duration: 1860,
    gradient: "from-violet-500 to-purple-700",
    episode: 31,
  },
];

export const transcript: TranscriptSegment[] = [
  {
    id: "seg-1",
    english:
      "Many researchers argue that language acquisition is a purely biological phenomenon.",
    chinese:
      "许多研究人员认为，语言习得纯粹是一种生物现象。",
  },
  {
    id: "seg-2",
    english:
      "However, recent studies in neurolinguistics suggest that environmental stimuli play a far more significant role than previously thought.",
    chinese:
      "然而，最近的神经语言学研究表明，环境刺激所起的作用比以前认为的要重要得多。",
    activeWords: [
      {
        word: "neurolinguistics",
        chinese: "神经语言学",
        definition:
          "The study of the relationship between language and the brain.",
      },
      {
        word: "stimuli",
        chinese: "刺激物",
        definition:
          "Something that rouses activity or energy in someone or something.",
      },
    ],
  },
  {
    id: "seg-3",
    english:
      'This leads us to reconsider the traditional "Nature vs Nurture" debate in educational psychology.',
    chinese:
      "这引导我们重新思考教育心理学中传统的"先天与后天"之争。",
  },
  {
    id: "seg-4",
    english:
      "For instance, the way a child interacts with digital media can fundamentally alter cognitive structures.",
    chinese:
      "例如，儿童与数字媒体互动的方式可以从根本上改变认知结构。",
    activeWords: [
      {
        word: "cognitive",
        chinese: "认知的",
        definition:
          "Relating to the mental processes of perception, memory, judgment, and reasoning.",
      },
    ],
  },
  {
    id: "seg-5",
    english:
      "Neuroplasticity research demonstrates that the brain remains adaptable well into adulthood.",
    chinese:
      "神经可塑性研究表明，大脑在成年后仍然保持着适应能力。",
    activeWords: [
      {
        word: "neuroplasticity",
        chinese: "神经可塑性",
        definition:
          "The ability of the brain to form and reorganize synaptic connections, especially in response to learning.",
      },
    ],
  },
  {
    id: "seg-6",
    english:
      "This has profound implications for how we design language learning curricula for professionals.",
    chinese:
      "这对我们为专业人士设计语言学习课程具有深远的影响。",
  },
];

export const userProfile: UserProfile = {
  name: "Academic Learner",
  level: "Intermediate",
  levelCode: "B2",
  tags: ["Finance Specialist", "Daily Goal: 30m"],
  dailyGoalMinutes: 30,
  dailyProgressMinutes: 22,
  streak: 12,
  wordsLearned: 1482,
  listeningHours: 48.5,
  wordbankNewCount: 128,
};
```

- [ ] **Step 3: Verify TypeScript compilation**

```bash
npx tsc --noEmit
```

Expected: exit code 0, no errors.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: add types and mock data for LingoBlog

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 4: Create shared UI components (Pill, PodcastCard)

**Files:**
- Create: `src/components/ui/Pill.tsx`
- Create: `src/components/ui/PodcastCard.tsx`

**Interfaces:**
- Consumes: `Level` type from `src/lib/types.ts`
- Produces:
  - `<Pill>` — accepts `label`, `active?`, `icon?`, `onClick?`, `className?`
  - `<PodcastCard>` — accepts `podcast: PodcastEpisode`, `variant: "grid" | "list"`, `showProgress?: boolean`

- [ ] **Step 1: Write `src/components/ui/Pill.tsx`**

```tsx
import type { ReactNode } from "react";

interface PillProps {
  label: string;
  active?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
  className?: string;
}

export function Pill({ label, active, icon, onClick, className = "" }: PillProps) {
  const base =
    "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors";
  const activeStyle = active
    ? "bg-indigo-900 text-white"
    : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100";

  return (
    <button onClick={onClick} className={`${base} ${activeStyle} ${className}`}>
      {icon}
      {label}
    </button>
  );
}
```

- [ ] **Step 2: Write `src/components/ui/PodcastCard.tsx`**

```tsx
import { Clock } from "lucide-react";
import type { PodcastEpisode } from "@/lib/types";

interface PodcastCardProps {
  podcast: PodcastEpisode;
  showProgress?: boolean;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  return `${mins} min`;
}

export function PodcastCard({ podcast, showProgress }: PodcastCardProps) {
  return (
    <div className="flex gap-4 p-2 hover:bg-gray-50 transition-colors rounded-xl cursor-pointer group">
      {/* Artwork */}
      <div
        className={`w-24 h-24 rounded-lg bg-gradient-to-br ${podcast.gradient} flex-none flex items-center justify-center`}
      >
        <span className="text-white/60 text-2xl font-bold">
          {podcast.episode}
        </span>
      </div>

      {/* Info */}
      <div className="flex flex-col justify-center gap-1 min-w-0">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          {podcast.category}
        </span>
        <h4 className="text-base font-semibold text-gray-800 leading-tight truncate">
          {podcast.title}
        </h4>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Clock className="w-4 h-4" />
          <span>{formatDuration(podcast.duration)}</span>
          <span className="w-1 h-1 rounded-full bg-gray-300" />
          <span>{podcast.level}</span>
        </div>
        {showProgress && podcast.progress !== undefined && (
          <div className="mt-2 space-y-1">
            <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full"
                style={{ width: `${podcast.progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Verify TypeScript compilation**

```bash
npx tsc --noEmit
```

Expected: exit code 0.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: add shared Pill and PodcastCard components

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 5: Create TopAppBar layout component

**Files:**
- Create: `src/components/layout/TopAppBar.tsx`

**Interfaces:**
- Produces: `<TopAppBar>` — accepts `variant: "home" | "player" | "profile"`, optional `title?: string`, `onMenuClick?`, `onBackClick?`

- [ ] **Step 1: Write `src/components/layout/TopAppBar.tsx`**

```tsx
"use client";

import { useEffect, useState } from "react";
import { Menu, ArrowLeft, Share2 } from "lucide-react";

interface TopAppBarProps {
  variant: "home" | "player" | "profile";
  onMenuClick?: () => void;
  onBackClick?: () => void;
}

export function TopAppBar({ variant, onMenuClick, onBackClick }: TopAppBarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 bg-white border-gray-200 flex items-center justify-between px-4 h-16 transition-shadow ${
        scrolled ? "shadow-md border-b-0" : "border-b"
      }`}
    >
      <div className="flex items-center gap-4">
        {variant === "player" ? (
          <button
            onClick={onBackClick}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-6 h-6 text-indigo-900" />
          </button>
        ) : (
          <button
            onClick={onMenuClick}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Menu"
          >
            <Menu className="w-6 h-6 text-indigo-900" />
          </button>
        )}
        <h1 className="text-2xl font-semibold text-indigo-900">LingoBlog</h1>
      </div>

      <div className="flex items-center gap-3">
        {variant === "player" && (
          <button
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Share"
          >
            <Share2 className="w-5 h-5 text-gray-500" />
          </button>
        )}
        {/* Avatar placeholder */}
        <div className="w-8 h-8 rounded-full bg-indigo-800 flex items-center justify-center">
          <span className="text-white text-xs font-bold">A</span>
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Verify TypeScript compilation**

```bash
npx tsc --noEmit
```

Expected: exit code 0.

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: add TopAppBar layout component with scroll shadow

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 6: Create BottomNav layout component

**Files:**
- Create: `src/components/layout/BottomNav.tsx`

**Interfaces:**
- Produces: `<BottomNav>` — 3 tabs (Home, Player, Profile) with active state from `usePathname()`

- [ ] **Step 1: Write `src/components/layout/BottomNav.tsx`**

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Headphones, User } from "lucide-react";

const tabs = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/player", label: "Player", Icon: Headphones },
  { href: "/profile", label: "Profile", Icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 w-full z-50 bg-white border-t border-gray-200 flex justify-around items-center h-20">
      {tabs.map(({ href, label, Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center justify-center gap-1 transition-colors ${
              active ? "text-indigo-900 font-semibold" : "text-gray-400 hover:text-indigo-900"
            }`}
          >
            <Icon
              className="w-6 h-6"
              fill={active ? "currentColor" : "none"}
              strokeWidth={active ? 2.5 : 2}
            />
            <span className="text-xs">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
```

- [ ] **Step 2: Verify TypeScript compilation**

```bash
npx tsc --noEmit
```

Expected: exit code 0.

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: add BottomNav with active route highlighting

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 7: Create (main) route group layout and root layout

**Files:**
- Modify: `src/app/layout.tsx` (root — Inter font)
- Create: `src/app/(main)/layout.tsx` (shared TopAppBar + BottomNav)

**Interfaces:**
- Consumes: `TopAppBar`, `BottomNav` components
- Produces: Root layout with Inter font, route-group layout wrapping pages with nav chrome

- [ ] **Step 1: Write `src/app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "LingoBlog",
  description: "Learn English through podcasts",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Write `src/app/(main)/layout.tsx`**

```tsx
import { TopAppBar } from "@/components/layout/TopAppBar";
import { BottomNav } from "@/components/layout/BottomNav";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-lg mx-auto relative min-h-screen bg-gray-50">
        <TopAppBar variant="home" />
        <main className="pt-20 pb-24">{children}</main>
        <BottomNav />
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Verify the app compiles and starts**

```bash
npx tsc --noEmit && npm run dev &
sleep 8 && curl -s -o /dev/null -w "%{http_code}" http://localhost:3000
```

Expected: `200`. Then `kill %1`.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: add root layout with Inter font and (main) route group layout

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 8: Create Home page components (SearchBar, DifficultyFilter, IndustryTags)

**Files:**
- Create: `src/components/home/SearchBar.tsx`
- Create: `src/components/home/DifficultyFilter.tsx`
- Create: `src/components/home/IndustryTags.tsx`

**Interfaces:**
- Consumes: `Category`, `Level` types from `@/lib/types`
- Produces:
  - `<SearchBar>` — search input with icon
  - `<DifficultyFilter>` — client component, horizontal scroll pills, single-select
  - `<IndustryTags>` — icon + label chips for categories

- [ ] **Step 1: Write `src/components/home/SearchBar.tsx`**

```tsx
import { Search } from "lucide-react";

export function SearchBar() {
  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
      <input
        className="w-full h-14 pl-12 pr-4 bg-white border border-gray-200 rounded-xl focus:border-indigo-900 focus:ring-1 focus:ring-indigo-900 outline-none transition-all text-base text-gray-800 placeholder:text-gray-400"
        placeholder="Search lessons, vocabulary, or industries..."
        type="text"
      />
    </div>
  );
}
```

- [ ] **Step 2: Write `src/components/home/DifficultyFilter.tsx`**

```tsx
"use client";

import { useState } from "react";
import { Pill } from "@/components/ui/Pill";
import type { Level } from "@/lib/types";

const levels: Level[] = ["Beginner", "Intermediate", "Advanced", "Native/Business"];

export function DifficultyFilter() {
  const [active, setActive] = useState<Level>("Beginner");

  return (
    <section className="space-y-2">
      <h2 className="text-xl font-semibold text-gray-800">Difficulty Levels</h2>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {levels.map((level) => (
          <Pill
            key={level}
            label={level}
            active={active === level}
            onClick={() => setActive(level)}
          />
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Write `src/components/home/IndustryTags.tsx`**

```tsx
import { Monitor, TrendingUp, Stethoscope, Palette, Gavel } from "lucide-react";
import type { Category } from "@/lib/types";

const categories: { label: Category; Icon: React.ComponentType<{ className?: string }> }[] = [
  { label: "Tech", Icon: Monitor },
  { label: "Business", Icon: TrendingUp },
  { label: "Healthcare", Icon: Stethoscope },
  { label: "Art", Icon: Palette },
  { label: "Law", Icon: Gavel },
];

export function IndustryTags() {
  return (
    <section className="space-y-2">
      <h2 className="text-xl font-semibold text-gray-800">Industries</h2>
      <div className="flex flex-wrap gap-2">
        {categories.map(({ label, Icon }) => (
          <button
            key={label}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 text-indigo-900 text-sm font-medium hover:bg-indigo-200 transition-colors cursor-pointer"
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Verify TypeScript compilation**

```bash
npx tsc --noEmit
```

Expected: exit code 0.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: add Home page sub-components (SearchBar, DifficultyFilter, IndustryTags)

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 9: Create ContinueListening and PodcastGrid components

**Files:**
- Create: `src/components/home/ContinueListening.tsx`
- Create: `src/components/home/PodcastGrid.tsx`

**Interfaces:**
- Consumes: `PodcastCard` from `@/components/ui/PodcastCard`, `podcasts` from `@/lib/data`, `PodcastEpisode` type
- Produces:
  - `<ContinueListening>` — one card showing the first podcast with progress
  - `<PodcastGrid>` — 2-col grid of PodcastCards

- [ ] **Step 1: Write `src/components/home/ContinueListening.tsx`**

```tsx
import { Play } from "lucide-react";
import { podcasts } from "@/lib/data";

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function ContinueListening() {
  const active = podcasts[0];
  if (!active.progress) return null;

  const elapsed = Math.round((active.progress / 100) * active.duration);

  return (
    <section className="space-y-2">
      <h2 className="text-xl font-semibold text-gray-800">Continue Listening</h2>
      <div className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4 items-center cursor-pointer hover:shadow-md transition-shadow group">
        {/* Artwork */}
        <div
          className={`w-20 h-20 rounded-lg bg-gradient-to-br ${active.gradient} flex-none flex items-center justify-center`}
        >
          <span className="text-white/60 text-xl font-bold">{active.episode}</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold text-indigo-900">
                {active.title}
              </h3>
              <p className="text-sm text-gray-500">
                {active.category} &bull; {active.levelCode} {active.level}
              </p>
            </div>
            <Play className="w-8 h-8 text-indigo-900 fill-indigo-900 group-hover:scale-110 transition-transform" />
          </div>

          {/* Progress bar */}
          <div className="space-y-1">
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full"
                style={{ width: `${active.progress}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-400 font-medium">
              <span>{formatTime(elapsed)}</span>
              <span>{formatTime(active.duration)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Write `src/components/home/PodcastGrid.tsx`**

```tsx
import { PodcastCard } from "@/components/ui/PodcastCard";
import { podcasts } from "@/lib/data";

export function PodcastGrid() {
  return (
    <section className="space-y-2 pb-10">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">Featured Podcasts</h2>
        <button className="text-indigo-900 text-sm font-medium hover:underline">
          View All
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {podcasts.slice(1).map((podcast) => (
          <PodcastCard key={podcast.id} podcast={podcast} />
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Verify TypeScript compilation**

```bash
npx tsc --noEmit
```

Expected: exit code 0.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: add ContinueListening and PodcastGrid components

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 10: Assemble Home page

**Files:**
- Create: `src/app/(main)/page.tsx`
- Modify: `src/app/(main)/layout.tsx` (make variant dynamic — or keep simple)

**Interfaces:**
- Consumes: All home sub-components, `(main)/layout.tsx`
- Produces: Complete Home page at `/`

**Note:** The `(main)/layout.tsx` currently hardcodes `variant="home"` on TopAppBar. For now, that's fine — each page will need to set its own variant. Since the layout is shared, we'll use a client wrapper or accept the default. For simplicity, the home page works with the existing layout.

- [ ] **Step 1: Write `src/app/(main)/page.tsx`**

```tsx
import { SearchBar } from "@/components/home/SearchBar";
import { DifficultyFilter } from "@/components/home/DifficultyFilter";
import { IndustryTags } from "@/components/home/IndustryTags";
import { ContinueListening } from "@/components/home/ContinueListening";
import { PodcastGrid } from "@/components/home/PodcastGrid";

export default function HomePage() {
  return (
    <div className="px-4 space-y-8">
      <section className="mt-2">
        <SearchBar />
      </section>
      <DifficultyFilter />
      <IndustryTags />
      <ContinueListening />
      <PodcastGrid />
    </div>
  );
}
```

- [ ] **Step 2: Verify the page renders**

```bash
npm run dev &
sleep 6 && curl -s http://localhost:3000 | grep -q "LingoBlog"
```

Expected: exit code 0. Then `kill %1`.

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: assemble Home page with all sections

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 11: Create Player page components (ArtworkCard, PlaybackControls)

**Files:**
- Create: `src/components/player/ArtworkCard.tsx`
- Create: `src/components/player/PlaybackControls.tsx`

**Interfaces:**
- Consumes: `PodcastEpisode` type
- Produces:
  - `<ArtworkCard>` — podcast artwork with level badge overlay
  - `<PlaybackControls>` — client component with seek bar, play/pause, skip, speed, loop

- [ ] **Step 1: Write `src/components/player/ArtworkCard.tsx`**

```tsx
import type { PodcastEpisode } from "@/lib/types";

interface ArtworkCardProps {
  episode: PodcastEpisode;
}

export function ArtworkCard({ episode }: ArtworkCardProps) {
  return (
    <section className="space-y-4">
      {/* Artwork */}
      <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-white border border-gray-200 shadow-sm group">
        <div
          className={`w-full h-full bg-gradient-to-br ${episode.gradient} flex items-center justify-center`}
        >
          <span className="text-white/40 text-8xl font-bold">
            {episode.episode}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-4 left-4">
          <span className="inline-block px-2 py-1 bg-indigo-900 text-white text-xs font-semibold rounded-md">
            {episode.levelCode} - {episode.level.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Title */}
      <div className="text-center space-y-1">
        <h2 className="text-xl font-semibold text-indigo-900">
          {episode.title}
        </h2>
        <p className="text-base text-gray-500">
          LingoBlog Originals &bull; Ep. {episode.episode}
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Write `src/components/player/PlaybackControls.tsx`**

```tsx
"use client";

import { useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Repeat } from "lucide-react";

const TOTAL_SECONDS = 765; // 12:45
const CURRENT_SECONDS = 252; // 04:12

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export function PlaybackControls() {
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(CURRENT_SECONDS);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-4">
      {/* Seek bar */}
      <div className="space-y-1">
        <input
          type="range"
          min={0}
          max={TOTAL_SECONDS}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="w-full accent-indigo-900 h-1.5 rounded-full appearance-none bg-gray-200 cursor-pointer"
        />
        <div className="flex justify-between text-xs text-gray-500 font-medium">
          <span>{formatTime(position)}</span>
          <span>{formatTime(TOTAL_SECONDS)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between px-2">
        {/* Speed */}
        <button className="px-2 py-1 text-sm font-bold text-indigo-900 hover:bg-gray-100 rounded transition-colors">
          1.25x
        </button>

        {/* Main buttons */}
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <SkipBack className="w-6 h-6 text-indigo-900" />
          </button>
          <button
            onClick={() => setPlaying(!playing)}
            className="w-14 h-14 bg-indigo-900 text-white rounded-full flex items-center justify-center hover:bg-indigo-800 transition-all active:scale-95 shadow-md shadow-indigo-900/20"
          >
            {playing ? (
              <Pause className="w-8 h-8 fill-white" />
            ) : (
              <Play className="w-8 h-8 fill-white ml-1" />
            )}
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <SkipForward className="w-6 h-6 text-indigo-900" />
          </button>
        </div>

        {/* Loop */}
        <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <Repeat className="w-5 h-5 text-gray-400" />
        </button>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Verify TypeScript compilation**

```bash
npx tsc --noEmit
```

Expected: exit code 0.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: add ArtworkCard and PlaybackControls for Player page

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 12: Create Transcript components (TranscriptLine, WordPopup, TranscriptPanel)

**Files:**
- Create: `src/components/player/TranscriptLine.tsx`
- Create: `src/components/player/WordPopup.tsx`
- Create: `src/components/player/TranscriptPanel.tsx`

**Interfaces:**
- Consumes: `TranscriptSegment`, `ActiveWord` types; `transcript` data
- Produces:
  - `<TranscriptLine>` — client, one bilingual segment, tap-to-define
  - `<WordPopup>` — client, word definition overlay with save button
  - `<TranscriptPanel>` — scrollable transcript with auto-scroll toggle

- [ ] **Step 1: Write `src/components/player/TranscriptLine.tsx`**

```tsx
"use client";

import type { TranscriptSegment, ActiveWord } from "@/lib/types";

interface TranscriptLineProps {
  segment: TranscriptSegment;
  isCurrent?: boolean;
  onWordTap?: (word: ActiveWord) => void;
}

export function TranscriptLine({
  segment,
  isCurrent,
  onWordTap,
}: TranscriptLineProps) {
  const renderEnglish = () => {
    if (!segment.activeWords || segment.activeWords.length === 0) {
      return segment.english;
    }

    const activeWordSet = new Set(segment.activeWords.map((aw) => aw.word));
    // Split on word boundaries for active words
    const parts = segment.english.split(
      new RegExp(`(${segment.activeWords.map((aw) => aw.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi")
    );

    return parts.map((part, i) => {
      const matchedWord = segment.activeWords?.find(
        (aw) => aw.word.toLowerCase() === part.toLowerCase()
      );
      if (matchedWord) {
        return (
          <span
            key={i}
            onClick={() => onWordTap?.(matchedWord)}
            className="px-1 rounded-sm cursor-pointer bg-indigo-900/10 border-b-2 border-indigo-900 hover:bg-indigo-900/20 transition-colors"
          >
            {part}
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div
      className={`p-4 transition-all ${
        isCurrent
          ? "bg-white rounded-xl shadow-sm border border-gray-200 scale-[1.02]"
          : "opacity-60"
      }`}
    >
      <p
        className={`text-lg leading-relaxed mb-2 ${
          isCurrent ? "text-indigo-900 font-medium" : "text-gray-600"
        }`}
      >
        {renderEnglish()}
      </p>
      <p className={`text-base ${isCurrent ? "text-gray-700" : "text-gray-400"}`}>
        {segment.chinese}
      </p>
    </div>
  );
}
```

- [ ] **Step 2: Write `src/components/player/WordPopup.tsx`**

```tsx
"use client";

import { Bookmark, X } from "lucide-react";
import type { ActiveWord } from "@/lib/types";

interface WordPopupProps {
  word: ActiveWord | null;
  onClose: () => void;
}

export function WordPopup({ word, onClose }: WordPopupProps) {
  if (!word) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-md bg-white border border-gray-300 shadow-xl rounded-xl p-4 z-[60] animate-in">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="text-xl font-semibold text-indigo-900">{word.word}</h3>
          <p className="text-base text-gray-500">{word.chinese}</p>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-full hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <p className="text-base text-gray-600 mb-4">{word.definition}</p>
      <button className="w-full py-3 bg-indigo-900 text-white text-sm font-medium rounded-full flex items-center justify-center gap-2 hover:bg-indigo-800 transition-colors">
        <Bookmark className="w-5 h-5 fill-white" />
        Save to Wordbank
      </button>
    </div>
  );
}
```

- [ ] **Step 3: Write `src/components/player/TranscriptPanel.tsx`**

```tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { Info } from "lucide-react";
import { TranscriptLine } from "./TranscriptLine";
import { WordPopup } from "./WordPopup";
import { transcript } from "@/lib/data";
import type { ActiveWord } from "@/lib/types";

export function TranscriptPanel() {
  const [activeIdx, setActiveIdx] = useState(1);
  const [autoScroll, setAutoScroll] = useState(true);
  const [selectedWord, setSelectedWord] = useState<ActiveWord | null>(null);
  const currentRef = useRef<HTMLDivElement>(null);

  // Jump to activeIdx=1 (current sentence)
  useEffect(() => {
    if (autoScroll && currentRef.current) {
      currentRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [autoScroll]);

  // Auto-dismiss word popup after 8s
  useEffect(() => {
    if (!selectedWord) return;
    const timer = setTimeout(() => setSelectedWord(null), 8000);
    return () => clearTimeout(timer);
  }, [selectedWord]);

  return (
    <section className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-gray-200">
        <div className="flex items-center gap-1 text-gray-500 text-sm">
          <Info className="w-4 h-4" />
          <span>Tap any English word to see its definition.</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 font-semibold">AUTO-SCROLL</span>
          <button
            onClick={() => setAutoScroll(!autoScroll)}
            className={`w-8 h-4 rounded-full relative transition-colors ${
              autoScroll ? "bg-indigo-800" : "bg-gray-300"
            }`}
          >
            <div
              className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-transform ${
                autoScroll ? "right-0.5" : "left-0.5"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Transcript lines */}
      <div className="space-y-4" ref={currentRef}>
        {transcript.map((seg, i) => (
          <TranscriptLine
            key={seg.id}
            segment={seg}
            isCurrent={i === activeIdx}
            onWordTap={setSelectedWord}
          />
        ))}
      </div>

      {/* Word Popup */}
      <WordPopup word={selectedWord} onClose={() => setSelectedWord(null)} />
    </section>
  );
}
```

- [ ] **Step 4: Verify TypeScript compilation**

```bash
npx tsc --noEmit
```

Expected: exit code 0.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: add TranscriptLine, WordPopup, and TranscriptPanel components

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 13: Assemble Player page

**Files:**
- Create: `src/app/(main)/player/page.tsx`

**Interfaces:**
- Consumes: `ArtworkCard`, `PlaybackControls`, `TranscriptPanel`; `podcasts` data
- Produces: Complete Player page at `/player`

**Note:** The player page has a different TopAppBar variant (back button instead of menu). Since the current `(main)/layout.tsx` hardcodes `variant="home"`, we need to make it aware of the route. We'll create a small client wrapper for the layout.

- [ ] **Step 1: Update `src/app/(main)/layout.tsx`** to detect route and set TopAppBar variant

```tsx
"use client";

import { usePathname } from "next/navigation";
import { TopAppBar } from "@/components/layout/TopAppBar";
import { BottomNav } from "@/components/layout/BottomNav";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const variant =
    pathname === "/player" ? "player" : pathname === "/profile" ? "profile" : "home";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-lg mx-auto relative min-h-screen bg-gray-50">
        <TopAppBar variant={variant} />
        <main className="pt-20 pb-24">{children}</main>
        <BottomNav />
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Write `src/app/(main)/player/page.tsx`**

```tsx
import { ArtworkCard } from "@/components/player/ArtworkCard";
import { PlaybackControls } from "@/components/player/PlaybackControls";
import { TranscriptPanel } from "@/components/player/TranscriptPanel";
import { podcasts } from "@/lib/data";

export default function PlayerPage() {
  const episode = podcasts[1]; // "Mastering Cross-Cultural Negotiations"

  return (
    <div className="px-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left: Artwork & Controls */}
        <section className="md:col-span-4 md:sticky md:top-24 space-y-6">
          <ArtworkCard episode={episode} />
          <PlaybackControls />
        </section>

        {/* Right: Transcript */}
        <section className="md:col-span-8">
          <TranscriptPanel />
        </section>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Verify the app compiles and both routes work**

```bash
npx tsc --noEmit && npm run dev &
sleep 8 && curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 && echo "" && curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/player
```

Expected: `200` for both. Then `kill %1`.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: assemble Player page with artwork, controls, and transcript

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 14: Create Profile page components (ProfileHeader, DailyGoalRing, StatCard, MenuList)

**Files:**
- Create: `src/components/profile/ProfileHeader.tsx`
- Create: `src/components/profile/DailyGoalRing.tsx`
- Create: `src/components/profile/StatCard.tsx`
- Create: `src/components/profile/MenuList.tsx`

**Interfaces:**
- Consumes: `UserProfile` type; `userProfile` data
- Produces:
  - `<ProfileHeader>` — avatar, level badge, name, tags
  - `<DailyGoalRing>` — SVG progress ring with percentage
  - `<StatCard>` — icon, value, label
  - `<MenuList>` — sectioned link rows with icons, badges, chevrons

- [ ] **Step 1: Write `src/components/profile/ProfileHeader.tsx`**

```tsx
import type { UserProfile } from "@/lib/types";

interface ProfileHeaderProps {
  profile: UserProfile;
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <section className="flex flex-col md:flex-row items-center md:items-start gap-4">
      {/* Avatar */}
      <div className="relative">
        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-indigo-900 p-1">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-indigo-500 to-indigo-900 flex items-center justify-center">
            <span className="text-white text-3xl font-bold">
              {profile.name.charAt(0)}
            </span>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 bg-indigo-900 text-white text-xs font-bold px-2 py-1 rounded-full border-2 border-white">
          {profile.levelCode}
        </div>
      </div>

      {/* Info */}
      <div className="text-center md:text-left flex flex-col justify-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-indigo-900">
          {profile.name}
        </h2>
        <p className="text-base text-gray-500">
          Level {profile.levelCode} - {profile.level}
        </p>
        <div className="mt-3 flex flex-wrap justify-center md:justify-start gap-2">
          {profile.tags.map((tag) => (
            <span
              key={tag}
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                tag.includes("Daily Goal")
                  ? "border border-gray-300 text-gray-600"
                  : "bg-indigo-100 text-indigo-900"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Write `src/components/profile/DailyGoalRing.tsx`**

```tsx
interface DailyGoalRingProps {
  current: number;
  total: number;
}

export function DailyGoalRing({ current, total }: DailyGoalRingProps) {
  const percentage = Math.round((current / total) * 100);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const remaining = total - current;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center text-center">
      <h3 className="text-sm font-medium text-gray-500 mb-2">Daily Goal</h3>
      <div className="relative w-32 h-32 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            className="text-gray-100"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="text-blue-600"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-semibold text-indigo-900">
            {percentage}%
          </span>
          <span className="text-xs text-gray-500">
            {current}/{total}m
          </span>
        </div>
      </div>
      <p className="mt-2 text-xs font-semibold text-blue-600">
        {remaining} mins left today
      </p>
    </div>
  );
}
```

- [ ] **Step 3: Write `src/components/profile/StatCard.tsx`**

```tsx
import type { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  value: string;
  label: string;
}

export function StatCard({ icon, value, label }: StatCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center hover:shadow-md transition-shadow">
      <div className="text-indigo-900 mb-1">{icon}</div>
      <span className="text-xl font-semibold text-indigo-900">{value}</span>
      <span className="text-xs text-gray-500">{label}</span>
    </div>
  );
}
```

- [ ] **Step 4: Write `src/components/profile/MenuList.tsx`**

```tsx
import Link from "next/link";
import { ChevronRight, BookOpen, History, Download, Settings, LogOut } from "lucide-react";

interface MenuItem {
  href: string;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  danger?: boolean;
}

const learningItems: MenuItem[] = [
  { href: "#", label: "My Wordbank", Icon: BookOpen, badge: "128 NEW" },
  { href: "#", label: "History", Icon: History },
  { href: "#", label: "Offline Downloads", Icon: Download },
];

const accountItems: MenuItem[] = [
  { href: "#", label: "Settings", Icon: Settings },
  { href: "#", label: "Logout", Icon: LogOut, danger: true },
];

export function MenuList() {
  return (
    <section className="space-y-6">
      {/* My Learning */}
      <div>
        <h3 className="text-sm font-medium text-gray-500 px-1 mb-2 uppercase tracking-wider">
          My Learning
        </h3>
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          {learningItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 group"
            >
              <div className="flex items-center gap-3">
                <item.Icon className="w-5 h-5 text-gray-500 group-hover:text-indigo-900" />
                <span className="text-base text-gray-800">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.badge && (
                  <span className="bg-indigo-100 text-indigo-900 text-xs px-2 py-0.5 rounded-full font-bold">
                    {item.badge}
                  </span>
                )}
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Account */}
      <div>
        <h3 className="text-sm font-medium text-gray-500 px-1 mb-2 uppercase tracking-wider">
          Account
        </h3>
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          {accountItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 group ${
                item.danger ? "text-red-600" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <item.Icon
                  className={`w-5 h-5 ${
                    item.danger ? "text-red-600" : "text-gray-500"
                  } group-hover:text-indigo-900`}
                />
                <span>{item.label}</span>
              </div>
              {!item.danger && <ChevronRight className="w-5 h-5 text-gray-400" />}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Verify TypeScript compilation**

```bash
npx tsc --noEmit
```

Expected: exit code 0.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: add Profile page components (ProfileHeader, DailyGoalRing, StatCard, MenuList)

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 15: Assemble Profile page

**Files:**
- Create: `src/app/(main)/profile/page.tsx`

**Interfaces:**
- Consumes: All profile sub-components, `userProfile` data
- Produces: Complete Profile page at `/profile`

- [ ] **Step 1: Write `src/app/(main)/profile/page.tsx`**

```tsx
import { Flame, BookOpen, Headphones } from "lucide-react";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { DailyGoalRing } from "@/components/profile/DailyGoalRing";
import { StatCard } from "@/components/profile/StatCard";
import { MenuList } from "@/components/profile/MenuList";
import { userProfile } from "@/lib/data";

export default function ProfilePage() {
  return (
    <div className="px-4 space-y-8">
      <ProfileHeader profile={userProfile} />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-4">
          <DailyGoalRing
            current={userProfile.dailyProgressMinutes}
            total={userProfile.dailyGoalMinutes}
          />
        </div>
        <div className="md:col-span-8 grid grid-cols-3 gap-4">
          <StatCard
            icon={<Flame className="w-6 h-6" />}
            value={String(userProfile.streak)}
            label="Days Streak"
          />
          <StatCard
            icon={<BookOpen className="w-6 h-6" />}
            value={userProfile.wordsLearned.toLocaleString()}
            label="Words Learned"
          />
          <StatCard
            icon={<Headphones className="w-6 h-6" />}
            value={String(userProfile.listeningHours)}
            label="Listening Hours"
          />
        </div>
      </div>

      <MenuList />
    </div>
  );
}
```

- [ ] **Step 2: Verify all 3 routes compile and render**

```bash
npx tsc --noEmit && npm run dev &
sleep 8
curl -s -o /dev/null -w "Home: %{http_code}\n" http://localhost:3000
curl -s -o /dev/null -w "Player: %{http_code}\n" http://localhost:3000/player
curl -s -o /dev/null -w "Profile: %{http_code}\n" http://localhost:3000/profile
```

Expected: `200` for all three. Then `kill %1`.

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: assemble Profile page with stats, goal ring, and menu

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 16: Final verification and cleanup

**Files:**
- Delete: `src/app/page.tsx` (if it exists outside `(main)` — conflicts with `(main)/page.tsx`)

**Note:** `create-next-app` scaffolds a root `src/app/page.tsx`. Since `(main)/page.tsx` also maps to `/`, Next.js will error on duplicate routes. Delete the scaffolded root page.

- [ ] **Step 1: Remove the duplicate root page**

```bash
rm -f src/app/page.tsx
```

If the file doesn't exist (because create-next-app handled the `--app` flag differently), skip this step.

- [ ] **Step 2: Full TypeScript check**

```bash
npx tsc --noEmit
```

Expected: exit code 0, no errors.

- [ ] **Step 3: Production build**

```bash
npm run build
```

Expected: successful build with no errors.

- [ ] **Step 4: Final commit**

```bash
git add -A && git commit -m "chore: final cleanup, remove duplicate root page

Co-Authored-By: Claude <noreply@anthropic.com>"
```
