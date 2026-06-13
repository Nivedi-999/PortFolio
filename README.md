# Nivedi Misal Portfolio

A premium dark-theme developer portfolio for **Nivedi Misal**, built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

The site uses a cybersecurity-inspired visual language with glassmorphism cards, subtle neon accents, animated sections, a command palette, and a resume flow designed to feel polished for recruiters, clients, and cybersecurity teams.

## Highlights

- Dark-only premium UI with a black base and neon blue / purple accents
- Animated hero with typing effect and particle/grid-style background
- Smooth scroll navigation with active section highlighting
- Glassmorphism cards and motion-based section reveals
- Interactive project cards with modal popups
- GitHub stats section with contribution graph, top languages, streak, and repo count
- Resume preview page plus downloadable PDF endpoint
- Contact section with animated social links
- SEO-focused metadata and structured data
- Responsive layout for desktop, tablet, and mobile
- Accessible UI patterns and keyboard-friendly command palette

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion

## Project Structure

- `app/page.tsx` - Main portfolio landing page
- `app/resume/page.tsx` - Resume preview page
- `app/api/resume/route.ts` - Resume PDF download endpoint
- `components/portfolio-site.tsx` - Main interactive portfolio UI
- `components/resume-document.tsx` - Resume preview content
- `lib/site-data.ts` - Portfolio content, skills, projects, and navigation

## Getting Started

### 1. Install dependencies

```powershell
npm install
```

### 2. Run the development server

```powershell
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Available Scripts

```powershell
npm run dev
```

Starts the development server.

```powershell
npm run build
```

Builds the app for production.

```powershell
npm run start
```

Starts the production server after a build.

```powershell
npm run lint
```

Runs Next.js linting.

## Resume Links

- View resume: `/resume`
- Download resume PDF: `/api/resume`

## Notes

- The project is designed to stay dark-theme only.
- GitHub stats cards pull from public GitHub profile endpoints, so they depend on network access at runtime.
- In this workspace, production builds can be affected by OneDrive file-locking behavior. If `next build` fails with a filesystem error, try moving the repo to a non-synced local folder and running the build again.

## Contact

Built for **Nivedi Misal**

