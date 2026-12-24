# review.jao.life

My reviews of movies, TV, books, games and music at [review.jao.life](https://review.jao.life).

## What this is

The site is plain static files: `index.html` (the review list), `review.html` (one review), `best.html` (the Best of page), `feed.xml` (the RSS feed), `reviews.js` (the review data), `app.js` (the page logic), `sw.js`, `manifest.webmanifest` and `404.html`. Its styles come from the shared stylesheet at [css.jao.life](https://css.jao.life), with the Reviews page rules (`.page-review`) in `kernel.css`. There is no build step, no framework and no `package.json`.

The home page shows a header, a search box, filter chips for the categories that have reviews, sort chips (Newest, Oldest, Highest rated, Lowest rated), a 4 stars and up filter, a count, and a card for each review. Each card opens `review.html?slug=<slug>`, which shows the full review, with a Share button on the card itself. A review with a cover image shows it on its card and at the top of the review. When reviews have dates, the list groups them under month headings and a line counts the reviews by year. Until a review is added, the page shows a short "No reviews yet" note. The Best of page lists the highest rated work in each kind, and the RSS feed lists every review.

## Add a review

Open `reviews.js` and add one object inside `window.JAO_REVIEWS = [ ... ];`. Use the example in that file as a guide.

| Field | What it is |
| --- | --- |
| `slug` | Short name for the link, with lowercase letters, numbers and hyphens. It must be unique. |
| `kind` | One of `movie`, `tv`, `book`, `game`, `music` or `other`. |
| `title` | Name of the film, show, book, game, album or other work. |
| `year` | Year the work came out, such as `"2026"`. |
| `creator` | Director, showrunner, author, studio or artist. |
| `date` | Optional day you post the review, as `YYYY-MM-DD`. Leave it out to hide the date. |
| `rating` | A number from 0 to 5 (one decimal is fine), or `null` for no rating. |
| `summary` | One or two short lines for the card, the top of the review and the search. |
| `cover` | Optional cover art for the review. Must start with `https://media.jao.life/`. |
| `body` | A list of strings: paragraphs, section headings that start with `## `, and bullet lines that start with `- `. |
| `link` | Optional page about the work. Must start with `https://`. |
| `spoiler` | Optional `true` to hide the body behind a Show review button. |
| `scores` | Optional list of part scores, each `{ name: "Story", value: 4.5 }`, shown in a Score by part table. |

Reviews with a `date` are sorted newest first; reviews without a date come after them, sorted by title. The sort chips change the order, the filter chips and the search box find reviews by title, creator, summary, category, year and body text, and the 4 stars and up chip hides reviews with a lower rating or no rating. A new review shows on the next visit; there is no build step. Update `feed.xml` and the Best of page link in the same change when you add a review.

## Privacy and offline use

The page sets no cookies, has no analytics and runs no trackers. The saved values are the theme choice in this browser's local storage, under `jao-theme`, and the text size, under `jao-review-text`. Each review has a Listen to review button beside the title at the top. It reads the review aloud with the speech voice built into the browser, outlines the part being read where the browser reports word positions, and hides on a browser with no speech. The site makes no network request for it. Beside it is a Share this review button that shares the review link and title, with a copy fallback. At the end of each review are Copy review (the title, rating, summary and link) and Share image or Download image, which draws a 9:16 review card and shares it as a file where the phone allows it, or saves a PNG file where it does not. The header shows a reading time beside the date, the top of the page has a thin reading progress bar, and the end of the review has previous and next review links and up to three related reviews of the same kind. A review with `spoiler: true` hides its body behind a Show review button. Each review page also gets a Review block of structured data for search engines. The footer has an About this site note, the updated date, a Share this page button, Small, Medium and Large text size buttons, links to `jao.life`, All reviews, Best of, the RSS feed, Updates and the privacy policy, and the Auto, Light and Dark theme switch from the shared helper script at `css.jao.life/site.js`. The banner comes from `banner.jao.life` and the tip dialog from `tip.jao.life`; the tip script loads only when you tap the tip card. A service worker keeps the pages, the review list, the Best of page, the RSS feed, the page script, the shared stylesheet and the shared helper script for offline use in the cache `review-page-v15`. It also clears the banner's saved hide choice so the strip shows again on each visit. Change the cache name when a change must not stay in an old copy.

The tab icon, app icons and share card are in the `media` repo, served at `media.jao.life`, at `review/favicon.svg`, `review/icon-192.png`, `review/icon-512.png`, `review/apple-touch-icon.png` and `review/og.png`. The SVG tab icon follows the light or dark setting of the device; the app icons stay black on white.

## Screen sizes

The page is one centred column up to 720 px wide. Cards and text scale with the screen, the text size buttons change the reading text, and the page has no sideways scroll from 200 px to 2560 px. Text stays at 12 px or larger, and every button, chip and input is at least 44 px tall. In print, the banner, tip card, buttons and navigation are hidden, leaving the review text.

## Files

- `index.html` — the review list, search, filters and sort chips.
- `review.html` — the single review page, opened with `?slug=`.
- `best.html` — the Best of page: the highest rated work in each kind.
- `feed.xml` — the RSS feed of reviews. Update it when you add a review.
- `reviews.js` — the review data. Add reviews here.
- `app.js` — builds the list, filters, sort, grouped list, Best of page, single review view, text size, listen, copy, share image, progress bar, tip dock and offline registration.
- `sw.js` — keeps the pages, data and shared files for offline use. The cache is named `review-page-v15`; change that name when a change must not stay in an old copy.
- `manifest.webmanifest` — the name, colours and app icons used when the site is added to a phone home screen.
- `404.html` — the shared not-found page.
- `CNAME` — the subdomain name for GitHub Pages.
