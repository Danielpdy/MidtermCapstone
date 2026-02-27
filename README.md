# CSE Course Catalog

A React + JavaScript web application for the Computer Science Department course catalog.

## Features

- Browse 12 CS courses (CSE-150 through CSE-495)
- Search and filter by course level
- Interactive course cards with details
- Learning roadmap timeline
- Stats section with animated counters
- Particle canvas background animation
- Dark mode toggle
- Fully responsive design

## Tech Stack

- **React 18** with JavaScript (JSX)
- **Vite** — build tool and dev server
- **Tailwind CSS** — utility-first styling
- **Framer Motion** — animations
- **shadcn/ui** — accessible UI components (Radix UI)
- **React Router** — client-side routing
- **TanStack React Query** — data management
- **Lucide React** — icons

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ui/            # shadcn/ui components
│   ├── CourseCard.jsx
│   ├── CourseGrid.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── Navbar.jsx
│   ├── ParticleCanvas.jsx
│   ├── StatsSection.jsx
│   └── Timeline.jsx
├── data/
│   └── courses.js     # Course data
├── hooks/
├── lib/
├── pages/
│   ├── Index.jsx
│   └── NotFound.jsx
└── main.jsx
```
