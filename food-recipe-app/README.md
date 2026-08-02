# Food Recipe Finder

A React app that searches for recipes by dish name and shows full ingredients and instructions in a modal, built with React + Vite and the free [TheMealDB](https://www.themealdb.com/api.php) API (no API key/signup required — uses a shared test key).

### Homepage

![Homepage preview](public/homepage.png)

### Recipe detail modal

![Recipe detail preview](public/recipe_detail.png)

## Features

- Search recipes by dish name
- Responsive grid of recipe cards with thumbnails
- Click a card to open a modal with full ingredients and instructions
- Loading state while requests are in flight
- Friendly error message when no recipes match

## Getting started

Clone the repo and install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`) in your browser.

## How it works

Searching hits TheMealDB's search endpoint:

```js
const res = await fetch(
  `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`
);
```

**Ingredients aren't returned as an array.** TheMealDB stores them as 20 separate flat fields (`strIngredient1`...`strIngredient20`, `strMeasure1`...`strMeasure20`), so `RecipeModal` loops through and collects only the non-empty ones:

```js
for (let i = 1; i <= 20; i++) {
  const ingredient = recipe[`strIngredient${i}`];
  const measure = recipe[`strMeasure${i}`];
  if (ingredient && ingredient.trim() !== "") {
    ingredients.push(`${measure} ${ingredient}`.trim());
  }
}
```

**Selected recipe state lives in `App`**, not in `RecipeCard` or `RecipeModal` individually, since both need access to it — `RecipeCard` sets it on click, `RecipeModal` reads it to know what to display. This is a "lift state up" pattern: shared state moves to the nearest common parent.

**Modal close-on-overlay-click** uses `e.stopPropagation()` so clicking inside the modal card doesn't bubble up and trigger the overlay's close handler:

```jsx
<div className="modal-overlay" onClick={onClose}>
  <div className="modal" onClick={(e) => e.stopPropagation()}>
```

## Possible extensions

- Filter by category (Dessert, Seafood, Vegetarian, etc.)
- "Random recipe" button using the API's `random.php` endpoint
- Favorites list saved to local state
