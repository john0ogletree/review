# john0ogletree.github.io/review

My reviews of movies, TV, books, games, and music at [john0ogletree.github.io/review](https://john0ogletree.github.io/review).

## In plain words

This is my review site. You can read my reviews, search for one, filter by kind or rating, change the text size, and have the page read a review aloud.
The site has no accounts, no cookies, and no tracking.

## Words used here

- **RSS feed:** a simple file that news readers can follow to get new reviews.
- **Link preview:** the title, summary, and picture shown when a link is shared.
- **HTML:** the text file that tells a browser what is on a web page.
- **Script:** a set of instructions for the browser.
- **Web manifest:** a small setup file. It gives the site a name, colours, and icons, and lets a visitor add the site to a phone home screen.
- **Service worker:** a small helper that saves copies of a page and its files in the browser for offline use.
- **Local storage (`localStorage`):** a small storage box inside the browser. It keeps data on this device only, not on a server.
- **Cookie:** a small file a website can ask your browser to store so it can remember you later. **Analytics:** tools that count visitors. **Tracking:** tools that follow what you do across sites.
- **Tab icon:** the small picture in a browser tab. **Home-screen icons:** the pictures on a phone's main screen. **Share card:** the picture shown when a link is shared.
- **Cover:** the picture for the work.
- **Search engine:** a service such as Google that finds web pages. **Structured data:** a small block of data written for search engines.
- **Slug:** the short name used in a web address.
- **Open Graph and Twitter tags:** hidden labels that set the title, summary, and picture shown when a link is shared.
- **Canonical link:** the main web address for a page.
- **PNG:** a common picture file type.
- **Pixel (px):** a tiny dot on a screen.
- **Framework:** a large ready-made code library. **`package.json`:** a file that lists code tools.

## What this site is

The site is made of plain files: `index.html` (the review list), `review.html` (one review), `r/<slug>/index.html` (the review's own page, for each review that has its own link preview), `best.html` (the Best of page), `feed.xml` (the RSS feed), `reviews.js` (the review data), `app.js` (the page logic), `sw.js`, `manifest.webmanifest`, `404.html`, `sitemap.xml`, and `robots.txt`.
Its styles come from [john0ogletree.github.io/css/kernel.css](https://john0ogletree.github.io/css/kernel.css) and [john0ogletree.github.io/css/review.css](https://john0ogletree.github.io/css/review.css). The Reviews page rules are in `review.css`.
There is no build step, no framework, and no `package.json`.

## How to browse

The home page has a header, a search box, filter buttons for the categories that have reviews, sort buttons (**Title A–Z**, **Highest rated**, **Lowest rated**), a **4 stars and up** filter, a count, and a card for each review.
Each card opens the review page: `r/<slug>/` for a review that has its own page, or `review.html?slug=<slug>` for any other review.
A card has its own **Share** button. A review with a cover image shows it on its card and at the top of the review.
Reviews have no date and show in one list, sorted by title or rating. Until a review is added, the page shows a short "No reviews yet" note.
The Best of page lists the highest rated work in each kind. The RSS feed lists every review. RSS is a simple file that news readers can follow.

## Add a review

Open `reviews.js` and add one review entry (a group of fields inside curly braces) inside `window.JAO_REVIEWS = [ ... ];`. Use the example in that file as a guide.

| Field | What it is |
| --- | --- |
| `slug` | Short name for the link, with lowercase letters, numbers, and hyphens. It must be unique. |
| `kind` | One of `movie`, `tv`, `book`, `game`, `music`, or `other`. |
| `title` | Name of the film, show, book, game, album, or other work. |
| `year` | Year the work came out, such as `"2026"`. |
| `creator` | Director, showrunner, author, studio, or artist. |
| `rating` | A number from 0 to 5 (one decimal is fine), or `null` for no rating. |
| `summary` | One or two short lines for the card, the top of the review, and the search. |
| `cover` | Optional cover art for the review. It must start with `https://john0ogletree.github.io/`. |
| `body` | A list of text lines: paragraphs, section headings that start with `## `, and bullet lines that start with `- `. |
| `link` | Optional page about the work. It must start with `https://`. |
| `spoiler` | Optional `true` to hide the body behind a **Show review** button. |
| `scores` | Optional list of part scores, each `{ name: "Story", value: 4.5 }`, shown in a Score by part table. |

Reviews have no date field and no date shown on the card or the page.
The sort buttons change the order: Title A–Z by default, then Highest rated and Lowest rated.
The filter buttons and the search box find reviews by title, creator, summary, category, year, and body text.
The **4 stars and up** filter hides reviews with a lower rating or no rating.
A new review shows on the next visit. There is no build step.

When you add a review, update `feed.xml`, `sitemap.xml`, and the Best of page link in the same change. Add a `pubDate` to the new feed item.

## Give a review its own link preview

A review gets its own link preview when it has its own page at `r/<slug>/index.html`.
Social apps and chat apps read the first part of the web page's text file (the HTML) and do not run the page's script. So the title, summary, and cover picture of the review must sit in that HTML.

To give a review a page:

1. Copy `review.html` to `r/<slug>/index.html`.
2. Set the page title, description, canonical link, and Open Graph and Twitter tags for the review.
3. Add the review's short name in the `data-review-slug` setting on the page body.
4. Keep the page script addresses as `/reviews.js` and `/app.js`.
5. Add the slug to `window.JAO_REVIEW_PAGES` in `reviews.js`.
6. Add the new page to the list of saved files in `sw.js`, change the saved copy name, and add it to `sitemap.xml`.

The list and Share buttons then point at `/r/<slug>/`. The old `review.html?slug=<slug>` link still works.

## Reading, listening, and sharing

The page sets no cookies, has no analytics, and runs no trackers.
The saved values are kept in local storage under `jao-theme` (the theme choice) and `jao-review-text` (the text size).

Each review has a **Listen to review** button beside the title at the top.
It reads the review aloud with the speech voice built into the browser. It highlights the part being read when the browser can report word positions. It hides on a browser with no speech. The site makes no network request for it.
Beside it is a **Share this review** button that shares the review link and title, with a copy fallback.
At the end of each review are **Copy review** (the title, rating, summary, and link) and **Share image** or **Download image**. That draws a tall review card (9:16 shape) and shares it as a file where the phone allows it, or saves a PNG file where it does not.

The header shows a reading time beside the kind label. The top of the page has a thin reading progress bar. The end of the review has previous and next review links, and up to three related reviews of the same kind.
A review with `spoiler: true` hides its body behind a **Show review** button.
Each review page also has a Review block of structured data for search engines. This is a small block that helps search engines understand the page.

Every page shows a work-in-progress notice: a box under the title (under the back link on a review page) and a line in the footer.
The footer has an About this site note, the updated date, a **Share this page** button, **Small / Medium / Large** text size buttons, links to `john0ogletree.github.io/Link-in-bio`, All reviews, Best of, the RSS feed, Updates, and the privacy policy, and the **Auto / Light / Dark** theme switch from `john0ogletree.github.io/js/site.js?v=1`.
The banner comes from `john0ogletree.github.io/banner`. The tip dialog comes from `john0ogletree.github.io/Tip` and loads only when you tap the tip card.

A service worker keeps the pages, the review list, the Best of page, the RSS feed, the page script, the shared style sheets, and the shared helper script for offline use in the saved copy `review-page-v27`.
It also clears the banner's saved hide choice, so the strip shows again on each visit. Change the saved copy name when a change must not stay in an old copy.

The tab icon and home-screen icons are in the `icon` repo at `john0ogletree.github.io/icon/review/`. The share card is in the `review-og` repo at `john0ogletree.github.io/review-og/og.png`.
The tab icon follows the light or dark setting of the device. The home-screen icons stay black on white.

## Screen sizes

The page fills the full screen width and has no column cap. Cards and text grow with the screen. The text size buttons change the reading text.
The page has no sideways scroll from 200 px to 2560 px. Text stays at 12 px or larger, and every button, filter, and input is at least 44 px tall.
In print, the banner, tip card, buttons, and navigation are hidden, leaving the review text.

## Files

- `index.html` — the review list, search, filters, and sort buttons.
- `review.html` — the single review page, opened with `?slug=` when the review has no page of its own.
- `r/<slug>/index.html` — the review's own page, with its own title, summary, cover, and Review data in the HTML for link previews. Slugs are listed in `window.JAO_REVIEW_PAGES` in `reviews.js`.
- `best.html` — the Best of page: the highest rated work in each kind.
- `feed.xml` — the RSS feed of reviews. Update it when you add a review.
- `reviews.js` — the review data. Add reviews here.
- `app.js` — builds the list, filters, sort, Best of page, single review view, text size, listen, copy, share image, progress bar, tip dock, and starting the offline helper.
- `sw.js` — keeps the pages, data, and shared files for offline use. The saved copy is named `review-page-v27`. Change that name when a change must not stay in an old copy.
- `sitemap.xml` — the list of pages for search engines.
- `robots.txt` — lets search engines read the site and points at the sitemap.
- `manifest.webmanifest` — the web manifest. It gives the site its name, colours, and icons for the home screen.
- `404.html` — the shared not-found page.
