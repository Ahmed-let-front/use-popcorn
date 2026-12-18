# usePopcorn

A responsive movie search and watchedList application built with React, TypeScript, Tailwind CSS, and Zod. Users can search movies via the OMDb API, view full movie details, rate films they have watched, track viewing stats, persist their watched list in **localStorage** across sessions, and rely on runtime schema validation to prevent malformed API data issues.

![Hero](docs/hero.png)

## Links

- **Live Demo:** [https://ahmed-let-front.github.io/use-popcorn/](https://ahmed-let-front.github.io/use-popcorn/)
- **Course Reference:** Jonas Schmedtmann's React Course (app concept and original UI design adapted to Tailwind CSS)

## Features

- **Live movie search:** Searches the OMDb API as the user types (starting from 3 characters) with request cancellation via `AbortController` and new-query selection reset.
- **Movie details & ratings:** Displays detailed metadata, syncs `document.title` with cleanup, and lets users rate movies and manage their watched list.
- **Persistent watched list:** Saves and restores watched movies in **localStorage** across browser sessions using lazy state initialization and `useEffect` synchronization.
- **Runtime schema validation:** Validates incoming OMDb API responses at runtime using **Zod** before updating application state.
- **WatchedList statistics:** Calculates average IMDb ratings, user ratings, and total/average runtime across watched movies.
- **Responsive layout:** Adapts cleanly across mobile, tablet, and desktop screens using Tailwind CSS.

## Deployment

The project is deployed to GitHub Pages using the `gh-pages` package.

```bash
npm run deploy
```

The `predeploy` script runs `npm run build` automatically before publishing, then pushes the contents of `dist/` to the `gh-pages` branch. Make sure GitHub Pages is configured to serve from the `gh-pages` branch, and that the `base` value in `vite.config.ts` matches the repository name.

## Performance

![Lighthouse](docs/lighthouse.png)

## Credits & AI Collaboration

- **Concept & UI Design:** The application concept and original UI layout come from **Jonas Schmedtmann's** React course, while the styling was refactored and implemented with **Tailwind CSS** instead of native CSS.
- **AI Assistance:** No AI assistance was used to write or generate the application code.

## Tech Stack

- **HTML5:** Semantic markup and accessible structure.
- **CSS3 & Tailwind CSS:** Utility-first styling integrated via `@tailwindcss/vite`.
- **TypeScript:** Static typing across components, state, and utilities.
- **React:** Component-based UI architecture and state/effect hooks.
- **Zod:** Runtime schema validation for external API responses.
- **vite-plugin-svgr:** Importing SVG assets as React components.
- **Vite:** Development server and production bundler.

## Architecture

The application follows a modular, component-driven architecture orchestrated by `App.tsx`, separating UI layout, search/details flows, watched-list management (with `localStorage` persistence), and shared runtime utilities (`helpers.ts`, `config.ts`, `types.ts`).

| Component / File                        | Responsibility                                                                               |
| --------------------------------------- | -------------------------------------------------------------------------------------------- |
| `App.tsx`                               | Holds core search, selection, loading, and error state; orchestrates flows.                  |
| `SearchBar.tsx`                         | Captures and updates the search query input.                                                 |
| `SearchResults.tsx`                     | Renders loading, error, or search result list states.                                        |
| `MovieList.tsx`                         | Displays matching movies and triggers movie selection.                                       |
| `MovieDetails.tsx`                      | Fetches movie details, validates with Zod, syncs `document.title`, handles close.            |
| `StarRating.tsx`                        | Interactive star rating control for user ratings.                                            |
| `WatchedPanel.tsx`                      | Manages watched movies state (persisted to `localStorage`), details, summary, and list view. |
| `WatchedSummary.tsx`                    | Computes and displays average ratings and runtime statistics.                                |
| `WatchedList.tsx`                       | Lists watched movies and handles removing entries.                                           |
| `helpers.ts` / `config.ts` / `types.ts` | Shared HTTP request helper, OMDb API config, and TypeScript/Zod schemas.                     |

![Architecture Flowchart](docs/flowChartArc.png)

### High-Level Modules

- **Application Shell (`main.tsx`, `App.tsx`, `Main.tsx`, `Box.tsx`, `Header.tsx`, `Logo.tsx`)**: Entry point, top-level state orchestration, and reusable layout containers.
- **Movie Search (`SearchBar.tsx`, `SearchResults.tsx`, `MovieList.tsx`, `Loader.tsx`, `ErrorMessage.tsx`)**: Handles user search queries, loading/error states, and displaying results from the OMDb API.
- **Details & Rating (`MovieDetails.tsx`, `StarRating.tsx`)**: Fetches and validates detailed movie metadata, manages user star ratings, and updates the watched list.
- **Watched Movies (`WatchedPanel.tsx`, `WatchedSummary.tsx`, `WatchedList.tsx`, `ToggleButton.tsx`)**: Displays saved movies synced with `localStorage`, aggregate viewing statistics, and collapsible panel controls.
- **Shared Runtime (`types.ts`, `config.ts`, `helpers.ts`)**: Centralizes TypeScript schemas, API endpoint configuration, and HTTP request helpers interacting with the **OMDb API**.

## Logic Flow

The flowchart below outlines runtime execution, query guards, request abortion, Zod validation, selection/close behavior, `localStorage` sync, and watchedList updates.

![Logic Flowchart](docs/flowChartLogic.png)

## Project Structure

```text
use-popcorn/
├── docs/                  # Documentation, diagrams, and screenshots
├── public/                # Static assets served as-is
├── src/
│   ├── assets/            # Images and SVG assets
│   ├── css/
│   │   └── main.css       # Tailwind CSS entry and custom styles
│   └── ts/
│       ├── components/    # UI, search, details, rating, and watchedList components
│       ├── App.tsx        # Root component, core state, and effects
│       ├── config.ts      # OMDb API configuration
│       ├── helpers.ts     # HTTP request helper and utilities
│       ├── main.tsx       # Application entry point
│       └── types.ts       # TypeScript types and Zod schemas
├── vite.config.ts         # Vite and build configuration
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

```bash
git clone https://github.com/Ahmed-let-front/use-popcorn.git
cd use-popcorn
npm install
```

### Available Scripts

| Command           | Description                                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------------------- |
| `npm start`       | Starts the Vite development server with hot module replacement.                                            |
| `npm run build`   | Type-checks the project with TypeScript (`tsc -b`), then creates an optimized production build in `dist/`. |
| `npm run preview` | Serves the production build locally for verification.                                                      |
| `npm run lint`    | Runs the linter across the codebase.                                                                       |
| `npm run deploy`  | Builds the project and publishes `dist/` to the `gh-pages` branch.                                         |

## Build Configuration

The project uses a production-oriented `vite.config.ts`, which configures `svgr`, the GitHub Pages base path, predictable asset naming, and vendor chunk separation.

```ts
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import svgr from 'vite-plugin-svgr';

export default defineConfig({
  plugins: [tailwindcss(), react(), svgr()],
  base: '/use-popcorn/',
  build: {
    rollupOptions: {
      output: {
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
      },
    },
  },
});
```

- **`base`:** Matches the GitHub Pages sub-path (`/use-popcorn/`) so that asset URLs resolve correctly in the live deployment.
- **`vite-plugin-svgr`:** Enables importing SVG files directly as React components.
- **Hashed asset names:** Filenames include content hashes for long-term browser caching.
- **Vendor chunk:** Third-party dependencies (`node_modules`) are split into a separate `vendor` bundle.

## Author

- **GitHub:** [Ahmed-let-front](https://github.com/Ahmed-let-front)
- **Frontend Mentor:** [Ahmed Yasser](https://www.frontendmentor.io/profile/Ahmed-let-front)
- **LinkedIn:** [Ahmed Yasser](https://www.linkedin.com/in/ahmed-yasser-frontend/)

---

Created by **Ahmed Yasser** ❤️ Search movies, view IMDb ratings and details, rate watched films, and manage a persistent watchedList in `localStorage` with React, TypeScript, Tailwind CSS, and Zod runtime validation.
