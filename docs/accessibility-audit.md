# Accessibility audit

**Date:** 2026-12-14  
**Application:** TastyFood Recipe Finder  
**Automated tool:** Lighthouse 13.8.0, Accessibility category  
**Audited route:** Home page (`/`) on the local production preview

## Lighthouse result

The home page received an Accessibility score of **100/100**, exceeding the assignment target of 90. The first run scored 96/100 and reported insufficient contrast for the primary green (`#338c46`) on buttons and small text. The green was darkened to `#2f7a3b`, and the keyboard focus rings were changed to use the same solid color. The final production-preview audit reported no accessibility audits with a failing score.

## Keyboard-only walkthrough

Using Tab, Shift+Tab, Enter, and Space on the local application:

- Reached the header links and opened About, Favorites, and Recipes.
- Focused a recipe card, toggled its favorite with Space, opened the recipe with Enter, then removed the test favorite.
- Reached the review textarea, typed and cleared a temporary draft, and confirmed that the Post Review button enables for entered text and disables again when the field is empty. No review was submitted.
- Confirmed that visible focus indicators are provided for navigation links, buttons, category controls, search fields, filters, and review fields.

## Reproduction

```bash
npm run build
npm run preview
npx lighthouse http://localhost:4173/ --only-categories=accessibility
```
