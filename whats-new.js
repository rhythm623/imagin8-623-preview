(function (root) {
  'use strict';

  const day = 86400000;
  const endpoints = {
    recent: 'https://api.audius.co/v1/tracks/latest?app_name=IMAGIN8%20623',
    artists: 'https://api.audius.co/v1/tracks/trending/underground?app_name=IMAGIN8%20623',
  };
  const comingSoon = 'https://music.apple.com/us/multi-room/1425024236';

  function selectDiscoveries(rows, toListeningResults, now, kind) {
    const seen = new Set();
    const discoveries = [];
    for (const row of rows) {
      const track = toListeningResults([row])[0];
      if (!track) continue;
      const date = Date.parse(row.release_date || row.created_at);
      if (!Number.isFinite(date) || date > now || date < now - 30 * day) continue;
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

  function mount() {
    const panel = document.querySelector('#whats-new .panel');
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
    for (const [kind, title, description] of [
      ['recent','New songs','Recent releases and uploads on Audius.'],
      ['artists','Artists to discover','Artists featured in Audius’s underground trending feed.'],
    ]) {
      const section = node('section');
      section.className = 'catalog-discovery';
      const status = node('p');
      status.setAttribute('role', 'status');
      const list = node('div');
      section.append(node('h3', title), node('p', description), status, list);
      panel.append(section);
      feeds[kind] = { status, list, items: [], state: 'idle' };
    }
    const upcoming = node('section');
    upcoming.className = 'catalog-discovery';
    upcoming.append(
      node('h3', 'Coming soon'),
      node('p', 'Browse announced upcoming releases and dates on Apple Music.'),
      link('Open Apple Music Coming Soon', comingSoon),
    );
    panel.append(upcoming, node('p', 'Review the exact recording before using it in class.'));

    let pending = false;
    let lastLoad = 0;
    const formatDate = new Intl.DateTimeFormat(undefined, {dateStyle:'medium'});

    function render(kind) {
      const feed = feeds[kind];
      const filtered = genre.value === 'Hip Hop & Rap'
        ? feed.items.filter(track => /hip.hop|\brap\b/i.test(track.genre)) : feed.items;
      feed.list.replaceChildren();
      if (feed.state === 'failed') {
        feed.status.textContent = 'Audius is unavailable right now. Try Refresh.';
        return;
      }
      if (feed.state === 'loading') {
        feed.status.textContent = 'Loading from Audius…';
        return;
      }
      feed.status.textContent = filtered.length ? '' : 'No recent matches in this feed.';
      for (const item of filtered.slice(0, 12)) {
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
        if (kind === 'artists') links.append(link('Artist on Audius', item.profile));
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
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 12000);
      try {
        await Promise.all(Object.entries(endpoints).map(async ([kind, url]) => {
          const feed = feeds[kind];
          try {
            const response = await fetch(url, { signal:controller.signal, credentials:'omit' });
            if (!response.ok) throw new Error('Feed unavailable');
            const data = await response.json();
            if (!Array.isArray(data.data)) throw new Error('Feed format changed');
            feed.items = selectDiscoveries(data.data, root.IMAGIN8FreeListening.results, Date.now(), kind);
            feed.state = 'ready';
          } catch {
            feed.state = 'failed';
          }
          render(kind);
        }));
        if (Object.values(feeds).every(feed => feed.state === 'ready')) lastLoad = Date.now();
      } finally {
        clearTimeout(timeout);
        refresh.disabled = false;
        pending = false;
      }
    }

    genre.onchange = () => {
      for (const kind of Object.keys(feeds)) render(kind);
    };
    refresh.onclick = () => load(true);
    root.loadImagin8WhatsNew = load;
  }

  if (typeof module === 'object' && module.exports) module.exports = { selectDiscoveries };
  if (root.document) mount();
})(typeof globalThis === 'object' ? globalThis : this);
