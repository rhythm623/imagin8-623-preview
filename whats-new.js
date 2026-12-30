(function (root) {
  'use strict';

  const day = 86400000;
  const endpoints = {
    recent: 'https://api.audius.co/v1/tracks/latest?app_name=IMAGIN8%20623',
    underground: 'https://api.audius.co/v1/tracks/trending/underground?app_name=IMAGIN8%20623',
  };
  const feedsByUrl = new Map();
  const cacheAge = 15 * 60 * 1000;

  function fetchFeed(url, force) {
    const previous = feedsByUrl.get(url);
    if (previous && (previous.pending || (!force && Date.now() - previous.time < cacheAge))) {
      return previous.promise;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    const current = { pending: true, time: 0 };
    current.promise = Promise.resolve().then(async () => {
      const response = await fetch(url, { signal:controller.signal, credentials:'omit' });
      if (!response.ok) throw new Error('Feed unavailable');
      const data = await response.json();
      if (!Array.isArray(data.data)) throw new Error('Feed format changed');
      current.time = Date.now();
      return data.data;
    }).catch(error => {
      feedsByUrl.delete(url);
      throw error;
    }).finally(() => {
      clearTimeout(timeout);
      current.pending = false;
    });
    feedsByUrl.set(url, current);
    return current.promise;
  }

  const comingSoon = 'https://music.apple.com/us/multi-room/1425024236';

  function selectDiscoveries(rows, toListeningResults, now, kind) {
    const seen = new Set();
    const discoveries = [];
    for (const row of rows) {
      const track = toListeningResults([row])[0];
      if (!track) continue;
      const date = Date.parse(row.release_date || row.created_at);
      if (!Number.isFinite(date) || date > now || (kind !== 'tracks' && date < now - 30 * day)) continue;
      const handle = row.user?.handle;
      const profile = typeof handle === 'string' && /^[\w.-]+$/.test(handle)
        ? 'https://audius.co/' + encodeURIComponent(handle) : '';
      const key = kind === 'artists' ? profile : track.key;
      if (!key || seen.has(key)) continue;
      seen.add(key);
      discoveries.push({ ...track, date, profile });
    }
    if (kind === 'recent') discoveries.sort((a,b) => b.date - a.date);
    return discoveries;
  }

  function node(tag, text) {
    const item = document.createElement(tag);
    if (text !== undefined) item.textContent = text;
    return item;
  }

  function link(label, href) {
    const anchor = node('a', label);
    anchor.href = href;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    return anchor;
  }

  function mount(page) {
    const underground = page === 'underground';
    const panel = document.querySelector('#' + page + ' .panel');
    if (!panel) return;
    const refresh = node('button', 'Refresh');
    refresh.type = 'button';

    const genre = node('select');
    const label = node('label', 'Genre ');
    for (const text of ['All genres','Hip Hop & Rap']) {
      const option = node('option', text);
      option.value = text;
      genre.append(option);
    }
    label.append(genre);

    const feeds = {};
    panel.append(label, refresh);
    const sections = underground
      ? [['tracks','Trending underground tracks','Browse tracks trending in Audius’s underground feed.']]
      : [
          ['recent','New songs','Recent releases and uploads on Audius.'],
          ['artists','Artists to discover','Artists featured in Audius’s underground trending feed.'],
        ];
    for (const [kind, title, description] of sections) {
      const section = node('section');
      section.className = 'catalog-discovery';
      const status = node('p');
      status.setAttribute('role', 'status');
      const list = node('div');
      const more = node('button', 'Show more tracks');
      more.type = 'button';
      more.hidden = true;
      more.onclick = () => { feeds[kind].limit += 12; render(kind); };
      section.append(node('h3', title), node('p', description), status, list);
      if (underground) section.append(more);
      panel.append(section);
      feeds[kind] = { status, list, more, limit: 12, items: [], state: 'idle' };
    }
    const upcoming = node('section');
    upcoming.className = 'catalog-discovery';
    upcoming.append(
      node('h3', 'Coming soon'),
      node('p', 'Browse announced upcoming releases and dates on Apple Music.'),
      link('Open Apple Music Coming Soon', comingSoon),
    );
    if (!underground) panel.append(upcoming);
    panel.append(node('p', 'Review the exact recording before using it in class.'));

    let pending = false;
    let lastLoad = 0;
    const formatDate = new Intl.DateTimeFormat(undefined, {dateStyle:'medium'});

    function render(kind) {
      const feed = feeds[kind];
      const filtered = genre.value === 'Hip Hop & Rap'
        ? feed.items.filter(track => /hip.hop|\brap\b/i.test(track.genre)) : feed.items;
      feed.list.replaceChildren();
      feed.more.hidden = !underground || feed.state !== 'ready' || filtered.length <= feed.limit;
      if (feed.state === 'failed') {
        feed.status.textContent = 'Audius is unavailable right now. Try Refresh.';
        return;
      }
      if (feed.state === 'loading') {
        feed.status.textContent = 'Loading from Audius…';
        return;
      }
      feed.status.textContent = filtered.length ? '' : 'No recent matches in this feed.';
      for (const item of filtered.slice(0, feed.limit)) {
        const card = node('article');
        card.className = 'song';
        card.append(
          node('strong', kind === 'artists' ? item.artist : item.title),
          node('p', kind === 'artists' ? item.title : item.artist),
          node('p', [item.genre, formatDate.format(item.date)].filter(Boolean).join(' • ')),
        );
        const links = node('div');
        links.className = 'links';
        links.append(link('Open track on Audius', item.url));
        if (kind !== 'recent' && item.profile) links.append(link('Artist on Audius', item.profile));
        card.append(links);
        feed.list.append(card);
      }
    }

    async function load(force = false) {
      if (pending || (!force && Date.now() - lastLoad < 15 * 60 * 1000)) return;
      pending = true;
      refresh.disabled = true;
      for (const kind of Object.keys(feeds)) {
        feeds[kind].state = 'loading';
        render(kind);
      }
      try {
        await Promise.all(Object.keys(feeds).map(async kind => {
          const feed = feeds[kind];
          try {
            const url = kind === 'recent' ? endpoints.recent : endpoints.underground;
            const rows = await fetchFeed(url, force);
            feed.items = selectDiscoveries(rows, root.IMAGIN8FreeListening.results, Date.now(), kind);
            feed.state = 'ready';
          } catch {
            feed.state = 'failed';
          }
          render(kind);
        }));
        if (Object.values(feeds).every(feed => feed.state === 'ready')) lastLoad = Date.now();
      } finally {
        refresh.disabled = false;
        pending = false;
      }
    }

    genre.onchange = () => {
      for (const kind of Object.keys(feeds)) {
        feeds[kind].limit = 12;
        render(kind);
      }
    };
    refresh.onclick = () => load(true);
    if (underground) root.loadImagin8Underground = load;
    else root.loadImagin8WhatsNew = load;
  }

  if (typeof module === 'object' && module.exports) module.exports = { selectDiscoveries };
  if (root.document) {
    mount('whats-new');
    mount('underground');
  }
})(typeof globalThis === 'object' ? globalThis : this);
