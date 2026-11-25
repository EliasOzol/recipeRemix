# RecipeRemix

A browser app for home cooks that imports a recipe from a URL or pasted text and rescales every amount, either to a number of servings or to how much you have of one ingredient.

The UI is in Danish.

## Quick Start

```bash
git clone https://github.com/EliasOzol/recipeRemix.git
cd recipeRemix/min-mad-app
npm install
npm run dev
```

Open the URL Vite prints (by default `http://localhost:5173`).

## Prerequisites

- Node.js `^20.19.0` or `>=22.12.0` (required by Vite 7)
- Internet access for URL import. Pages are fetched through the public CORS proxies `api.allorigins.win` and `corsproxy.io`, so import fails if both are down or the site blocks them.

## Usage

The app has three tabs:

- **Import:** paste a recipe URL and click **Clean & Convert**. The app reads the page's `schema.org/Recipe` JSON-LD. If the site blocks the import, click **Indsæt rå tekst** and paste the recipe text instead. Headings such as "Ingredienser" and "Fremgangsmåde" split it into ingredients and steps.
- **Canvas:** scale by **Personer** (servings) or **Ingrediens** (pick an ingredient, enter the amount you have), then click **Beregn**. Amounts, units, names, steps and notes can be edited inline.
- **Bibliotek:** recipes saved with **Fork & Gem**, with a link to the original.

Example of pasted text:

```text
Klassisk pasta
Ingredienser
400 g spaghetti
200 g bacon

Fremgangsmåde
Kog pastaen i saltet vand
```

Scaling by ingredient to 300 g bacon turns 400 g spaghetti into 600 g and 4 servings into 6.

### Known limitations

- The library is kept in memory (`window.__rmxLib`), not in `localStorage`. Saved recipes are lost when the page reloads.
- Lines that start with a Unicode fraction (`½ tsk salt`) are not parsed into amount and unit.
- Pasted text always gets 4 servings.

## Development & Testing

Run these from `min-mad-app/`:

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build to `dist/` |
| `npm run preview` | Serve the built `dist/` |
| `npm run lint` | Run ESLint (currently reports 4 errors) |

There are no tests.

## Project Structure

```text
README.md
package-lock.json     empty lockfile, not used
min-mad-app/          the React 19 + Vite app
  src/App.jsx         parser, scaling, UI and CSS
  src/main.jsx        entry point
  README.md           unchanged Vite template README
```
