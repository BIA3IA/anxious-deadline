# The Exam

A cinematic countdown for the date you would rather not think about.

Set a title and deadline, then let the page keep watch. The atmosphere becomes more intense as the date approaches, with shifting messages, subtle anomalies, ambient sound, and a few things that only appear when they feel like it.

## Features

- A live countdown with escalating visual states
- Editable title, date, and time
- English and Italian interface, with the selected language remembered for the current browser session
- Saved deadline settings in local storage
- Optional ambient sound
- Motion-aware effects that respect the system reduced-motion preference
- A handful of hidden interactions for curious visitors

## Screenshots

![The countdown with a visiting oracle cat](docs/screenshots/with_cat.png)

The countdown in its standard state, with ambient anomalies and an unexpected visitor.

## Run locally

```bash
npm install
npm run dev
```

Vite will print the local address in the terminal. To create a production build:

```bash
npm run build
```

## Settings and storage

Use **Settings** in the top-left corner to change the title or deadline. These values are stored in `localStorage`, so they remain available when you return to the page.

The language control is next to the sound button. English is the default language; the selected language is stored in `localStorage`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run format` | Format the project with Biome |
| `npm run format:check` | Check formatting without changing files |

## Stack

React, TypeScript, Vite, Framer Motion, and Biome.

## Architecture

See [docs/architecture.md](docs/architecture.md) for an overview of the hosting, HTTPS, and release flow.
