<h1 align="center">TastyFood Recipe Finder</h1>

<p align="center">
  Discover, filter, save, and cook recipes in a clean React single-page application.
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
      <img src="docs/screenshots/recipe-detail.png" alt="Recipe details page with ingredients and serving controls" width="100%">
    </td>
    <td width="50%">
      <img src="docs/screenshots/favorites.png" alt="Favorites page with the saved collection empty state" width="100%">
    </td>
  </tr>
  <tr>
    <td align="center"><em>Recipe details and servings calculator</em></td>
    <td align="center"><em>Favorites collection</em></td>
  </tr>
</table>

## Project overview

TastyFood is the final pair project for **SFT6311 Frontend Development** at International Information Technology University (IITU). The application is built with React 19 and React Router 7, and uses Vite for development and production builds.

Recipe data comes from [TheMealDB](https://www.themealdb.com/api.php). Eight bundled sample recipes keep the application usable when the API is unavailable.

## Features

- Search recipes and ingredients and browse recipes by category.
- Filter by cuisine, diet, cooking time, difficulty, and ingredient text.
- Sort recipe results and review an active-filter summary.
- Open recipe details with ingredients, a servings calculator, cooking instructions, and related recipes.
- Show YouTube links when the API provides one.
- Save and remove favorites in browser LocalStorage.
- Keep a Recently Viewed list in browser LocalStorage.
- Submit 1–5 star reviews with inline validation and saved review data.
- Handle loading, error, empty, and offline-fallback states.
- Use responsive layouts for desktop, tablet, and mobile screens.

## Technology

| Area | Technology |
| --- | --- |
| UI | React 19, React DOM |
| Routing | React Router 7 |
| Build and development | Vite 8 |
| Recipe data | TheMealDB REST API |
| Local fallback | Bundled sample recipes |
| State persistence | Browser LocalStorage |
| Tests | Vitest, jsdom, React Testing Library, `user-event`, `jest-dom` |
| Code quality | ESLint and React Hooks rules |
| Deployment | GitHub Actions and GitHub Pages |

## Architecture

The interface is split into reusable components for navigation, search, categories, filters, recipe cards, recipe details, reviews, favorites, and page layout.

- `App.jsx` coordinates search text, filters, loaded recipes, loading and error states.
- `main.jsx` mounts the application and wraps it with `BrowserRouter` and `FavoritesProvider`.
- Pages receive catalog data and callbacks as props.
- `RecipeCard` is reused anywhere recipes are presented.
- `FavoritesContext` exposes favorites and favorite IDs to distant components.
- `ReviewForm` uses Compound Components to compose its fields and validation UI.

### Application routes

| Route | Page |
| --- | --- |
| `/` | Home page, search, categories, catalog, and recently viewed recipes |
| `/recipes` | Full searchable, filterable, and sortable recipe catalog |
| `/recipes/:id` | Individual recipe details |
| `/favorites` | Saved recipes and empty-state view |
| `/about` | Project information |
| `*` | Not-found page |

## State and React patterns

### Local state

Components keep state close to where it is used:

- `App.jsx` manages search, filters, API data, loading, and error states.
- `Header.jsx` manages mobile navigation.
- `FilterPanel.jsx` manages mobile draft filters and sheet state.
- `RecipeDetailPage.jsx` manages servings and completed cooking steps.
- `ReviewForm.jsx` manages author, rating, comment, touched fields, validation, and success state.

### Context API

Favorites are shared by recipe cards, the header, favorites page, and recipe details. `FavoritesContext` provides the favorites list, a `Set` of favorite IDs, and a memoized toggle callback.

### Custom hook

`useLocalStorage` centralizes reading, parsing, fallback, and saving data in browser LocalStorage. It is used for favorites, recently viewed recipes, and reviews.

### Compound Components

`ReviewForm` exposes components such as `ReviewForm.Author`, `ReviewForm.Rating`, `ReviewForm.Comment`, `ReviewForm.Success`, and `ReviewForm.Submit`. The parent controls shared state and validation while the page chooses how to compose the fields.

## API and fallback behavior

The application uses public TheMealDB v1 endpoints:

| Purpose | Endpoint |
| --- | --- |
| List categories | `GET /categories.php` |
| Search by name | `GET /search.php?s={name}` |
| Browse a category | `GET /filter.php?c={category}` |
| Load recipe details | `GET /lookup.php?i={id}` |

API responses are normalized into the application's recipe format. On catalog failure, the application shows bundled sample recipes and an error notice. Recipe detail failures show a retry option.

## Performance considerations

- API requests for search and category changes are delayed by 220 ms so rapid typing does not generate a request for every keystroke.
- Cancelled effect responses are ignored when search or category values change.
- Favorites expose IDs through a `Set`, avoiding repeated array searches across recipe cards.
- Context values and callbacks are memoized to limit unnecessary context updates.
- Available cuisines are memoized with `useMemo`.
- Recipe card images use native lazy loading.

## Testing

Vitest is configured with jsdom and React Testing Library.

| Test file | Tests | Coverage |
| --- | ---: | --- |
| `src/services/mealApi.test.js` | 3 | Ingredient quantity scaling and API-to-recipe normalization |
| `src/components/RecipeCard.test.jsx` | 2 | Card rendering and favorites interaction |
| `src/components/ReviewForm.test.jsx` | 3 | Form rendering, validation, and successful submission |

**Current suite: 8 tests.**

Routing, filtering, and API integration could be covered with additional integration tests in the future.

## Accessibility

The documented Lighthouse 13.8.0 Accessibility audit scored **100/100 for the home page only**:

| Audit detail | Scope |
| --- | --- |
| Page tested | Home page (`/`) |
| Environment | Local production preview |
| Published site audited | No |
| Lighthouse result | Accessibility: **100/100** |

This result does not describe the accessibility of every route or all Lighthouse categories. The keyboard walkthrough and audit reproduction steps are in [`docs/accessibility-audit.md`](docs/accessibility-audit.md).

The application also uses semantic HTML, linked form labels, image descriptions, named icon buttons, `aria-invalid`, `aria-pressed`, live status regions, and visible keyboard focus.

## Responsive design

The layout uses CSS Grid and Flexbox with desktop, tablet, and mobile breakpoints. Mobile navigation collapses into a menu, filters move into a mobile sheet, and recipe-card columns are reduced for smaller screens.

The documented responsive checks covered widths of 360, 768, and 1280 px, with no horizontal overflow on the checked routes.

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

You can also use `npm start`. Vite normally serves the app at `http://localhost:5173`.

### Run checks and build

```bash
npm run lint
npm test
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Limitations

- TheMealDB response quality and available fields vary by recipe.
- Category views may provide fewer details than recipe lookup results.
- The app estimates cooking time and difficulty from available recipe data; it does not calculate them from an internal recipe database.
- Favorites, recently viewed recipes, and reviews are stored in the current browser only.
- The project has unit and component tests, but fewer integration tests than a large application would benefit from.

## Team

| Team member | Project responsibilities |
| --- | --- |
| Amandyk Nurtas | F1 reusable components, F2 `useState` interactions, F5 React Router, F8 custom hook, F11 responsive layout, F12 accessibility |
| Adilet Jubatyr | F3 `useEffect`, F4 Context API, F6 form validation, F7 REST API states, F9 performance optimizations, F10 Compound Components |

## Deployment

The project is published at [https://salamon-001.github.io/Recipe_Finder/](https://salamon-001.github.io/Recipe_Finder/).

The GitHub Actions workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs ESLint, tests, and a production build before publishing to GitHub Pages.
