# GitHub Profile Finder

A React app that looks up any GitHub username and displays their public profile info, built with React + Vite and the public GitHub REST API.

![Preview](public/preview.png)

## Features

- Search any GitHub username
- Displays avatar, name, bio, and stats (repos, followers, following)
- Link straight through to the full GitHub profile
- Loading state while the request is in flight
- Friendly error message for usernames that don't exist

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

`App.jsx` is the only "smart" component — it owns state and talks to the API:

```js
const fetchUser = async () => {
  const res = await fetch(`https://api.github.com/users/${query}`);
  if (!res.ok) throw new Error(res.status === 404 ? "User not found" : "Something went wrong");
  const data = await res.json();
  setUser(data);
};
```

`SearchBar`, `Loader`, and `ProfileCard` are all "dumb" presentational components — they receive data through props and don't know where it came from. That makes each one reusable on its own:

- `SearchBar` — could power a search box for any kind of lookup, not just GitHub
- `Loader` — drop it in anywhere something is loading
- `ProfileCard` — renders any object shaped like a user profile, regardless of source

## Built with

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [GitHub REST API](https://docs.github.com/en/rest/users/users)
