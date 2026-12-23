# The Exam

A countdown for the date you would rather not think about.

![One day and five hours left: the title breathes over the countdown while the page glitches, scratches the screen and turns the digits into something else](docs/screenshots/anomalies.webp)

You give it a title and a deadline. It keeps watch, comments on your choices every few seconds and, every so often, something on the page goes wrong for a moment. The closer the date, the worse its mood.

It starts calm, or what passes for calm here:

![Forty days left, with faint books, eyes and sigils drifting behind the countdown](docs/screenshots/distant.webp)

and it ends like this:

![The countdown at zero: "It has arrived." above the glowing title](docs/screenshots/zero.webp)

There are a few other things hidden in there. I am not listing them.

![The countdown with a visiting oracle cat](docs/screenshots/with_cat.png)

(Sometimes there is a cat.)

## Settings

**Settings**, top left, changes the title, date and time. Without saved settings the deadline is a week away at 9:00, so it can start bothering you right away.

The page speaks English or Italian, with the switch next to the sound button. Sound is optional. Your deadline and language are saved in `localStorage`. If your system asks for reduced motion, the anomalies stay quiet.

## Run it

```bash
npm install
npm run dev
```

Vite prints the address. `npm run build` type-checks and builds, `npm run preview` serves the result, `npm run format` and `npm run format:check` run Biome.

Built with React, TypeScript, Vite and Framer Motion. Hosting, HTTPS and releases are described in [docs/architecture.md](docs/architecture.md).
