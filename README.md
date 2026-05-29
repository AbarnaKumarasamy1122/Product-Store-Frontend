# Product Store Frontend (Vite + React)

A modern Product Store frontend built with React 19 and Vite 7. It includes routing via React Router and styling via Tailwind CSS 4 and PostCSS.

## Tech Stack
- React 19, React DOM
- Vite 7 (bundler/dev server)
- React Router 7
- Tailwind CSS 4 + PostCSS + Autoprefixer
- Axios (HTTP client)
- Lucide React (icons)

## Getting Started
Requirements:
- Node.js >= 18 (recommend LTS)
- npm (or pnpm/yarn)

Install dependencies:
```bash
npm install
```

Start the dev server:
```bash
npm run dev
```
The app will start on a local Vite server (shown in the terminal).

## Available Scripts
- `npm run dev` — start Vite dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the built app locally
- `npm run lint` — run ESLint over the project


## Linting
Run ESLint:
```bash
npm run lint
```
Adjust rules in `eslint.config.js` as needed.

## Build & Preview
Create production build:
```bash
npm run build
```
Preview the build locally:
```bash
npm run preview
```

## Environment Variables
If you need environment variables (e.g., for API endpoints), add them to `.env`, `.env.local`, or environment-specific files (like `.env.development`, `.env.production`).

Vite exposes variables prefixed with `VITE_` to the client, e.g. `VITE_API_BASE_URL`.

## Notes
- Tailwind CSS is configured via `postcss.config.js`. Ensure the CSS entry files (`index.css`/`App.css`) include the Tailwind directives if you plan to use them.
- Fonts are provided via `@fontsource` packages; import them where needed.

## License
This project does not include a license by default. Add one if you intend to open-source.