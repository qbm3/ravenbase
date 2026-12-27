# Ravenbase

The marketing website for the Ravenbase trading platform. Built with Next.js and TypeScript.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things are

| To change | Open |
| --- | --- |
| Words, plans, headlines, quotes, footer | `lib/content.ts` |
| Symbols in the live ticker | `components/Ticker.tsx` |
| Sample prices, movers and the index chart | `lib/markets.ts` |
| Company logos in the live market list | `lib/logos.ts` |
| Exchanges and their opening hours | `lib/exchanges.ts` |
| Colors, spacing, buttons and dotted lines | `app/globals.css` |
| Words on every other page | `lib/pages.ts` (one entry per page; a new entry is a new page) |
| Menu and footer links | `navItems` and `footerGroups` in `lib/content.ts` |
| Main button and its hover effect | `components/Button.tsx`, styles in `app/globals.css` |
| Scrambled link text | `components/Scramble.tsx` |
| Pixel transition between pages | `components/PageTransition.tsx` |
| One section of the homepage | `components/`, one file per section |
| Photos | `public/images/` |
| Block drawings (stocks, metals, ETFs and so on) | `lib/iso.ts` |

Company details, client names, client figures and the text of the inner pages are made up. The details sit together at the top of `lib/content.ts` (client names are next to their quotes). Replace them before launch, together with the portraits (`public/images/client-*.webp`), then remove `sampleNote`. The ticker at the top shows live prices from TradingView. Prices in the sections below, headlines and quotes are samples.

## Client quotes

The client section (quotes, portraits, rating and client count) is off the site until its content is approved. To bring it back, put the approved content in `quotes` and `clientFigures` in `lib/content.ts`, replace the portraits, and add `<Clients />` after `<News />` in `app/page.tsx`.

## Log in and Sign up

Set the address of the trading app in a file named `.env.local`:

```bash
NEXT_PUBLIC_APP_URL=https://app.example.com
```

The buttons then lead to `/login` and `/signup` there. Without it, they lead to the "Three steps" section.

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/pages.yml`). Every push to `ravenbase-test2` publishes that version under `/test2/`, next to the live site. In the repository, **Settings > Pages > Source** must be set to **GitHub Actions**.
