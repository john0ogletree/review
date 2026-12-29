// Page logic for review.jao.life: the review list, the single review view,
// the best-of page, the tip dock, and the offline worker.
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

  var SORTS = [
    ['title', 'Title A–Z'],
    ['highest', 'Highest rated'],
    ['lowest', 'Lowest rated']
  ];
  var MIN_RATING = 4;
  var TEXT_KEY = 'jao-review-text';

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
    var scores = [];
    if (Array.isArray(r.scores)) {
      scores = r.scores.map(function (s) {
        var score = s || {};
        var value = typeof score.value === 'number' && isFinite(score.value)
          ? Math.round(Math.max(0, Math.min(5, score.value)) * 10) / 10
          : null;
        return { name: String(score.name || '').trim(), value: value };
      }).filter(function (s) {
        return s.name && s.value !== null;
      });
    }
    return {
      slug: String(r.slug || '').trim(),
      kind: kind,
      title: String(r.title || '').trim(),
      year: String(r.year || '').trim(),
      creator: String(r.creator || '').trim(),
      rating: rating,
      summary: String(r.summary || '').trim(),
      cover: coverUrl(r.cover),
      body: body.map(function (part) { return part.trim(); }),
      link: String(r.link || '').trim(),
      spoiler: r.spoiler === true,
      scores: scores
    };
  }).filter(function (r) {
    return r.slug && r.title;
  });

  reviews.sort(function (a, b) {
    return a.title.localeCompare(b.title);
  });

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
    num.className = 'color-var-text-secondary fs-12px ls-0 print:color-000000';
    num.setAttribute('aria-hidden', 'true');
    num.textContent = ' ' + rating + ' / 5';
    el.appendChild(num);
  }

  function metaText(review) {
    return [review.year, review.creator].filter(Boolean).join(' · ');
  }

  var PAGE_SLUGS = Array.isArray(window.JAO_REVIEW_PAGES) ? window.JAO_REVIEW_PAGES : [];

  function reviewHref(review) {
    if (PAGE_SLUGS.indexOf(review.slug) !== -1) return '/r/' + encodeURIComponent(review.slug) + '/';
    return '/review.html?slug=' + encodeURIComponent(review.slug);
  }

  function reviewCanonical(review) {
    return 'https://review.jao.life' + reviewHref(review);
  }

  function readingMinutes(review) {
    var words = review.body.map(function (part) {
      return part.replace(/^##\s+/, '').replace(/^-\s+/, '');
    }).join(' ').split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  }

  function makeCard(review) {
    var href = reviewHref(review);
    var canonical = reviewCanonical(review);
    var card = document.createElement('article');
    card.className = 'display-flex flex-dir-column gap-6px-rv min-w-0 p-clamp-12px-2-4vw-16px border-1px-solid-var-border rounded-14px-rv bg-var-surface color-var-text-primary decoration-none shadow-var-card-shadow transition-border-color-0-16s-ease-background-color-0-16s-ease-box-shadow-0-16s-ease-transform-0-16s-ease hover-bc-var-border-hover hover-bg-var-surface-hover hover-shadow-var-card-shadow-hover hover-transform-translatey-1px-rv active-transform-translatey-0 focus-visible-outline-3px-solid-var-accent focus-visible-outline-offset-3px motion-reduce:transition-none motion-reduce:hover-transform-none-rv print:p-0-rv print:transition-none';

    var link = document.createElement('a');
    link.className = 'display-flex flex-dir-column gap-6px-rv min-w-0 color-inherit-rv decoration-none focus-visible-outline-3px-solid-var-accent focus-visible-outline-offset-3px focus-visible-rounded-8px';
    link.href = href;

    if (review.cover) {
      var cover = document.createElement('img');
      cover.className = 'display-block w-100 h-auto-rv aspect-16-9 rounded-10px-rv bg-var-surface-hover object-cover';
      cover.src = review.cover;
      cover.alt = 'Cover art for ' + review.title;
      cover.width = 1200;
      cover.height = 675;
      cover.loading = 'lazy';
      cover.decoding = 'async';
      cover.addEventListener('error', function () {
        if (cover.parentNode) cover.parentNode.removeChild(cover);
      });
      link.appendChild(cover);
    }

    var top = document.createElement('div');
    top.className = 'display-flex flex-wrap-wrap items-center-rv gap-6px-10px';
    var badge = document.createElement('span');
    badge.className = 'display-inline-flex items-center-rv min-h-24px p-2px-8px border-1px-solid-var-badge-border-rv rounded-999px bg-var-badge-bg color-var-badge-text fs-12px fw-700 ls-0-05em lh-1-2 text-transform-uppercase';
    badge.textContent = KIND[review.kind].one;
    top.appendChild(badge);
    link.appendChild(top);

    var title = document.createElement('h2');
    title.className = 'wrap-anywhere fs-max-17px-calc-14-5px-0-5vw fw-700 ls-neg-0-01em lh-1-25 fs-max-16px-calc-13-5px-0-45vw fs-max-19px-calc-16px-0-55vw print:color-000000';
    title.textContent = review.title;
    link.appendChild(title);

    var meta = metaText(review);
    if (meta) {
      var metaLine = document.createElement('p');
      metaLine.className = 'color-var-text-secondary fs-max-12px-calc-11-2px-0-18vw lh-1-35 wrap-anywhere print:color-000000 print:m-0-rv';
      metaLine.textContent = meta;
      link.appendChild(metaLine);
    }

    if (review.summary) {
      var summary = document.createElement('p');
      summary.className = 'color-var-text-secondary lh-1-5 wrap-anywhere print:color-000000';
      summary.textContent = review.summary;
      link.appendChild(summary);
    }

    card.appendChild(link);

    var foot = document.createElement('div');
    foot.className = 'display-flex flex-wrap-wrap items-center-rv justify-space-between-rv gap-6px-12px mt-2px';
    if (review.rating !== null) {
      var rating = document.createElement('span');
      rating.className = 'display-inline-flex items-center-rv gap-2px color-var-accent fs-14px ls-0-06em lh-1-2 whitespace-nowrap-rv print:color-000000';
      fillRating(rating, review.rating);
      foot.appendChild(rating);
    }
    var more = document.createElement('a');
    more.className = 'ml-auto color-var-accent fs-max-12px-calc-11-2px-0-18vw fw-700 whitespace-nowrap-rv decoration-none';
    more.href = href;
    more.textContent = 'Read review →';
    foot.appendChild(more);

    var share = document.createElement('button');
    share.type = 'button';
    share.className = 'inline-flex items-center justify-center gap-6px min-h-44px min-w-44px px-14px py-0 border-1px-solid-hairline rounded-10px bg-panel-soft text-primary-soft font-inherit text-max-12px-calc-11-4px-0-14vw leading-1-2 text-center no-underline cursor-pointer transition-border-bg-color-0-15s-ease hover-border-accent-soft active-transform-scale-0-98 data-copied-true-border-accent-soft data-shared-true-border-accent-soft focus-visible-outline-accent-2 motion-reduce:transition-none-2 motion-reduce:active-transform-none';
    share.setAttribute('data-share', canonical);
    share.setAttribute('data-share-title', review.title + ' — Review — jao.life');
    var shareLabel = document.createElement('span');
    shareLabel.setAttribute('data-action-label', '');
    shareLabel.textContent = 'Share';
    share.appendChild(shareLabel);
    foot.appendChild(share);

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

  function sortList(items, mode) {
    var out = items.slice();
    out.sort(function (a, b) {
      if (mode === 'highest' || mode === 'lowest') {
        if (a.rating === null && b.rating === null) return a.title.localeCompare(b.title);
        if (a.rating === null) return 1;
        if (b.rating === null) return -1;
        if (a.rating !== b.rating) {
          return mode === 'highest' ? b.rating - a.rating : a.rating - b.rating;
        }
        return a.title.localeCompare(b.title);
      }
      return a.title.localeCompare(b.title);
    });
    return out;
  }

  function initIndex() {
    var tools = document.getElementById('reviewTools');
    var search = document.getElementById('reviewSearch');
    var searchKey = search && search.nextElementSibling && search.nextElementSibling.tagName === 'SPAN' ? search.nextElementSibling : null;
    var filters = document.getElementById('reviewFilters');
    var sortBox = document.getElementById('reviewSort');
    var ratingBox = document.getElementById('reviewRatingFilter');
    var list = document.getElementById('reviewList');
    var count = document.getElementById('reviewCount');
    var empty = document.getElementById('reviewEmpty');
    var emptyTitle = document.getElementById('reviewEmptyTitle');
    var emptyText = document.getElementById('reviewEmptyText');
    var clearBtn = document.getElementById('reviewClearSearch');
    if (!tools || !search || !filters || !sortBox || !ratingBox || !list || !count || !empty) return;

    if (!reviews.length) {
      tools.hidden = true;
      count.hidden = true;
      list.hidden = true;
      empty.hidden = false;
      emptyTitle.textContent = 'No reviews yet';
      emptyText.textContent = 'The first review is coming soon.';
      if (clearBtn) clearBtn.hidden = true;
      return;
    }

    tools.hidden = false;
    empty.hidden = true;
    search.setAttribute('aria-keyshortcuts', '/');
    if (searchKey) {
      var syncKey = function () {
        searchKey.hidden = !!(document.activeElement === search || search.value);
      };
      search.addEventListener('focus', syncKey);
      search.addEventListener('blur', syncKey);
      search.addEventListener('input', syncKey);
      syncKey();
    }

    var state = { kind: 'all', query: '', sort: 'title', minRating: 0 };
    var used = KINDS.filter(function (kind) {
      return reviews.some(function (review) { return review.kind === kind[0]; });
    });

    function addChip(box, value, label, pressed, onPick) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'inline-flex items-center justify-center gap-6px min-h-44px min-w-44px px-14px py-0 border-1px-solid-hairline rounded-10px bg-panel-soft text-primary-soft font-inherit text-max-12px-calc-11-4px-0-14vw leading-1-2 text-center no-underline cursor-pointer transition-border-bg-color-0-15s-ease hover-border-accent-soft active-transform-scale-0-98 data-copied-true-border-accent-soft data-shared-true-border-accent-soft focus-visible-outline-accent-2 motion-reduce:transition-none-2 motion-reduce:active-transform-none aria-pressed-true-border-accent-soft aria-pressed-true-bg-accent-soft aria-pressed-true-font-semibold';
      chip.setAttribute('data-filter-chip', '');
      chip.setAttribute('data-value', value);
      chip.setAttribute('aria-pressed', pressed ? 'true' : 'false');
      chip.textContent = label;
      chip.addEventListener('click', onPick);
      box.appendChild(chip);
      return chip;
    }

    addChip(filters, 'all', 'All', true, function () {
      state.kind = 'all';
      apply();
    });
    used.forEach(function (kind) {
      addChip(filters, kind[0], kind[1], false, function () {
        state.kind = kind[0];
        apply();
      });
    });

    SORTS.forEach(function (sort) {
      addChip(sortBox, sort[0], sort[1], sort[0] === state.sort, function () {
        state.sort = sort[0];
        apply();
      });
    });

    addChip(ratingBox, String(MIN_RATING), MIN_RATING + ' stars and up', false, function () {
      state.minRating = state.minRating ? 0 : MIN_RATING;
      apply();
    });

    function markPressed(box) {
      var chips = box.querySelectorAll('[data-filter-chip]');
      Array.prototype.forEach.call(chips, function (chip) {
        var value = chip.getAttribute('data-value');
        var on = box === filters ? value === state.kind
          : box === sortBox ? value === state.sort
          : state.minRating > 0;
        chip.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    function apply() {
      var query = state.query;
      var shown = reviews.filter(function (review) {
        if (state.kind !== 'all' && review.kind !== state.kind) return false;
        if (state.minRating && (review.rating === null || review.rating < state.minRating)) return false;
        if (query && searchText(review).indexOf(query) === -1) return false;
        return true;
      });
      shown = sortList(shown, state.sort);

      while (list.firstChild) list.removeChild(list.firstChild);

      shown.forEach(function (review) {
        list.appendChild(makeCard(review));
      });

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
        if (clearBtn) clearBtn.hidden = !(state.query || state.kind !== 'all' || state.minRating);
      } else {
        list.hidden = false;
        empty.hidden = true;
        if (clearBtn) clearBtn.hidden = true;
      }

      markPressed(filters);
      markPressed(sortBox);
      markPressed(ratingBox);
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        state.query = '';
        state.kind = 'all';
        state.minRating = 0;
        search.value = '';
        apply();
        search.focus();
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

  function initBest() {
    var list = document.getElementById('bestList');
    var empty = document.getElementById('bestEmpty');
    if (!list) return;

    while (list.firstChild) list.removeChild(list.firstChild);

    var groups = [];
    KINDS.forEach(function (kind) {
      var rated = reviews.filter(function (review) {
        return review.kind === kind[0] && review.rating !== null;
      });
      rated.sort(function (a, b) {
        if (b.rating !== a.rating) return b.rating - a.rating;
        return a.title.localeCompare(b.title);
      });
      if (rated.length) groups.push({ kind: kind, top: rated[0] });
    });

    if (!groups.length) {
      list.hidden = true;
      if (empty) empty.hidden = false;
      return;
    }

    groups.forEach(function (group) {
      var section = document.createElement('section');
      section.className = 'display-block m-0-0-14px last-child-mb-0';
      var heading = document.createElement('h2');
      heading.className = 'grid-col-1-1 m-8px-0-0 color-var-text-secondary fs-max-12px-calc-11-4px-0-14vw fw-700 ls-0-06em lh-1-3 text-transform-uppercase print:color-000000 display-block m-0-0-8px';
      heading.textContent = KIND[group.kind[0]].label;
      section.appendChild(heading);
      var grid = document.createElement('div');
      grid.className = 'display-grid grid-cols-1fr gap-10px-rv';
      grid.appendChild(makeCard(group.top));
      section.appendChild(grid);
      list.appendChild(section);
    });
    list.hidden = false;
    if (empty) empty.hidden = true;
  }

  function setMeta(attr, key, value) {
    var el = document.querySelector('meta[' + attr + '="' + key + '"]');
    if (el) el.setAttribute('content', value);
  }

  // Add a Review block so search engines can show the rating.
  function addStructuredData(review, canonical, summary) {
    var TYPES = {
      movie: 'Movie', tv: 'TVSeries', book: 'Book', game: 'VideoGame', music: 'MusicAlbum', other: 'CreativeWork'
    };
    var data = {
      '@context': 'https://schema.org',
      '@type': 'Review',
      url: canonical,
      name: review.title + ' review',
      description: summary,
      author: { '@type': 'Person', name: 'John Ogletree', url: 'https://jao.life/' },
      itemReviewed: { '@type': TYPES[review.kind] || 'CreativeWork', name: review.title }
    };
    if (review.rating !== null) {
      data.reviewRating = { '@type': 'Rating', ratingValue: review.rating, bestRating: 5, worstRating: 0 };
    }
    var old = document.getElementById('reviewJsonLd');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'reviewJsonLd';
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
    document.head.appendChild(script);
  }

  // The words the Listen to review button reads aloud, with the page element
  // that holds each part so the reader can see where the voice is.
  function listenParts(review) {
    var parts = [{ text: review.title, el: document.getElementById('reviewTitle') }];
    if (review.summary) parts.push({ text: review.summary, el: document.getElementById('reviewSummary') });
    var meta = metaText(review);
    if (meta) parts.push({ text: meta.replace(/\s*·\s*/g, ', '), el: document.getElementById('reviewMeta') });
    var bodyEl = document.getElementById('reviewBody');
    if (bodyEl) {
      Array.prototype.forEach.call(bodyEl.children, function (node) {
        if (node.tagName === 'UL') {
          Array.prototype.forEach.call(node.children, function (item) {
            parts.push({ text: item.textContent, el: item });
          });
        } else {
          parts.push({ text: node.textContent, el: node });
        }
      });
    }
    var text = '';
    var segments = [];
    parts.forEach(function (part) {
      var clean = String(part.text || '').replace(/\s+/g, ' ').trim();
      if (!clean) return;
      if (text) text += ' ';
      var start = text.length;
      text += clean;
      segments.push({ start: start, end: text.length, el: part.el });
    });
    return { text: text, segments: segments };
  }

  // Read the review aloud with the voice built into the browser. No network
  // request is made by this site. On a browser with no speech, the button
  // stays hidden. Where the browser reports word positions, the part being
  // read gets an outline.
  function initListen(review) {
    var btn = document.getElementById('reviewListen');
    if (!btn) return;
    var synth = window.speechSynthesis;
    if (!synth || typeof window.SpeechSynthesisUtterance !== 'function') {
      btn.hidden = true;
      return;
    }
    var label = btn.querySelector('[data-action-label]');
    var speaking = false;
    var current = null;
    var segments = [];

    function clearHighlight() {
      if (current) {
        current.classList.remove('outline-2px-solid-var-accent','outline-offset-4px','rounded-6px-rv');
        current = null;
      }
    }

    function reset() {
      speaking = false;
      clearHighlight();
      segments = [];
      btn.removeAttribute('data-shared');
      if (label) label.textContent = 'Listen to review';
    }

    function stop() {
      synth.cancel();
      reset();
    }

    function highlight(charIndex) {
      var hit = null;
      for (var i = 0; i < segments.length; i++) {
        if (charIndex >= segments[i].start && charIndex < segments[i].end) {
          hit = segments[i];
          break;
        }
      }
      if (!hit || hit.el === current) return;
      clearHighlight();
      if (hit.el) {
        current = hit.el;
        current.classList.add('outline-2px-solid-var-accent','outline-offset-4px','rounded-6px-rv');
        if (current.scrollIntoView) {
          var rect = current.getBoundingClientRect();
          if (rect.top < 0 || rect.bottom > window.innerHeight) {
            try {
              current.scrollIntoView({ block: 'center' });
            } catch (error) {
              current.scrollIntoView();
            }
          }
        }
      }
    }

    btn.addEventListener('click', function () {
      if (speaking) {
        stop();
        return;
      }
      synth.cancel();
      var parts = listenParts(review);
      segments = parts.segments;
      var utterance = new SpeechSynthesisUtterance(parts.text);
      utterance.lang = document.documentElement.lang || 'en';
      utterance.onboundary = function (event) {
        if (typeof event.charIndex === 'number') highlight(event.charIndex);
      };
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

  function wrapLines(ctx, text, maxWidth) {
    var words = String(text || '').split(/\s+/).filter(Boolean);
    var lines = [];
    var line = '';
    words.forEach(function (word) {
      var next = line ? line + ' ' + word : word;
      if (ctx.measureText(next).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  // Draw a 9:16 review card with the title, rating and link.
  function drawReviewImage(review, canonical, done) {
    var canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    var ctx = canvas.getContext('2d');
    if (!ctx) {
      done(null);
      return;
    }
    var W = canvas.width;
    var H = canvas.height;
    var PAD = 96;
    var maxW = W - PAD * 2;
    var sans = 'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

    ctx.fillStyle = '#0b0d0c';
    ctx.fillRect(0, 0, W, H);
    ctx.textBaseline = 'top';

    ctx.fillStyle = '#a4c639';
    ctx.fillRect(PAD, PAD, 84, 10);
    ctx.font = '700 40px ' + sans;
    ctx.fillText('REVIEW · ' + KIND[review.kind].one.toUpperCase(), PAD, PAD + 44);

    var titleSize = 104;
    ctx.font = '700 ' + titleSize + 'px ' + sans;
    var titleLines = wrapLines(ctx, review.title, maxW);
    if (titleLines.length > 4) {
      titleSize = 84;
      ctx.font = '700 ' + titleSize + 'px ' + sans;
      titleLines = wrapLines(ctx, review.title, maxW);
    }
    var y = PAD + 150;
    ctx.fillStyle = '#f0f3ee';
    titleLines.slice(0, 6).forEach(function (line) {
      ctx.fillText(line, PAD, y);
      y += Math.round(titleSize * 1.12);
    });

    var meta = metaText(review);
    if (meta) {
      y += 16;
      ctx.fillStyle = '#98a39b';
      ctx.font = '400 44px ' + sans;
      wrapLines(ctx, meta, maxW).slice(0, 2).forEach(function (line) {
        ctx.fillText(line, PAD, y);
        y += 56;
      });
    }

    if (review.rating !== null) {
      y += 40;
      ctx.fillStyle = '#a4c639';
      ctx.font = '700 76px ' + sans;
      ctx.fillText(stars(review.rating) + '  ' + review.rating + ' / 5', PAD, y);
      y += 104;
    }

    if (review.summary) {
      y += 24;
      ctx.fillStyle = '#f0f3ee';
      ctx.font = '400 56px ' + sans;
      wrapLines(ctx, review.summary, maxW).slice(0, 5).forEach(function (line) {
        ctx.fillText(line, PAD, y);
        y += 70;
      });
    }

    ctx.fillStyle = '#a4c639';
    ctx.font = '700 46px ' + sans;
    ctx.fillText('review.jao.life', PAD, H - PAD - 170);
    ctx.fillStyle = '#98a39b';
    ctx.font = '400 32px ' + sans;
    wrapLines(ctx, canonical, maxW).slice(0, 3).forEach(function (line, i) {
      ctx.fillText(line, PAD, H - PAD - 100 + i * 40);
    });

    function finish(blob) {
      done(blob || null);
    }
    if (canvas.toBlob) {
      canvas.toBlob(finish, 'image/png');
    } else {
      try {
        var data = canvas.toDataURL('image/png');
        var bin = atob(data.split(',')[1]);
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        finish(new Blob([bytes], { type: 'image/png' }));
      } catch (error) {
        finish(null);
      }
    }
  }

  // Share a 9:16 review card as a file where the phone allows it, or save it
  // as a PNG file where it does not.
  function initShareImage(review, canonical) {
    var btn = document.getElementById('reviewShareImage');
    if (!btn) return;
    var label = btn.querySelector('[data-action-label]');
    var testFile = null;
    try {
      testFile = new File(['x'], 'test.png', { type: 'image/png' });
    } catch (error) {}
    var canShareFiles = !!(navigator.canShare && testFile && navigator.canShare({ files: [testFile] }));
    if (label) label.textContent = canShareFiles ? 'Share image' : 'Download image';
    btn.hidden = false;

    var busy = false;
    var timer = null;
    function flash(text) {
      if (!label) return;
      if (!btn.dataset.originalLabel) btn.dataset.originalLabel = label.textContent;
      label.textContent = text;
      btn.setAttribute('data-copied', 'true');
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        label.textContent = btn.dataset.originalLabel;
        btn.removeAttribute('data-copied');
      }, 2000);
    }

    btn.addEventListener('click', function () {
      if (busy) return;
      busy = true;
      drawReviewImage(review, canonical, function (blob) {
        busy = false;
        if (!blob) {
          flash('Could not make image');
          return;
        }
        var name = 'review-' + review.slug + '.png';
        var file = null;
        try {
          file = new File([blob], name, { type: 'image/png' });
        } catch (error) {}
        if (canShareFiles && file) {
          navigator.share({ files: [file], title: review.title + ' — Review — jao.life' }).catch(function () {});
          return;
        }
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        flash('Image saved');
      });
    });
  }

  function initProgress() {
    var wrap = document.getElementById('reviewProgress');
    var bar = document.getElementById('reviewProgressBar');
    if (!wrap || !bar) return;
    wrap.hidden = false;
    var ticking = false;

    function update() {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.width = (pct * 100).toFixed(2) + '%';
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  }

  function initTextSize() {
    var buttons = document.querySelectorAll('[data-text-size]');
    if (!buttons.length) return;

    function read() {
      try {
        var value = localStorage.getItem(TEXT_KEY);
        return value === 'small' || value === 'large' ? value : 'medium';
      } catch (error) {
        return 'medium';
      }
    }

    function apply(size) {
      if (size === 'small' || size === 'large') document.documentElement.setAttribute('data-text-size', size);
      else document.documentElement.removeAttribute('data-text-size');
      Array.prototype.forEach.call(buttons, function (button) {
        button.setAttribute('aria-pressed', button.getAttribute('data-text-size') === size ? 'true' : 'false');
      });
    }

    Array.prototype.forEach.call(buttons, function (button) {
      button.addEventListener('click', function () {
        var size = button.getAttribute('data-text-size');
        try {
          if (size === 'medium') localStorage.removeItem(TEXT_KEY);
          else localStorage.setItem(TEXT_KEY, size);
        } catch (error) {}
        apply(size);
      });
    });

    apply(read());
  }

  function initReviewNav(review) {
    var nav = document.getElementById('reviewNav');
    var prev = document.getElementById('reviewPrev');
    var next = document.getElementById('reviewNext');
    var position = reviews.indexOf(review);

    function fill(link, target, prefix, suffix) {
      if (!target) {
        link.hidden = true;
        link.removeAttribute('href');
        link.textContent = '';
        return;
      }
      link.hidden = false;
      link.href = reviewHref(target);
      link.textContent = prefix + target.title + suffix;
    }

    if (nav && prev && next) {
      var earlier = position > 0 ? reviews[position - 1] : null;
      var later = position !== -1 && position < reviews.length - 1 ? reviews[position + 1] : null;
      fill(prev, earlier, '← Previous review: ', '');
      fill(next, later, 'Next review: ', ' →');
      nav.hidden = !earlier && !later;
    }

    var relatedBox = document.getElementById('reviewRelated');
    var relatedList = document.getElementById('reviewRelatedList');
    var relatedTitle = document.getElementById('reviewRelatedTitle');
    if (!relatedBox || !relatedList) return;
    var same = reviews.filter(function (item) {
      return item.slug !== review.slug && item.kind === review.kind;
    }).slice(0, 3);
    while (relatedList.firstChild) relatedList.removeChild(relatedList.firstChild);
    if (!same.length) {
      relatedBox.hidden = true;
      return;
    }
    if (relatedTitle) relatedTitle.textContent = 'More in ' + KIND[review.kind].label;
    same.forEach(function (item) {
      relatedList.appendChild(makeCard(item));
    });
    relatedBox.hidden = false;
  }

  function renderScores(review) {
    var section = document.getElementById('reviewScores');
    var list = document.getElementById('reviewScoresList');
    if (!section || !list) return;
    while (list.firstChild) list.removeChild(list.firstChild);
    if (!review.scores.length) {
      section.hidden = true;
      return;
    }
    review.scores.forEach(function (score) {
      var item = document.createElement('li');
      item.className = 'display-flex flex-wrap-wrap items-baseline gap-4px-10px';
      var name = document.createElement('span');
      name.className = 'color-var-text-primary fs-max-14px-calc-12-5px-0-3vw print:color-000000';
      name.textContent = score.name;
      var marks = document.createElement('span');
      marks.className = 'color-var-accent ls-0-06em';
      marks.setAttribute('aria-hidden', 'true');
      marks.textContent = stars(score.value);
      var num = document.createElement('span');
      num.className = 'color-var-text-secondary fs-12px print:color-000000';
      num.textContent = score.value.toFixed(1) + ' / 5';
      item.appendChild(name);
      item.appendChild(marks);
      item.appendChild(num);
      list.appendChild(item);
    });
    section.hidden = false;
  }

  function initReview() {
    var article = document.getElementById('reviewArticle');
    var notFound = document.getElementById('reviewNotFound');
    if (!article || !notFound) return;

    var slug = '';
    try {
      slug = (new URLSearchParams(window.location.search).get('slug') || '').trim();
    } catch (error) {}
    if (!slug) slug = (document.body.getAttribute('data-review-slug') || '').trim();
    var review = reviews.filter(function (item) { return item.slug === slug; })[0];

    if (!review) {
      article.hidden = true;
      notFound.hidden = false;
      document.title = 'Review not found — jao.life';
      return;
    }

    document.getElementById('reviewKind').textContent = KIND[review.kind].one;
    document.getElementById('reviewTitle').textContent = review.title;

    var readTime = document.getElementById('reviewReadTime');
    if (readTime) {
      readTime.textContent = 'About ' + readingMinutes(review) + ' min read';
      readTime.hidden = false;
    }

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
        heading.className = 'm-1-6em-0-0-6em color-var-text-primary fs-max-19px-calc-15-5px-0-65vw fw-700 ls-neg-0-01em lh-1-25 wrap-anywhere first-child-mt-0 print:color-000000 fs-max-22px-calc-18px-0-7vw';
        heading.textContent = block.text;
        body.appendChild(heading);
      } else if (block.type === 'list') {
        var list = document.createElement('ul');
        list.className = 'm-0-0-1em pl-1-25em last-child-mb-0';
        block.items.forEach(function (item) {
          var li = document.createElement('li');
          li.className = 'm-0-0-0-55em color-var-text-primary fs-max-15px-calc-13px-0-4vw lh-1-68 wrap-anywhere last-child-mb-0 print:color-000000 fs-max-13px-calc-11-5px-0-35vw fs-max-18px-calc-16px-0-45vw';
          li.textContent = item;
          list.appendChild(li);
        });
        body.appendChild(list);
      } else {
        var p = document.createElement('p');
        p.className = 'm-0-0-1em color-var-text-primary fs-max-15px-calc-13px-0-4vw lh-1-68 wrap-anywhere last-child-mb-0 print:color-000000 fs-max-13px-calc-11-5px-0-35vw fs-max-18px-calc-16px-0-45vw';
        p.textContent = block.text;
        body.appendChild(p);
      }
    });

    renderScores(review);
    var scoresSection = document.getElementById('reviewScores');
    var hasScores = review.scores.length > 0;

    var linkRow = document.getElementById('reviewLink');
    var linkAnchor = document.getElementById('reviewLinkAnchor');
    var hasLink = false;
    if (review.link) {
      try {
        var url = new URL(review.link);
        if (url.protocol === 'http:' || url.protocol === 'https:') {
          linkAnchor.href = url.href;
          linkAnchor.textContent = url.hostname.replace(/^www\./, '');
          linkRow.hidden = false;
          hasLink = true;
        }
      } catch (error) {}
    }

    var summary = review.summary || ('Review of ' + review.title + ' on review.jao.life.');
    var pageTitle = review.title + ' — Review — jao.life';
    var canonical = reviewCanonical(review);
    var shareBtn = document.getElementById('reviewShare');
    if (shareBtn) {
      shareBtn.setAttribute('data-share', canonical);
      shareBtn.setAttribute('data-share-title', pageTitle);
    }

    var copyBtn = document.getElementById('reviewCopyReview');
    if (copyBtn) {
      var ratingPart = review.rating !== null ? ' (' + review.rating + ' / 5)' : '';
      copyBtn.setAttribute('data-copy', review.title + ratingPart
        + (review.summary ? '\n' + review.summary : '')
        + '\n' + canonical);
    }

    var spoilerRow = document.getElementById('reviewSpoiler');
    var spoilerBtn = document.getElementById('reviewSpoilerBtn');
    if (review.spoiler && spoilerRow && spoilerBtn) {
      body.hidden = true;
      if (scoresSection) scoresSection.hidden = true;
      linkRow.hidden = true;
      spoilerRow.hidden = false;
      spoilerBtn.addEventListener('click', function () {
        var open = body.hidden;
        body.hidden = !open;
        if (scoresSection) scoresSection.hidden = !(open && hasScores);
        linkRow.hidden = !(open && hasLink);
        spoilerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        var spoilerLabel = spoilerBtn.querySelector('[data-action-label]');
        if (spoilerLabel) spoilerLabel.textContent = open ? 'Hide review' : 'Show review';
      });
    }

    initListen(review);
    initShareImage(review, canonical);
    initReviewNav(review);
    initProgress();
    addStructuredData(review, canonical, summary);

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
    var dock = document.querySelector('[data-banner]');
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

  initTextSize();

  var page = document.body.getAttribute('data-review-page');
  if (page === 'index') initIndex();
  else if (page === 'review') initReview();
  else if (page === 'best') initBest();
  initDock();
  initTip();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }
})();
