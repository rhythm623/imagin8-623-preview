(function () {
  'use strict';

  const base = './million-catalog/';
  const pageSize = 20;
  let manifestPromise;

  function normal(value) {
    return value.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  }

  function bucket(value) {
    return [...value].slice(0, 3).map(char => char.codePointAt(0).toString(16)).join('-');
  }

  function element(tag, text) {
    const result = document.createElement(tag);
    if (text !== undefined) result.textContent = text;
    return result;
  }

  async function loadJSON(path) {
    const response = await fetch(base + path);
    if (!response.ok) throw new Error('Catalog data unavailable');
    if (!path.endsWith('.gz')) return response.json();
    const bytes = await response.arrayBuffer();
    const header = new Uint8Array(bytes, 0, Math.min(2, bytes.byteLength));
    // Some hosts decompress HTTP-encoded assets before handing them to fetch.
    if (header[0] !== 0x1f || header[1] !== 0x8b) {
      return JSON.parse(new TextDecoder().decode(bytes));
    }
    const decoded = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(decoded).json();
  }

  function manifest() {
    if (!manifestPromise) {
      manifestPromise = loadJSON('manifest.json').then(data => {
        if (data.version !== 1 || data.total !== 10_000_000 ||
            data.total !== data.baseline + data.musicBrainz || !Array.isArray(data.shards)) {
          throw new Error('Invalid catalog manifest');
        }
        return { ...data, shards: new Set(data.shards) };
      }).catch(error => {
        manifestPromise = null;
        throw error;
      });
    }
    return manifestPromise;
  }

  function matchingRows(rows, query, filters) {
    const shortQuery = [...query].length < 3;
    const queryMatches = field => shortQuery ? normal(field) === query : normal(field).startsWith(query);
    return rows.filter(([title, artist]) => {
      if (!queryMatches(title) && !queryMatches(artist)) return false;
      const instrumental = /\binstrumental\b/i.test(title);
      if (/^(Mini|Junior)/.test(filters.age) || filters.vocals === 'Instrumental') return instrumental;
      if (filters.vocals === 'Vocals') return !instrumental && /\bvocals?\b/i.test(title);
      return true;
    });
  }

  function resultCard([title, artist, id], shortlist) {
    const card = element('article');
    card.className = 'song';
    const name = element('div', artist);
    name.className = 'artist';
    const links = element('div');
    links.className = 'links';
    const query = encodeURIComponent(title + ' ' + artist);
    for (const [label, href] of [
      ['MusicBrainz metadata', 'https://musicbrainz.org/recording/' + id],
      ['Apple Music search', 'https://music.apple.com/us/search?term=' + query],
      ['Spotify search', 'https://open.spotify.com/search/' + query],
    ]) {
      const link = element('a', label);
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      links.append(link);
    }
    const listen = element('button', 'Find free listening options');
    listen.type = 'button';
    listen.addEventListener('click', () => window.imagin8FindFree?.(title + ' ' + artist));
    card.append(element('strong', title), name, links, listen);
    if (shortlist) card.append(shortlist.button(title, artist));
    return card;
  }

  window.renderMillionCatalog = function (section, filters, shortlist) {
    section.className = 'catalog-discovery';
    const summary = element('p', 'Checking catalog availability…');
    const hint = element('p', 'Search by the beginning of an artist name or song title. One- and two-character searches require an exact name or title. MusicBrainz results have unclassified years and are metadata leads. Review the exact recording before use.');
    const label = element('label', 'Search MusicBrainz by title or artist ');
    const input = element('input');
    input.type = 'search';
    label.append(input);
    const search = element('button', 'Search MusicBrainz');
    const more = element('button', 'Show 20 more');
    search.type = more.type = 'button';
    more.hidden = true;
    const status = element('p');
    status.setAttribute('role', 'status');
    const results = element('div');
    const source = element('a', 'MusicBrainz Canonical Metadata · CC0');
    source.href = 'https://musicbrainz.org/doc/Canonical_MusicBrainz_data';
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    section.append(element('h4', 'MusicBrainz song search'), summary, hint, label, search, status, results, more, element('p'));
    section.lastChild.append(source);

    let rows = [];
    let offset = 0;
    let request = 0;
    let cachedShard;
    let cachedRows = [];
    const eraSupported = !filters.era || ['Any era', 'Unclassified'].includes(filters.era);

    function showSummary(data) {
      summary.textContent = data.total.toLocaleString() + ' unique title and artist pairs across Music Finder, including ' +
        data.musicBrainz.toLocaleString() + ' MusicBrainz additions.';
    }

    function showPage() {
      const page = rows.slice(offset, offset + pageSize);
      results.append(...page.map(row => resultCard(row, shortlist)));
      offset += page.length;
      more.hidden = offset >= rows.length;
      status.textContent = rows.length ? offset.toLocaleString() + ' of ' + rows.length.toLocaleString() +
        ' results shown.' : 'No MusicBrainz matches with these filters.';
    }

    async function performSearch() {
      const current = ++request;
      const query = normal(input.value);
      rows = [];
      offset = 0;
      more.hidden = true;
      results.replaceChildren();
      if (!query) {
        status.textContent = 'Enter a song title or artist.';
        return;
      }
      if (!eraSupported) {
        status.textContent = 'Choose Any era or Unclassified to search MusicBrainz.';
        return;
      }
      status.textContent = 'Searching MusicBrainz metadata…';
      try {
        const data = await manifest();
        const prefix = bucket(query);
        const matches = prefix === cachedShard ? cachedRows :
          data.shards.has(prefix) ? await loadJSON(prefix + '.json.gz') : [];
        if (current !== request || !section.isConnected) return;
        showSummary(data);
        cachedShard = prefix;
        cachedRows = matches;
        rows = matchingRows(matches, query, filters);
        showPage();
      } catch {
        if (current === request) status.textContent = 'MusicBrainz catalog unavailable. Try again when connected.';
      }
    }

    search.onclick = performSearch;
    input.onkeydown = event => {
      if (event.key === 'Enter') {
        event.preventDefault();
        performSearch();
      }
    };
    more.onclick = showPage;
    manifest().then(showSummary).catch(() => {
      summary.textContent = 'MusicBrainz catalog unavailable. The existing Music Finder catalog is available above.';
    });
  };
})();
