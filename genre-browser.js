(function (root) {
  'use strict';

  const hipHopGenre = /hip.hop|\brap\b/i;
  const mashupLabel = /\bmash[\s-]*ups?\b/i;
  const instrumentalLabel = /\binstrumental\b/i;
  const pageSize = 20;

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

  function result([title, artist, genre, year], shortlist) {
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
    const explanation = element('p', 'Browse 8,111 Hip Hop and Rap records by song or artist, or switch to mashups. Listening searches open separately on each service.');
    const form = element('form');
    const query = element('input');
    query.type = 'search';
    query.placeholder = 'Song title or artist';
    const queryLabel = element('label', 'Title or artist ');
    queryLabel.append(query);
    const mode = element('select');
    for (const [value, text] of [['hip-hop', 'Hip Hop & Rap'], ['mashups', 'Mashups across genres']]) {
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
    const credit = element('p', 'Catalog labels are metadata clues. Review each recording before using it in class.');
    credit.append(' ', link('Free Music Archive metadata', 'https://github.com/mdeff/fma'), ' · ', link('Wikidata licensing', 'https://www.wikidata.org/wiki/Wikidata:Licensing'));
    form.append(modeLabel, queryLabel, instrumentalLabel, search, ' ', external);
    section.append(summary, explanation, form, status, list, more, credit);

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
      search.disabled = true;
      more.hidden = true;
      list.replaceChildren();
      status.textContent = 'Searching catalog…';
      try {
        const data = await root.loadImagin8ExpandedCatalog();
        matches = selectRows(data.rows, options);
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
    return section;
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = { selectRows, youtubeSearch };
  } else {
    root.renderImagin8GenreBrowser = renderGenreBrowser;
  }
})(typeof globalThis === 'object' ? globalThis : this);
