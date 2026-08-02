# Image Slider

A responsive image carousel built with React + Vite, with manual arrow/dot navigation and optional auto-play.

![Preview](public/preview.png)

## Features

- Previous/next arrow navigation with wraparound (last slide loops to first, and back)
- Clickable dot indicators showing the current slide
- Optional auto-play with configurable interval
- Manual navigation resets the auto-play timer, so clicks feel responsive
- Responsive `16:9` slide window that scales down on smaller screens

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

## Usage

```jsx
<ImageSlider images={images} autoPlay={false} />
```

- `images` — array of image URLs (required)
- `autoPlay` — whether slides advance automatically (default: `true`)
- `interval` — milliseconds between auto-advances (default: `3000`)

To disable auto-play, pass `autoPlay={false}` explicitly — writing `autoPlay` alone in JSX defaults it to `true`.

## How it works

Slide index wraps around at both ends instead of stopping:

```js
const goToNext = () => {
  setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
};
```

Auto-play is handled with `useEffect` + `setInterval`, with a cleanup function that clears the timer before the effect re-runs or the component unmounts:

```js
useEffect(() => {
  if (!autoPlay) return;
  const timer = setInterval(() => {
    goToNext();
  }, interval);
  return () => clearInterval(timer);
}, [current, autoPlay, interval]);
```

`current` is intentionally in the dependency array — this means the timer resets every time the slide changes, whether from auto-play or a manual click, so clicking an arrow doesn't get overridden by a stale countdown. Without the cleanup function, intervals would stack up and the slider would speed up uncontrollably over time.

## Built with

- [React](https://react.dev/)
- [Vite](https://vite.dev/)

## Possible extensions

- Swipe gesture support for mobile/touch
- Fade transition between slides instead of a hard cut
- Keyboard arrow-key navigation
