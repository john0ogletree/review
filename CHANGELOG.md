# Changelog

Notable changes to review.jao.life. Dates and times are Eastern Time (Augusta, Georgia), newest first.

## 2027-01-01

### 00:50 ET

- Remove Chime from the tip card text on the review list, the single review page, the Best of page, and both review articles. Bump the cache to `review-page-v28`.

## 2026-12-31

### 15:17 ET

- Make the Reviews page and review articles fill the screen width by dropping the 720 px and 700 px width caps in `review.css`, update the README, and bump the cache to `review-page-v27`.

## 2026-12-30

### 16:31 ET

- Move the share card and review covers into single-file repos, allow cover art from repos under john0ogletree.github.io, update links, and bump the page cache to `review-page-v26`.

### 15:00 ET

- Update the remaining jao.life code comments to use the GitHub Pages addresses.

### 14:38 ET

- Update the remaining jao.life titles, labels, description text, share titles, and feed title to use the GitHub Pages addresses, and bump the saved copy to `review-page-v25`.

### 13:51 ET

- Move Reviews to `https://john0ogletree.github.io/review/`, fix the service worker and review detail links for the new folder, remove the custom domain and CNAME file, and bump the saved copy to `review-page-v24`.

### 12:47 ET

- Load icons from `icon.jao.life`, allow `icon.jao.life` in the content security policy image list, and bump the saved copy to `review-page-v23`.
### 12:18 ET

- Replace utility classes on the review pages with semantic component names, including the tip dock markup, and bump the saved copy to `review-page-v22`.

### 10:01 ET

- Load the page style sheet `review.css` from `css.jao.life` after `kernel.css`, keep it in the service worker, and bump the saved copy to `review-page-v21`.

### 09:03 ET

- Restore the regular review pages, class names, script hooks and cache name used with the regular style sheet.

## 2026-12-29

### 18:18 ET

- Replace the review page classes with utility classes and data hooks. Update the pages and scripts to the new utility classes, the shared footer and buttons, and the new `site.js?v=2`. Bump the cache to `review-page-v21`.

## 2026-12-27

### 09:12 ET

- Add a work in progress notice box under the title on the review list and Best of pages and under the back link on a review page, plus a line in the footer of every page. The notice uses the `.site-wip` rule in `kernel.css`. Bump the cache to `review-page-v20` and update the README.

## 2026-12-24

### 18:20 ET

- Load the shared helper script from `js.jao.life` as `https://js.jao.life/site.js?v=1` on every page, allow `https://js.jao.life` in the content security policy, bump the cache to `review-page-v19` and update the README.

### 00:48 ET

- Remove the optional `date` field: take out the date on cards and review pages, the month headings, the reviews-by-year line, the `datePublished` field in the Review data and date sorting. The list now sorts by Title A–Z by default, then Highest rated and Lowest rated.
- Bump the cache to `review-page-v18`.

### 00:42 ET

- Fix the share, copy and image links on the review pages, so each link has one slash, as in `https://review.jao.life/r/frasier-1993-2004/`.
- Bump the cache to `review-page-v17`.

### 00:29 ET

- Add a static page for each review at `r/frasier-1993-2004/` and `r/avengers-doomsday-2026/`, with the review title, summary, cover picture and Review data in the HTML, so a shared review link shows the review card. List and share links now use these pages, and `review.html?slug=` still works. Add the pages to the offline cache and bump it to `review-page-v16`.
- Add `sitemap.xml` and `robots.txt`. Give each review feed item a link to its page and a `pubDate`.
- Show part scores with one decimal place, so `1.0` reads "1.0 / 5".
- Update the Updated date to December 24, 2026.

## 2026-12-23

### 22:25 ET

- Add scores to the Frasier and Avengers: Doomsday reviews, so the Score by part table shows on both review pages. Frasier: Writing 5 / 5, Cast 5 / 5, Comedy 4.8 / 5, Heart 4.6 / 5. Avengers: Doomsday: Story 0.8 / 5, Characters 1.5 / 5, Action 1.2 / 5, Visuals 1.0 / 5.
- Bump the cache to `review-page-v15`.

### 21:45 ET

- Fix the kind headings on the Best of page, so Movies and TV show above their top review.
- Bump the cache to `review-page-v14`.

### 21:40 ET

- Add Small, Medium and Large text size buttons to the footer on every page, saved in this browser only under `jao-review-text`.
- Add a reading time beside the date, a thin reading progress bar at the top, previous and next review links, up to three related reviews of the same kind, and a spoiler fold when a review sets `spoiler: true`.
- Add sort chips (Newest, Oldest, Highest rated, Lowest rated), a 4 stars and up filter, a `/` key chip in the search box, a Clear search button, a reviews-by-year line and month headings in the list.
- Add Copy review and Share image buttons at the end of each review. Share image draws a 9:16 review card and shares it as a file where the phone allows it, or saves a PNG file where it does not.
- Add a Share button on each review card, and outline the part of the review that Listen to review is reading aloud where the browser reports word positions.
- Add the Best of page at `best.html` and the RSS feed at `feed.xml`, with links from the pages and the feed link in the page heads.
- Add an optional `scores` field for a Score by part table, and a Review block of structured data on each review page.
- Add print styles for the review pages.
- Bump the cache to `review-page-v13`.

### 21:25 ET

- Add a Listen to review button beside the title, in the same row as the Share this review button. It reads the title, summary, details and body aloud with the browser's built-in speech voice, changes to Stop listening while it speaks, and stops when the page is left. It stays hidden on a browser with no speech.
- Bump the cache to `review-page-v12`.

### 21:20 ET

- Put the review title and the Share this review button in one row at the top of each review. The button sits beside the title and wraps below it when the row is full.
- Bump the cache to `review-page-v11`.

### 21:15 ET

- Move the Share this review button to the top of each review article, above the title.
- Bump the cache to `review-page-v10`.

### 20:40 ET

- Add a Share this review button at the end of each review article. It shares the review link and title, with a copy fallback.
- Bump the cache to `review-page-v9`.

### 20:00 ET

- Add cover art for the Frasier review at `https://media.jao.life/review/covers/frasier.jpg`.
- Bump the cache to `review-page-v8`.

### 19:55 ET

- Add a TV review of Frasier (1993–2004), rated 4.8 / 5, with the summary "The Golden Standard of the Sophisticated Farce".
- Update the Updated date to December 23, 2026 and bump the cache to `review-page-v7`.

## 2026-12-22

### 01:12 ET

- Point the Updates links in the footers of `index.html`, `review.html` and `404.html` at `updates.jao.life`.
- Bump the review cache to `review-page-v6`.

### 00:22 ET

- Remove the `date` field from the Avengers: Doomsday review, so the card and the review page no longer show a date.
- Make the `date` field optional in the docs and bump the review cache to `review-page-v5`.

## 2026-12-21

### 23:58 ET

- Remove the "How I review" box from the home page.
- Bump the review cache to `review-page-v4`.

### 23:45 ET

- Add cover image support: a review can set `cover` to a URL on `media.jao.life`. The card and the top of the review show it in a 16:9 frame.
- Add cover art for Avengers: Doomsday at `media/review/covers/avengers-doomsday.jpg` in the media repo, and use it on the review.
- Bump the review cache to `review-page-v3`.

### 23:25 ET

- Add the first review: the movie `Avengers: Doomsday`, rated 1.3 / 5, with the summary "How to Dismantle a Legacy in Real Time", section headings, bullet lists and a spoiler note at the top.
- Let ratings have one decimal place. Show the summary under the review title, and show section headings and bullet lists in the review body.
- Bump the review cache to `review-page-v2`.

### 15:20 ET

- Add the review site at review.jao.life: a home page with search and category filter chips (Movies, TV, Books, Games, Music and Other), and a single review page at `review.html?slug=`.
- Add `reviews.js` to hold the reviews, and `app.js` to build the review list, cards, ratings, dates, single review view and not-found message. The list starts empty and shows a "No reviews yet" note until the first review is added.
- Add the shared footer, banner, tip card, theme switch, 404 page, web manifest and offline service worker (`review-page-v1`).
- Add the Reviews page styles to `css.jao.life/kernel.css` in the `css` repo.
- Add the review favicon, app icons and share card to the `media` repo at `media.jao.life/review/`.
- Add a Reviews card to jao.life, list the site in the root README and sitemap, and cover it in the privacy policy.
