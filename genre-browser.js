(function (root) {
  'use strict';

  const hipHopGenre = /hip.hop|\brap\b/i;
  const mashupLabel = /\bmash[\s-]*ups?\b/i;
  const instrumentalLabel = /\binstrumental\b/i;
  const pageSize = 20;
  let discogsManifestPromise;

  function normalized(value) {
    return words(value).join('');
  }

  function discogsManifest() {
    if (!discogsManifestPromise) {
      discogsManifestPromise = fetch('./discogs-hip-hop/manifest.json')
        .then(response => {
          if (!response.ok) throw new Error('Discogs catalog unavailable');
          return response.json();
        })
        .then(data => {
          if (data.version !== 1 || !Array.isArray(data.shards) ||
              data.total !== data.additional + data.existingHipHop) throw new Error('Invalid Discogs catalog');
          return { ...data, shards: new Set(data.shards) };
        }).catch(error => { discogsManifestPromise = null; throw error; });
    }
    return discogsManifestPromise;
  }

  async function searchDiscogs(query, instrumental) {
    const key = normalized(query);
    const parts = [...key];
    const route = parts.slice(0,3).map(char => char.codePointAt(0).toString(16)).join('-');
    const manifest = await discogsManifest();
    if (!manifest.shards.has(route)) return [];
    const response = await fetch('./discogs-hip-hop/' + route + '.json.gz');
    if (!response.ok) throw new Error('Search data unavailable');
    const bytes = await response.arrayBuffer();
    const signature = new Uint8Array(bytes,0,Math.min(2,bytes.byteLength));
    const rows = signature[0] === 0x1f && signature[1] === 0x8b
      ? await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json()
      : JSON.parse(new TextDecoder().decode(bytes));
    const matches = field => parts.length < 3 ? normalized(field) === key : normalized(field).startsWith(key);
    return rows.filter(([title,artist]) => (matches(title) || matches(artist)) &&
        (!instrumental || instrumentalLabel.test(title)))
      .map(([title,artist,release,year]) => [title,artist,'Hip Hop release',year,release]);
  }

  function words(value) {
    return value.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '').match(/[\p{L}\p{N}]+/gu) || [];
  }

  function selectRows(rows, { query = '', mashups = false, instrumental = false } = {}) {
    const terms = words(query);
    return rows.filter(([title, artist, genre]) => {
      if (mashups ? !mashupLabel.test(title + ' ' + genre) : !hipHopGenre.test(genre)) return false;
      if (instrumental && !instrumentalLabel.test(title + ' ' + genre)) return false;
      if (!terms.length) return true;
      const text = words(title + ' ' + artist).join(' ');
      return terms.every(term => text.includes(term));
    });
  }

  function youtubeSearch(query) {
    return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query);
  }

  function element(tag, text) {
    const item = document.createElement(tag);
    if (text !== undefined) item.textContent = text;
    return item;
  }

  function button(text) {
    const item = element('button', text);
    item.type = 'button';
    return item;
  }

  function link(text, href) {
    const item = element('a', text);
    item.href = href;
    item.target = '_blank';
    item.rel = 'noopener noreferrer';
    return item;
  }

  function result([title, artist, genre, year, release], shortlist) {
    const card = element('article');
    card.className = 'song';
    const titleArtist = title + ' ' + artist;
    const search = encodeURIComponent(titleArtist);
    const links = element('div');
    links.className = 'links';
    links.append(
      link('Apple Music search', 'https://music.apple.com/us/search?term=' + search),
      link('Spotify search', 'https://open.spotify.com/search/' + search),
      link('YouTube search', youtubeSearch(titleArtist)),
    );
    if (Number.isInteger(release)) links.append(link('Discogs release details', 'https://www.discogs.com/release/' + release));
    const audius = button('Find free listening options');
    audius.onclick = () => root.imagin8FindFree?.(titleArtist);
    card.append(
      element('strong', title),
      element('div', artist),
      element('p', [genre, year || '', instrumentalLabel.test(title + ' ' + genre) ? 'Instrumental label' : 'Instrumental status unknown'].filter(Boolean).join(' • ')),
      links,
      audius,
      shortlist.button(title, artist),
    );
    return card;
  }

  function renderGenreBrowser(filters, shortlist) {
    const section = element('details');
    section.className = 'catalog-discovery';
    const summary = element('summary', 'Hip Hop & Rap Catalog and Mashup Search');
    const explanation = element('p', 'Search Discogs track listings, browse the original Hip Hop & Rap catalog, or switch to mashups. Discogs genre labels apply to the release.');
    const form = element('form');
    const query = element('input');
    query.type = 'search';
    query.placeholder = 'Song title or artist';
    const queryLabel = element('label', 'Title or artist ');
    queryLabel.append(query);
    const mode = element('select');
    for (const [value, text] of [['discogs', 'Discogs Hip Hop & Rap'], ['hip-hop', 'Original Hip Hop & Rap catalog'], ['mashups', 'Mashups across genres']]) {
      const option = element('option', text);
      option.value = value;
      mode.append(option);
    }
    const modeLabel = element('label', 'Catalog ');
    modeLabel.append(mode);
    const instrumental = element('input');
    instrumental.type = 'checkbox';
    const youth = /^(Mini|Junior)/.test(filters.age);
    instrumental.checked = youth || filters.vocals === 'Instrumental';
    instrumental.disabled = youth;
    const instrumentalLabel = element('label', youth ? ' Instrumental only for Mini and Junior' : ' Instrumental only');
    instrumentalLabel.prepend(instrumental);
    const search = element('button', 'Search catalog');
    search.type = 'submit';
    search.className = 'primary';
    const external = link('Search YouTube', youtubeSearch('hip hop rap'));
    const status = element('p');
    status.setAttribute('role', 'status');
    const list = element('div');
    const more = button('Show 20 more');
    more.hidden = true;
    const discogsCredit = element('p', 'Discogs release and tracklist metadata · CC0. ');
    discogsCredit.append(link('Discogs data export','https://data.discogs.com/'));
    const credit = element('p', 'Catalog labels are metadata clues. Review each recording before using it in class.');
    credit.append(' ', link('Free Music Archive metadata', 'https://github.com/mdeff/fma'), ' · ', link('Wikidata licensing', 'https://www.wikidata.org/wiki/Wikidata:Licensing'));
    form.append(modeLabel, queryLabel, instrumentalLabel, search, ' ', external);
    section.append(summary, explanation, form, status, list, more, discogsCredit, credit);

    let matches = [];
    let offset = 0;
    function appendPage() {
      const page = matches.slice(offset, offset + pageSize);
      list.append(...page.map(row => result(row, shortlist)));
      offset += page.length;
      more.hidden = offset >= matches.length;
      status.textContent = matches.length
        ? offset.toLocaleString() + ' of ' + matches.length.toLocaleString() + ' matches shown.'
        : 'No catalog matches. Try another title or artist, or search YouTube.';
    }

    function updateYouTube() {
      const mashups = mode.value === 'mashups';
      const terms = [query.value.trim(), mashups ? 'mashup' : 'hip hop rap', instrumental.checked ? 'instrumental' : ''].filter(Boolean);
      external.href = youtubeSearch(terms.join(' '));
      external.textContent = mashups ? 'Search YouTube for mashups' : 'Search YouTube for Hip Hop & Rap';
    }

    async function perform(event) {
      event?.preventDefault();
      if (search.disabled) return;
      const options = { query: query.value, mashups: mode.value === 'mashups', instrumental: instrumental.checked };
      const discogs = mode.value === 'discogs';
      if (discogs && !normalized(options.query)) {
        status.textContent = 'Enter the beginning of a song title or artist. One- and two-character terms match exactly.';
        return;
      }
      search.disabled = true;
      more.hidden = true;
      list.replaceChildren();
      status.textContent = 'Searching catalog…';
      try {
        matches = discogs
          ? await searchDiscogs(options.query, options.instrumental)
          : selectRows((await root.loadImagin8ExpandedCatalog()).rows, options);
        offset = 0;
        appendPage();
      } catch {
        status.textContent = 'The catalog is unavailable. Try again or search YouTube.';
      } finally {
        search.disabled = false;
      }
    }

    query.oninput = updateYouTube;
    instrumental.onchange = updateYouTube;
    mode.onchange = updateYouTube;
    form.onsubmit = perform;
    more.onclick = appendPage;
    updateYouTube();
    section.addEventListener('toggle', () => {
      if (!section.open) return;
      discogsManifest().then(data => {
        explanation.textContent = data.total.toLocaleString() + ' distinct Hip Hop and Rap title-and-artist pairs across Discogs and the original genre index. Discogs genre labels apply to the release.';
      }).catch(() => {});
    }, { once: true });
    return section;
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = { selectRows, youtubeSearch, searchDiscogs };
  } else {
    root.renderImagin8GenreBrowser = renderGenreBrowser;
  }
})(typeof globalThis === 'object' ? globalThis : this);
