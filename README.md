<h1 align="center">TastyFood Recipe Finder</h1>

<p align="center">
  Discover approachable recipes, refine them with practical filters, and save favorites in a clean, responsive recipe finder.
</p>

<p align="center">
  <a href="https://salamon-001.github.io/Recipe_Finder/">Live site</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Salamon-001/Recipe_Finder">GitHub repository</a>
  &nbsp;·&nbsp;
  <a href="https://www.themealdb.com/api.php">TheMealDB API</a>
</p>

<p align="center">
  <img src="docs/screenshots/home.png" alt="TastyFood home page with recipe search, popular categories, and recipe catalog" width="100%">
</p>
<p align="center"><em>Home — search recipes and explore the catalog.</em></p>

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/recipe-detail.png" alt="Recipe details page with ingredients, serving controls, and cooking instructions" width="100%">
    </td>
    <td width="50%">
      <img src="docs/screenshots/favorites.png" alt="Favorites page with the saved recipe collection empty state" width="100%">
    </td>
  </tr>
  <tr>
    <td align="center"><em>Recipe details and serving calculator</em></td>
    <td align="center"><em>Favorites collection</em></td>
  </tr>
</table>

## About

TastyFood is a React single-page application for finding recipes using [TheMealDB](https://www.themealdb.com/api.php). A bundled local recipe sample keeps discovery available when the API cannot be reached.

## Features

- Search recipes by name and browse by category.
- Refine the catalog by cuisine, diet, cooking time, difficulty, and ingredients.
- View recipe ingredients and instructions, adjust servings, and track cooking steps.
- Open recipe videos when a YouTube link is available from the API.
- Save favorites and keep a recently viewed list in browser LocalStorage.
- Submit star-rated reviews with inline validation and accessible error and success messages.
- See loading, error, and empty states while recipe data is being fetched.

## Technology

| Area | Technologies |
| --- | --- |
| UI | React 19, React DOM |
| Routing | React Router 7 |
| Build and development | Vite 8 |
| Recipe data | TheMealDB REST API, local sample recipes |
| Tests | Vitest, jsdom, React Testing Library, `user-event`, `jest-dom` |
| Code quality | ESLint with React Hooks rules |
| Hosting | GitHub Pages via GitHub Actions |

## Recipe API

The application uses TheMealDB's public v1 endpoints:

| Purpose | Endpoint |
| --- | --- |
| List categories | `GET /categories.php` |
| Search by recipe name | `GET /search.php?s={name}` |
| Browse a category | `GET /filter.php?c={category}` |
| Load full recipe details | `GET /lookup.php?i={id}` |

API responses are normalized for the app's recipe cards and detail pages. If the catalog request fails, the app shows its bundled sample recipes with an error notice; detail-page failures show a retry option.

## Application routes

| Route | Page |
| --- | --- |
| `/` | Home, featured categories, and recipe discovery |
| `/recipes` | Searchable and filterable recipe catalog |
| `/recipes/:id` | Recipe details, ingredients, cooking steps, and reviews |
| `/favorites` | Saved recipes |
| `/about` | About TastyFood |
| `*` | Not-found page |

## Getting started

### Requirements

- Node.js 22 or newer
- npm

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Vite prints the local URL when the development server starts (normally `http://localhost:5173`). You can also use `npm start`.

### Run checks and build

```bash
npm run lint
npm test
npm run build
```

The current Vitest suite contains 8 tests. To serve the production build locally:

```bash
npm run preview
```

## Accessibility

The documented Lighthouse 13.8 accessibility audit scored the home page **100/100** on a local production preview. The keyboard-only walkthrough and audit notes are in [`docs/accessibility-audit.md`](docs/accessibility-audit.md).

## Team

| Team member | Assigned requirements |
| --- | --- |
| Amandyk Nurtas | F1 reusable components, F2 `useState` interactions, F5 React Router, F8 custom hook, F11 responsive layout, F12 accessibility |
| Adilet Jubatyr | F3 `useEffect`, F4 Context API, F6 form validation, F7 REST API states, F9 performance optimizations, F10 Compound Components |

## Deployment

The application is published on [GitHub Pages](https://salamon-001.github.io/Recipe_Finder/). The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs ESLint, tests, and a production build before deployment.
