# usePopcorn

Movie search and watchlist app built with React and TypeScript.

Search OMDb as you type, cancel in-flight requests with AbortController, validate every response with Zod before it reaches state, and keep your watched list in localStorage.

![Hero](docs/hero.png)

## Links

- Live Demo: [https://ahmed-let-front.github.io/use-popcorn/](https://ahmed-let-front.github.io/use-popcorn/)
- Course Reference: Jonas Schmedtmann's React Course (app concept and original UI design adapted to Tailwind CSS)

## Features

- Live movie search: searches the OMDb API as the user types (from 3 characters), with request cancellation via AbortController and a selection reset on every new query.
- Movie details and ratings: detailed metadata, `document.title` synced with cleanup, star ratings, and a managed watched list.
- Persistent watched list: saved and restored from localStorage using lazy state initialization and effect synchronization.
- Runtime schema validation: every OMDb response is validated with Zod before it reaches application state.
- Watched list statistics: average IMDb rating, average user rating, and total/average runtime across watched movies.
- Responsive layout: mobile, tablet and desktop layouts built with Tailwind CSS.

## Limitations and What I'd Do Next

### Intentional UX

- **Search on `Enter`:** Pressing `Enter` explicitly submits the movie query instead of firing requests on every keystroke.
- **Collapsible `Box` panels:** Each panel toggles independently so users can keep search results and watched details visible or collapsed on demand.

### Known Limitations

- **No automated test suite:** Unit and integration tests (e.g., Vitest / React Testing Library) are not set up yet.
- **Client-side OMDb API key:** The key is exposed in the frontend bundle as a public demo key rather than proxied through a backend.
- **No query result caching:** Repeated searches re-query the API instead of serving cached responses across sessions.
- **Limited keyboard navigation:** Movie lists and result cards do not yet implement full arrow-key roving focus.

## Performance

![Lighthouse](docs/lighthouse.png)

Desktop Lighthouse on the deployed build, December 2026: 100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO.

## Tech Stack

React · TypeScript · Tailwind CSS v4 · Zod · Vite · vite-plugin-svgr

## Deployment

The project is deployed to GitHub Pages with the `gh-pages` package.

```
npm run deploy
```

The `predeploy` script runs `npm run build` first, then publishes `dist/` to the `gh-pages` branch. GitHub Pages must serve from `gh-pages`, and the `base` value in `vite.config.ts` must match the repository name.

## Credits and AI collaboration

- Concept and UI design: the application concept and original UI layout come from Jonas Schmedtmann's React course; the styling was rebuilt with Tailwind CSS instead of native CSS.
- AI assistance: no AI assistance was used to write or generate the application code.

## Architecture

The application is component-driven and orchestrated by `App.tsx`, separating layout, the search and details flows, watched-list management with localStorage persistence, and shared runtime utilities (`helpers.ts`, `config.ts`, `types.ts`).

| Component / File                        | Responsibility                                                                    |
| --------------------------------------- | --------------------------------------------------------------------------------- |
| `App.tsx`                               | Holds core search, selection, loading and error state; orchestrates flows.        |
| `SearchBar.tsx`                         | Captures and updates the search query input.                                      |
| `SearchResults.tsx`                     | Renders loading, error or search-result list states.                              |
| `MovieList.tsx`                         | Displays matching movies and triggers movie selection.                            |
| `MovieDetails.tsx`                      | Fetches movie details, validates with Zod, syncs `document.title`, handles close. |
| `StarRating.tsx`                        | Interactive star rating control.                                                  |
| `WatchedPanel.tsx`                      | Manages watched movies state, persisted to localStorage.                          |
| `WatchedSummary.tsx`                    | Computes and displays average ratings and runtime statistics.                     |
| `WatchedList.tsx`                       | Lists watched movies and handles removal.                                         |
| `helpers.ts` / `config.ts` / `types.ts` | HTTP helper, OMDb configuration, and TypeScript/Zod schemas.                      |

![Architecture Flowchart](docs/flowChartArc.png)

### High-level modules

- Application shell (`main.tsx`, `App.tsx`, `Main.tsx`, `Box.tsx`, `Header.tsx`, `Logo.tsx`): entry point, top-level state orchestration, reusable layout containers.
- Movie search (`SearchBar.tsx`, `SearchResults.tsx`, `MovieList.tsx`, `Loader.tsx`, `ErrorMessage.tsx`): queries, loading and error states, result rendering.
- Details and rating (`MovieDetails.tsx`, `StarRating.tsx`): fetches and validates metadata, manages ratings, updates the watched list.
- Watched movies (`WatchedPanel.tsx`, `WatchedSummary.tsx`, `WatchedList.tsx`, `ToggleButton.tsx`): saved movies synced with localStorage, aggregate statistics, panel controls.
- Shared runtime (`types.ts`, `config.ts`, `helpers.ts`): schemas, endpoint configuration, HTTP helpers.

---

## Technical Decisions

- Removed the standalone `MovieDetails` interface in favor of TypeScript return-type inference from the hook, avoiding duplicate type definitions.

- Stored the callback in `useRef` inside `useKey` to avoid re-binding keyboard listeners on every render.
- Cleared the `Ajax` timeout inside `finally` to prevent leaked timers.

## Logic flow

The flowchart below covers runtime execution, query guards, request abortion, Zod validation, selection and close behaviour, localStorage sync, and watched-list updates.

![Logic Flowchart](docs/flowChartLogic.png)

## Project structure

```
use-popcorn/
├── docs/                  # Documentation, diagrams and screenshots
├── public/                # Static assets served as-is
├── src/
│   ├── assets/            # Images and SVG assets
│   ├── css/
│   │   └── main.css       # Tailwind entry and custom styles
│   └── ts/
│       ├── components/    # UI, search, details, rating and watched-list components
│       ├── App.tsx        # Root component, core state and effects
│       ├── config.ts      # OMDb API configuration
│       ├── helpers.ts     # HTTP helper and utilities
│       ├── main.tsx       # Application entry point
│       └── types.ts       # TypeScript types and Zod schemas
├── vite.config.ts         # Vite and build configuration
└── package.json
```

## Getting started

Node.js LTS and npm.

```
git clone https://github.com/Ahmed-let-front/use-popcorn.git
cd use-popcorn
npm install
```

| Command           | Description                                        |
| ----------------- | -------------------------------------------------- |
| `npm start`       | Vite dev server with hot module replacement.       |
| `npm run build`   | Type-checks with `tsc -b`, then builds to `dist/`. |
| `npm run preview` | Serves the production build locally.               |
| `npm run lint`    | Runs the linter.                                   |
| `npm run deploy`  | Builds and publishes `dist/` to `gh-pages`.        |

## Build configuration

`vite.config.ts` configures svgr, the GitHub Pages base path, predictable asset naming and vendor chunk separation.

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

- `base` matches the GitHub Pages sub-path (`/use-popcorn/`) so asset URLs resolve in the deployment.
- `vite-plugin-svgr` imports SVG files as React components.
- Hashed asset names give long-term browser caching.
- `manualChunks` splits third-party dependencies into a vendor bundle.

## Author

- GitHub: [Ahmed-let-front](https://github.com/Ahmed-let-front)
- Frontend Mentor: [Ahmed Yasser](https://www.frontendmentor.io/profile/Ahmed-let-front)
- LinkedIn: [Ahmed Yasser](https://www.linkedin.com/in/ahmed-yasser-frontend/)
