# RecipeRemix

A browser app for home cooks: search recipes from several sites, open one, rescale and edit it, and keep your version as a favourite.

The UI is in Danish.

## Quick Start

```bash
git clone https://github.com/EliasOzol/recipeRemix.git
cd recipeRemix/min-mad-app
npm install
npm run dev
```

Open the URL Vite prints (by default `http://localhost:5173`).

A prebuilt copy is committed in `docs/`. Serve that folder with any static HTTP server to run the app without Node; this is also what Idea Cooker's Prototype tab opens. Opening `docs/index.html` straight from disk (`file://`) does not work, because browsers block module scripts there.

## Prerequisites

- Node.js `^20.19.0` or `>=22.12.0` (required by Vite 7)
- Internet access. Search uses the free [TheMealDB](https://www.themealdb.com/api.php) API, which collects recipes from BBC Good Food, Simply Recipes, AllRecipes and other sites. Search terms must be in English.
- Link import fetches pages through the public CORS proxies `api.allorigins.win` and `corsproxy.io`, so it fails if both are down or the site blocks them.

## Usage

The app has three tabs:

- **Søg:** type a dish or ingredient (for example `chicken curry`) and press **Søg**. The results list shows each recipe's picture, its original site, category and cuisine. Click a row to open it; click the heart to save it to favourites. Under **Har du selv et link eller en opskriftstekst?** you can still import from a recipe URL (`schema.org/Recipe` JSON-LD) or pasted text.
- **Remix:** scale by **Personer** (servings) or **Ingrediens** (pick one and enter how much you have), then click **Beregn**. Edit amounts, units, names and steps inline, and add your own notes. Ingredients without a number (for example "salt og peber") are not scaled.
- **Favoritter:** recipes saved with the heart, kept in `localStorage`. While a recipe is a favourite, every change you make to it is saved automatically.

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

- TheMealDB has no serving counts, so searched recipes start at 4 servings. Pasted text also gets 4.
- Units are mapped to Danish abbreviations (`tbsp` becomes `spsk`) but not converted (cups stay cups).
- Favourites are stored only in the current browser.

## Development & Testing

Run these from `min-mad-app/`:

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build to `../docs/` (replaces its contents) |
| `npm run preview` | Serve the built `../docs/` |
| `npm run lint` | Run ESLint |

There are no tests. Run `npm run build` after changing the source, so `docs/` stays in step with it.

## Project Structure

```text
README.md
package-lock.json     empty lockfile, not used
docs/                 built app (output of npm run build), served as the prototype
min-mad-app/          the React 19 + Vite app
  src/App.jsx         search, parser, scaling, UI and CSS
  src/main.jsx        entry point
  README.md           unchanged Vite template README
```
