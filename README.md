# React Practice Projects

A collection of small React projects built for practicing core concepts: hooks, component composition, controlled forms, API integration, and reusable UI patterns. Each project lives in its own folder with its own `package.json` and README.

Inspired by common React interview-project lists (accordions, sliders, finders, games) and built from scratch with React + Vite.

## Projects

| Project | Preview | Description | Key concepts | Live Demo |
|---|---|---|---|---|
| [`random-color-app`](./random-color-app) | <img src="./random-color-app/public/preview.png" width="140"/> | Generates random hex colors with a click, keeps recent history | `useState`, controlled state | [Demo](https://project6randomcolorapp.netlify.app/) |
| [`qr-code-generator`](./qr-code-generator) | <img src="./qr-code-generator/public/preview.png" width="140"/> | Turns any text/URL into a downloadable QR code | Third-party libraries, canvas, refs | [Demo](https://project5qrcodegenerator.netlify.app/) |
| [`github-profile-finder`](./github-profile-finder) | <img src="./github-profile-finder/public/preview.png" width="140"/> | Looks up a GitHub user's public profile | Fetch API, loading/error states | [Demo](https://project3githubprofilefinder.netlify.app/) |
| [`tic-tac-toe`](./tic-tac-toe) | <img src="./tic-tac-toe/public/preview.png" width="140"/> | Classic 2-player game with win/draw detection | Derived state, pure logic functions | [Demo](https://project7tictactoe.netlify.app/) |
| [`accordion`](./accordion) | <img src="./Accordion/public/preview.png" width="140"/> | FAQ-style expandable list, single or multi-open | Controlled child components, CSS transitions | [Demo](https://project1accordian.netlify.app/) |
| [`image-slider`](./image-slider) | <img src="./image-slider/public/preview.png" width="140"/> | Image carousel with arrows, dots, and autoplay | `useEffect`, `setInterval`, cleanup functions | [Demo](https://project4imageslider.netlify.app/) |
| [`weather-app`](./weather-app) | <img src="./weather-app/public/preview.png" width="140"/> | Current weather lookup by city name | Chained API calls (geocoding → forecast) | [Demo](https://project8weatherapp.netlify.app/) |
| [`food-recipe-app`](./food-recipe-app) | <img src="./food-recipe-app/public/preview.png" width="140"/> | Recipe search with a detail modal | Lifting state up, modal patterns | [Demo](https://project2foodrecipeapp.netlify.app/) |

> **Note:** Preview thumbnails and demo links above are placeholders. Add each project's screenshot to its own `public/` folder (matching the filenames referenced in the table), and swap `[Demo](#)` for the real deployed URL once you host it — [Vercel](https://vercel.com) or [Netlify](https://netlify.com) both deploy a Vite app in a couple of clicks, for free.

## Getting started with any project

Each folder is a standalone Vite app. To run one:

```bash
cd <project-folder>
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Shared patterns across projects

A few components and conventions were reused across multiple projects rather than reinvented each time:

- **`SearchBar`** — a controlled input + submit component, reused in `github-profile-finder`, `weather-app`, and `food-recipe-app`. It has no knowledge of what it's searching for, only reports the submitted value upward.
- **`Loader`** — a simple reusable spinner, reused wherever a fetch is in flight.
- **"Smart" vs "dumb" components** — most projects follow the pattern of one component (usually `App`) owning state and API calls, while the rest are presentational — they just receive props and render, making them easy to reuse or test independently.
- **Lifting state up** — used in `accordion` (open/closed state) and `food-recipe-app` (selected recipe), where multiple sibling components need access to the same piece of state, so it lives in their nearest common parent.

## Tech stack

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- Plain CSS (no framework), each project styles itself independently
- Free, no-signup-required public APIs where data is needed (Open-Meteo, TheMealDB, GitHub REST API)
