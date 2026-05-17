# FitTrack — Fitness & Wellness Platform

A premium fitness platform built as a Frontend Developer technical assessment. Features a stunning landing page, 5-step onboarding flow, and a post-login dashboard with mock data.

## Live Demo

Deploy to Vercel or Netlify:

```bash
npm run build
# Deploy the `dist` folder
```

## Tech Stack

- **React 19** + **Vite** + **TypeScript**
- **Tailwind CSS v4** — utility-first styling with CSS variables
- **Framer Motion** — page transitions, scroll animations, micro-interactions
- **React Hook Form** + **Zod** — form validation with real-time errors
- **Zustand** — auth & theme state (persisted to localStorage)
- **React Router v7** — client-side routing
- **Recharts** — weekly activity bar chart
- **Lucide React** — icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

```bash
npm run build    # Production build
npm run preview  # Preview production build
```

## Features

### Landing Page
- Hero with animated gradient background and dashboard preview
- Social proof, features grid, how-it-works steps
- Testimonials (grid on desktop, carousel on mobile)
- Pricing tiers (Free, Pro, Elite)
- CTA section and footer with newsletter
- Sticky navbar with scroll effect and mobile slide-in drawer

### 5-Step Auth / Onboarding
1. **Create Account** — name, email, password with strength indicator, Google button
2. **Personal Details** — DOB, gender pills, height/weight sliders with unit toggle
3. **Fitness Goals** — select 1–3 visual goal cards
4. **Activity Level** — radio-style illustrated cards (skippable)
5. **Profile Setup** — avatar upload, username, bio, notification toggles (skippable)
- Animated progress bar, slide transitions, confetti on completion

### Dashboard
- Welcome header with user name
- Stats cards: Calories, Workouts, Streak, Goal Progress
- Today's workout with checkboxes
- Weekly activity bar chart
- Collapsible sidebar (bottom tab bar on mobile)
- Skeleton loading states

### Bonus
- **Dark mode** toggle with smooth theme transitions
- Scroll-triggered section animations (Framer Motion `useInView`)
- **i18n** — English (`en.ts`) and Telugu (`te.ts`) via `react-i18next`

## Internationalization (i18n)

Translation files live in `src/i18n/`:

- `en.ts` — English (default)
- `te.ts` — Telugu (తెలుగు)

Use the **language toggle** (globe icon) in the navbar, footer, auth flow, or dashboard to switch languages. The choice is saved in `localStorage` under `fittrack-lang`.

```tsx
import { useTranslation } from 'react-i18next'

const { t } = useTranslation()
return <h1>{t('hero.title')}</h1>
```

## Component Architecture

```
src/
├── components/
│   ├── ui/           # Reusable primitives (Button, Input, Card, Switch…)
│   ├── layout/       # Navbar, Footer
│   ├── landing/      # Hero, LandingSections
│   ├── auth/         # AuthFlow (5-step wizard)
│   └── dashboard/    # DashboardLayout
├── pages/            # Route-level pages
├── stores/           # Zustand (auth, theme)
└── lib/              # utils, Zod schemas
```

**Patterns used:**
- UI components accept `variant` / `size` via `class-variance-authority`
- Form steps each use dedicated `react-hook-form` instance + Zod resolver
- Feature-based folder grouping (`auth/`, `landing/`, `dashboard/`)
- CSS custom properties for theming (light/dark)

## Design Decisions

- **Plus Jakarta Sans** for a modern, friendly typographic feel
- **Indigo/violet** primary palette with **emerald** accents for fitness/health
- Glass-morphism navbar on scroll for depth
- Mobile-first responsive breakpoints (375px → 768px → 1440px+)

## Screenshots

Add screenshots of:
1. Landing page (desktop + mobile)
2. Auth flow (steps 1–5)
3. Dashboard

## License

MIT
