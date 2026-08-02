# Accordion

A flexible FAQ-style accordion built with React + Vite. Supports both single-open and multi-open modes.

![Preview](public/preview.png)

## Features

- Expand/collapse items with a smooth height transition
- Single-open mode (opening one closes the others) or multi-open mode, toggled with one prop
- Data-driven, pass any array of question/answer pairs
- Visual +/− indicator that reflects open state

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

`Accordion` tracks which item(s) are open as an array of indexes:

```js
const toggleIndex = (index) => {
  setOpenIndexes((prev) => {
    const isOpen = prev.includes(index);
    if (allowMultiple) {
      return isOpen ? prev.filter((i) => i !== index) : [...prev, index];
    }
    return isOpen ? [] : [index];
  });
};
```

- In single-open mode, opening a new item always replaces whatever was open before.
- In multi-open mode, each index is added or removed independently.

`AccordionItem` doesn't manage any state itself — it just receives `isOpen` and an `onToggle` callback, making it fully reusable regardless of how the parent decides to track open state.

The expand animation uses a `max-height` transition rather than `display: none`, since CSS can't animate `display` or `height: auto` directly:

```css
.accordion-panel {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.25s ease;
}
```

## Usage

```jsx
<Accordion items={faqData} allowMultiple={false} />
```

Where `faqData` is an array shaped like:

```js
[
  { question: "What is React?", answer: "A JavaScript library for building UIs." },
  ...
]
```

## Built with

- [React](https://react.dev/)
- [Vite](https://vite.dev/)

## Possible extensions

- Keyboard navigation between headers (arrow keys)
- `aria-expanded` / `aria-controls` for accessibility
- Nested accordions
