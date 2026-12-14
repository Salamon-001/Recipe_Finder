# TastyFood Recipe Finder

A React single-page application for finding recipes, narrowing results with filters, and keeping a personal favorites list. Recipe information comes from [TheMealDB](https://www.themealdb.com/api.php); a small local sample keeps the catalog usable when the API is unavailable.

## Features

- Search recipes and filter by category, cuisine, diet, cooking time, difficulty, and ingredients.
- Open recipe details with ingredients, serving adjustment, cooking progress, and an optional YouTube link when the API provides one.
- Save and remove favorites; favorites and recently viewed recipes persist in browser LocalStorage.
- Submit recipe reviews with inline validation and a selectable star rating.
- Show loading, error, and empty states for recipe data.

## Screenshots

- [Home page](docs/screenshots/home.png)
- [Favorites page](docs/screenshots/favorites.png)
- [Recipe details page](docs/screenshots/recipe-detail.png)

## Requirements

- Node.js 22.12 or newer
- npm

## Install and run

```bash
npm install
npm start
```

Vite serves the app locally, usually at `http://localhost:5173`. For development with hot reload, use `npm run dev`.

## Tests and production build

Run the automated tests once:

```bash
npm test
```

The suite contains 8 tests: 3 unit tests for recipe API utilities, 3 component tests, and 2 user interaction tests.

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home and recipe discovery |
| `/recipes` | Recipe catalog |
| `/recipes/:id` | Recipe details |
| `/favorites` | Saved recipes |
| `/about` | About the project |
| `*` | Not found page |

## API and libraries

- **Recipe API:** [TheMealDB v1](https://www.themealdb.com/api.php), using category, search, filter, and lookup endpoints.
- **Application:** React 19, React Router 7, and Vite 8.
- **Testing:** Vitest, jsdom, React Testing Library, user-event, and jest-dom matchers.

## Team responsibilities

| Student | Assigned requirements |
| --- | --- |
| Amandyk Nurtas | F1 reusable components, F2 `useState` interactions, F5 React Router, F8 custom hook, F11 responsive layout, F12 accessibility |
| Adilet Jubatyr | F3 `useEffect`, F4 Context API, F6 form validation, F7 REST API states, F9 performance optimizations, F10 Compound Components pattern |

## Deployment

A public deployment link has not been added yet. The project can be run locally using the commands above.
