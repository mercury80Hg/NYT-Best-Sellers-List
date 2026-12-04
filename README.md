# An Exercise in Pulling and Integrating an API

A carousel that displays the **New York Times Hardcover Fiction Best Sellers**
list — book covers, titles, authors, and summaries — originally wired up to the
live NYT Books API.

> **⚠️ Archived snapshot (December 2026).** The New York Times is retiring its
> Books API — developer accounts and API keys are being deleted starting
> **January 4, 2027** — so this app no longer fetches live data. It now displays a
> **preserved snapshot** of the NYT Hardcover Fiction list captured on
> **2026-12-13**, kept as a viewable time capsule. A newspaper-style disclaimer
> greets you on load to explain what happened and point to the new
> **Open Library** edition (in progress). The full capture of all 19 current NYT
> lists lives in [`src/data/nytSnapshot.json`](src/data/nytSnapshot.json).

## The Story

I built this project for myself to get more hands-on experience **integrating and
wiring up an API** — real practice beyond following a tutorial. I picked an API I
thought was interesting, with data I actually wanted to use, and went with it.
Adding a carousel and learning SCSS were the extras that made it both fun and
difficult, and tuning the layout for mobile was its own challenge. I learned a lot,
had fun, and — as always — had to remind myself not to stray too far from the goal.

The original goal was a simple one: *"If I had the time, I'd one day read every
book on the NYT Bestsellers List."* It was always an elusive goal, because the list
changes every week — just as software and technology never stand still. That turned
out to be truer than I expected. **The NYT Books API itself is now being shut off.**

So the project enters its next chapter:

1. **Preserve it.** Rather than let the app break when the API disappears, I captured
   the live API response as a static snapshot and committed it to the repo. The app
   now reads from that file, so it keeps working as a genuine, dated time capsule of
   what the list looked like at the end of 2026.
2. **Explain it.** A front-page, newspaper-styled **disclaimer widget** appears on
   load — "EXTRA! EXTRA!" — announcing that the Times retired its Books API, with a
   typewriter animation and a quick note on what you're looking at.
3. **Move forward.** From the disclaimer (and a persistent link on the main page),
   the next edition will be built on the **[Open Library](https://openlibrary.org/)
   API** for a live, changing list again. That edition is a separate project, in
   progress.

## Features

- Carousel of NYT Hardcover Fiction bestsellers (cover, title, author, summary)
- Static, versioned snapshot of the data — no API key or network call required
- Newspaper front-page disclaimer modal (typewriter animation, newsreel spin-in)
- Keyboard navigation (← / →) and SVG nav controls with hover/press states
- Responsive layout for desktop and mobile

## Getting Started

Clone it, then:

```bash
npm install
npm start
```

No API key is needed anymore — the app reads the bundled snapshot.

## Tech Stack

- React
- JavaScript
- Sass (SCSS)
- HTML / CSS

## Deployment

Version-controlled with Git/GitHub and deployed with **GitHub Pages** via
`npm run deploy` (`gh-pages -d build`). Note: pushing to the branch does **not**
auto-deploy — deployment is the manual `npm run deploy` step.

## What's Next

- **Open Library edition** — a new project giving the list a live data source again,
  likely with switchable popular/trending views. (In progress; links are gated as
  "coming soon" until it ships.)
