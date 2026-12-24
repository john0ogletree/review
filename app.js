// Page logic for review.jao.life: the review list, the single review view,
// the tip dock, and the offline worker.
(function () {
  'use strict';

  var KINDS = [
    ['movie', 'Movies', 'Movie'],
    ['tv', 'TV', 'TV'],
    ['book', 'Books', 'Book'],
    ['game', 'Games', 'Game'],
    ['music', 'Music', 'Music'],
    ['other', 'Other', 'Other']
  ];
  var KIND = {};
  KINDS.forEach(function (kind) {
    KIND[kind[0]] = { label: kind[1], one: kind[2] };
  });

  function coverUrl(value) {
    var url = String(value || '').trim();
    return url.indexOf('https://media.jao.life/') === 0 ? url : '';
  }

  var raw = Array.isArray(window.JAO_REVIEWS) ? window.JAO_REVIEWS : [];
  var reviews = raw.map(function (item) {
    var r = item || {};
    var kind = KIND[r.kind] ? r.kind : 'other';
    var rating = typeof r.rating === 'number' && isFinite(r.rating)
      ? Math.round(Math.max(0, Math.min(5, r.rating)) * 10) / 10
      : null;
    var body = [];
    if (Array.isArray(r.body)) {
      body = r.body.filter(function (part) { return typeof part === 'string' && part.trim(); });
    } else if (typeof r.body === 'string') {
      body = r.body.split(/\n\s*\n/).filter(function (part) { return part.trim(); });
    }
    return {
      slug: String(r.slug || '').trim(),
      kind: kind,
      title: String(r.title || '').trim(),
      year: String(r.year || '').trim(),
      creator: String(r.creator || '').trim(),
      date: String(r.date || '').trim(),
      rating: rating,
      summary: String(r.summary || '').trim(),
      cover: coverUrl(r.cover),
      body: body.map(function (part) { return part.trim(); }),
      link: String(r.link || '').trim()
    };
  }).filter(function (r) {
    return r.slug && r.title;
  });

  reviews.sort(function (a, b) {
    if (a.date === b.date) return a.title.localeCompare(b.title);
    return a.date < b.date ? 1 : -1;
  });

  function formatDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return iso;
    var d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    return d.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC'
    });
  }

  function stars(n) {
    var whole = Math.max(0, Math.min(5, Math.round(n)));
    return '★★★★★'.slice(0, whole) + '☆☆☆☆☆'.slice(0, 5 - whole);
  }

  function parseBody(parts) {
    var blocks = [];
    parts.forEach(function (part) {
      if (part.indexOf('## ') === 0) {
        blocks.push({ type: 'heading', text: part.slice(3).trim() });
      } else if (part.indexOf('- ') === 0) {
        var item = part.slice(2).trim();
        var last = blocks[blocks.length - 1];
        if (last && last.type === 'list') last.items.push(item);
        else blocks.push({ type: 'list', items: [item] });
      } else {
        blocks.push({ type: 'paragraph', text: part });
      }
    });
    return blocks;
  }

  function fillRating(el, rating) {
    el.textContent = '';
    el.setAttribute('aria-label', 'Rated ' + rating + ' out of 5');
    var mark = document.createElement('span');
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = stars(rating);
    el.appendChild(mark);
    var num = document.createElement('span');
    num.className = 'review-rating-num';
    num.setAttribute('aria-hidden', 'true');
    num.textContent = ' ' + rating + ' / 5';
    el.appendChild(num);
  }

  function metaText(review) {
    return [review.year, review.creator].filter(Boolean).join(' · ');
  }

  function makeCard(review) {
    var card = document.createElement('a');
    card.className = 'review-card';
    card.href = 'review.html?slug=' + encodeURIComponent(review.slug);

    if (review.cover) {
      var cover = document.createElement('img');
      cover.className = 'review-card-cover';
      cover.src = review.cover;
      cover.alt = 'Cover art for ' + review.title;
      cover.width = 1200;
      cover.height = 675;
      cover.loading = 'lazy';
      cover.decoding = 'async';
      cover.addEventListener('error', function () {
        if (cover.parentNode) cover.parentNode.removeChild(cover);
      });
      card.appendChild(cover);
    }

    var top = document.createElement('div');
    top.className = 'review-card-top';
    var badge = document.createElement('span');
    badge.className = 'review-badge';
    badge.textContent = KIND[review.kind].one;
    top.appendChild(badge);
    if (review.date) {
      var date = document.createElement('span');
      date.className = 'review-date';
      date.textContent = formatDate(review.date);
      top.appendChild(date);
    }
    card.appendChild(top);

    var title = document.createElement('h2');
    title.textContent = review.title;
    card.appendChild(title);

    var meta = metaText(review);
    if (meta) {
      var metaLine = document.createElement('p');
      metaLine.className = 'review-meta';
      metaLine.textContent = meta;
      card.appendChild(metaLine);
    }

    if (review.summary) {
      var summary = document.createElement('p');
      summary.className = 'review-summary';
      summary.textContent = review.summary;
      card.appendChild(summary);
    }

    var foot = document.createElement('div');
    foot.className = 'review-card-foot';
    if (review.rating !== null) {
      var rating = document.createElement('span');
      rating.className = 'review-rating';
      fillRating(rating, review.rating);
      foot.appendChild(rating);
    }
    var more = document.createElement('span');
    more.className = 'review-more';
    more.textContent = 'Read review →';
    foot.appendChild(more);
    card.appendChild(foot);

    return card;
  }

  function searchText(review) {
    return [
      review.title,
      review.creator,
      review.summary,
      review.year,
      KIND[review.kind].label,
      review.body.map(function (part) {
        return part.replace(/^##\s+/, '').replace(/^-\s+/, '');
      }).join(' ')
    ].join(' ').toLowerCase();
  }

  function initIndex() {
    var tools = document.getElementById('reviewTools');
    var search = document.getElementById('reviewSearch');
    var filters = document.getElementById('reviewFilters');
    var list = document.getElementById('reviewList');
    var count = document.getElementById('reviewCount');
    var empty = document.getElementById('reviewEmpty');
    var emptyTitle = document.getElementById('reviewEmptyTitle');
    var emptyText = document.getElementById('reviewEmptyText');
    if (!tools || !search || !filters || !list || !count || !empty) return;

    if (!reviews.length) {
      tools.hidden = true;
      count.hidden = true;
      list.hidden = true;
      empty.hidden = false;
      emptyTitle.textContent = 'No reviews yet';
      emptyText.textContent = 'The first review is coming soon.';
      return;
    }

    tools.hidden = false;
    empty.hidden = true;
    search.setAttribute('aria-keyshortcuts', '/');

    var state = { kind: 'all', query: '' };
    var used = KINDS.filter(function (kind) {
      return reviews.some(function (review) { return review.kind === kind[0]; });
    });

    function addChip(value, label) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'filter-chip';
      chip.setAttribute('data-kind', value);
      chip.setAttribute('aria-pressed', value === 'all' ? 'true' : 'false');
      chip.textContent = label;
      chip.addEventListener('click', function () {
        state.kind = value;
        apply();
      });
      filters.appendChild(chip);
    }

    addChip('all', 'All');
    used.forEach(function (kind) { addChip(kind[0], kind[1]); });

    function apply() {
      var query = state.query;
      var shown = reviews.filter(function (review) {
        if (state.kind !== 'all' && review.kind !== state.kind) return false;
        if (!query) return true;
        return searchText(review).indexOf(query) !== -1;
      });

      while (list.firstChild) list.removeChild(list.firstChild);
      shown.forEach(function (review) { list.appendChild(makeCard(review)); });

      var total = reviews.length;
      if (shown.length === total) {
        count.textContent = total === 1 ? '1 review' : total + ' reviews';
      } else {
        count.textContent = 'Showing ' + shown.length + ' of ' + total + ' reviews';
      }
      count.hidden = false;

      if (!shown.length) {
        list.hidden = true;
        empty.hidden = false;
        emptyTitle.textContent = 'No matching reviews';
        emptyText.textContent = 'Try a different word or choose All.';
      } else {
        list.hidden = false;
        empty.hidden = true;
      }

      var chips = filters.querySelectorAll('.filter-chip');
      Array.prototype.forEach.call(chips, function (chip) {
        chip.setAttribute('aria-pressed', chip.getAttribute('data-kind') === state.kind ? 'true' : 'false');
      });
    }

    search.addEventListener('input', function () {
      state.query = search.value.trim().toLowerCase();
      apply();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
      var target = event.target;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) return;
      event.preventDefault();
      search.focus();
    });

    apply();
  }

  function setMeta(attr, key, value) {
    var el = document.querySelector('meta[' + attr + '="' + key + '"]');
    if (el) el.setAttribute('content', value);
  }

  // The words the Listen to review button reads aloud: the same text the
  // page shows, with the headings and bullet marks taken out.
  function listenText(review) {
    var parts = [review.title];
    if (review.summary) parts.push(review.summary);
    var meta = metaText(review);
    if (meta) parts.push(meta.replace(/\s*·\s*/g, ', '));
    review.body.forEach(function (part) {
      parts.push(part.replace(/^##\s+/, '').replace(/^-\s+/, ''));
    });
    return parts.join(' ').replace(/\s+/g, ' ').trim();
  }

  // Read the review aloud with the voice built into the browser. No network
  // request is made by this site. On a browser with no speech, the button
  // stays hidden.
  function initListen(review) {
    var btn = document.getElementById('reviewListen');
    if (!btn) return;
    var synth = window.speechSynthesis;
    if (!synth || typeof window.SpeechSynthesisUtterance !== 'function') {
      btn.hidden = true;
      return;
    }
    var label = btn.querySelector('.action-label');
    var speaking = false;

    function reset() {
      speaking = false;
      btn.removeAttribute('data-shared');
      if (label) label.textContent = 'Listen to review';
    }

    function stop() {
      synth.cancel();
      reset();
    }

    btn.addEventListener('click', function () {
      if (speaking) {
        stop();
        return;
      }
      synth.cancel();
      var utterance = new SpeechSynthesisUtterance(listenText(review));
      utterance.lang = document.documentElement.lang || 'en';
      utterance.onend = reset;
      utterance.onerror = reset;
      speaking = true;
      btn.setAttribute('data-shared', 'true');
      if (label) label.textContent = 'Stop listening';
      synth.speak(utterance);
    });

    window.addEventListener('pagehide', stop);
    window.addEventListener('beforeunload', stop);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && speaking) stop();
    });
    btn.hidden = false;
  }

  function initReview() {
    var article = document.getElementById('reviewArticle');
    var notFound = document.getElementById('reviewNotFound');
    if (!article || !notFound) return;

    var slug = '';
    try {
      slug = (new URLSearchParams(window.location.search).get('slug') || '').trim();
    } catch (error) {}
    var review = reviews.filter(function (item) { return item.slug === slug; })[0];

    if (!review) {
      article.hidden = true;
      notFound.hidden = false;
      document.title = 'Review not found — jao.life';
      return;
    }

    document.getElementById('reviewKind').textContent = KIND[review.kind].one;
    document.getElementById('reviewDate').textContent = review.date ? 'Reviewed ' + formatDate(review.date) : '';
    document.getElementById('reviewTitle').textContent = review.title;

    var summaryLine = document.getElementById('reviewSummary');
    if (summaryLine) {
      summaryLine.textContent = review.summary;
      summaryLine.hidden = !review.summary;
    }

    var meta = document.getElementById('reviewMeta');
    var metaLine = metaText(review);
    meta.textContent = metaLine;
    meta.hidden = !metaLine;

    var rating = document.getElementById('reviewRating');
    if (review.rating !== null) {
      fillRating(rating, review.rating);
      rating.hidden = false;
    } else {
      rating.hidden = true;
    }

    var coverRow = document.getElementById('reviewCover');
    var coverImg = document.getElementById('reviewCoverImg');
    if (coverRow && coverImg) {
      if (review.cover) {
        coverImg.src = review.cover;
        coverImg.alt = 'Cover art for ' + review.title;
        coverRow.hidden = false;
        coverImg.addEventListener('error', function () {
          coverRow.hidden = true;
          coverImg.removeAttribute('src');
        });
      } else {
        coverRow.hidden = true;
      }
    }

    var body = document.getElementById('reviewBody');
    while (body.firstChild) body.removeChild(body.firstChild);
    parseBody(review.body).forEach(function (block) {
      if (block.type === 'heading') {
        var heading = document.createElement('h2');
        heading.textContent = block.text;
        body.appendChild(heading);
      } else if (block.type === 'list') {
        var list = document.createElement('ul');
        block.items.forEach(function (item) {
          var li = document.createElement('li');
          li.textContent = item;
          list.appendChild(li);
        });
        body.appendChild(list);
      } else {
        var p = document.createElement('p');
        p.textContent = block.text;
        body.appendChild(p);
      }
    });

    var linkRow = document.getElementById('reviewLink');
    var linkAnchor = document.getElementById('reviewLinkAnchor');
    if (review.link) {
      try {
        var url = new URL(review.link);
        if (url.protocol === 'http:' || url.protocol === 'https:') {
          linkAnchor.href = url.href;
          linkAnchor.textContent = url.hostname.replace(/^www\./, '');
          linkRow.hidden = false;
        }
      } catch (error) {}
    }

    var summary = review.summary || ('Review of ' + review.title + ' on review.jao.life.');
    var pageTitle = review.title + ' — Review — jao.life';
    var canonical = 'https://review.jao.life/review.html?slug=' + encodeURIComponent(review.slug);
    var shareBtn = document.getElementById('reviewShare');
    if (shareBtn) {
      shareBtn.setAttribute('data-share', canonical);
      shareBtn.setAttribute('data-share-title', pageTitle);
    }
    initListen(review);
    document.title = pageTitle;
    setMeta('name', 'description', summary);
    setMeta('property', 'og:title', pageTitle);
    setMeta('property', 'og:description', summary);
    setMeta('property', 'og:url', canonical);
    setMeta('name', 'twitter:title', pageTitle);
    setMeta('name', 'twitter:description', summary);
    var link = document.querySelector('link[rel="canonical"]');
    if (link) link.setAttribute('href', canonical);

    article.hidden = false;
  }

  // The dock floats over the page, so the page keeps room for it at the end.
  function initDock() {
    var dock = document.querySelector('.dock');
    if (!dock) return;
    var GAP = 24;

    function fit() {
      document.documentElement.style
        .setProperty('--end-space', Math.ceil(dock.offsetHeight + GAP) + 'px');
    }

    fit();
    window.addEventListener('resize', fit);
    if (window.ResizeObserver) new ResizeObserver(fit).observe(dock);
  }

  // The tip dialog loads on the first tap of the card, not on every visit.
  function initTip() {
    var card = document.querySelector('[data-tip-open]');
    if (!card) return;
    var asked = false;

    function ask() {
      if (asked) return;
      asked = true;
      card.removeEventListener('click', ask);
      var script = document.createElement('script');
      script.src = 'https://tip.jao.life/tip.embed.js';
      script.setAttribute('data-tip-auto', 'false');
      script.onload = function () {
        if (window.TipEmbed) window.TipEmbed.open();
      };
      script.onerror = function () {
        asked = false;
        card.addEventListener('click', ask);
      };
      document.body.appendChild(script);
    }

    card.addEventListener('click', ask);
  }

  var page = document.body.getAttribute('data-review-page');
  if (page === 'index') initIndex();
  else if (page === 'review') initReview();
  initDock();
  initTip();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
})();
