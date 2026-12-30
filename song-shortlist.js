(function () {
  'use strict';

  const storageKey = 'imagin8.theme-shortlist.v1';
  const views = new WeakMap();
  let picks = [];

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) {
      picks = saved.filter(pick => pick && typeof pick.theme === 'string' &&
        typeof pick.title === 'string' && typeof pick.artist === 'string');
    }
  } catch {}

  const songKey = ({ title, artist }) => window.IMAGIN8Expanded.key(title, artist);

  function make(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function makeButton(label, onClick) {
    const button = make('button', label);
    button.type = 'button';
    button.addEventListener('click', onClick);
    return button;
  }

  window.getImagin8LikedSongs = () => picks.map(({ title, artist, links }) => ({
    title, artist, links: Array.isArray(links) ? links.slice() : [],
  }));

  window.createSongShortlist = function (box, theme) {
    const themeKey = theme.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();
    const section = make('section');
    section.className = 'catalog-discovery';
    section.dataset.themeShortlist = '';
    const heading = make('h4');
    const list = make('ul');
    const empty = make('p', 'Like songs to keep them here while you search again.');
    const notice = make('p');
    notice.setAttribute('role', 'status');
    section.append(heading, empty, list, notice);
    box.append(section);

    const buttons = new WeakMap();
    function refresh() {
      const selected = picks.filter(pick => pick.theme === themeKey);
      heading.textContent = 'Liked songs (' + selected.length + ')';
      empty.hidden = selected.length > 0;
      list.replaceChildren();
      for (const pick of selected) {
        const row = make('li');
        const label = pick.title + ' — ' + pick.artist;
        const link = make('a', label);
        link.href = 'https://music.apple.com/us/search?term=' + encodeURIComponent(pick.title + ' ' + pick.artist);
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        const remove = makeButton('Remove', () => toggle(pick));
        remove.setAttribute('aria-label', 'Remove ' + label + ' from liked songs');
        row.append(link, ' ', remove);
        list.append(row);
      }
      const selectedKeys = new Set(selected.map(songKey));
      for (const button of box.querySelectorAll('[data-like-song]')) {
        const pick = buttons.get(button);
        if (pick) paint(button, pick, selectedKeys.has(songKey(pick)));
      }
    }

    function toggle(pick) {
      const key = songKey(pick);
      const index = picks.findIndex(item => item.theme === themeKey && songKey(item) === key);
      if (index === -1) picks.push({ ...pick, theme: themeKey });
      else picks.splice(index, 1);

      for (const view of document.querySelectorAll('[data-theme-shortlist]')) views.get(view)?.();
      try {
        localStorage.setItem(storageKey, JSON.stringify(picks));
        notice.textContent = index === -1 ? 'Liked ' + pick.title + '.' : 'Removed ' + pick.title + '.';
      } catch {
        notice.textContent = 'Your liked songs are available until you close this page.';
      }
    }

    function paint(button, pick, liked) {
      button.textContent = liked ? '♥ Liked' : '♡ Like';
      button.setAttribute('aria-pressed', String(liked));
      button.setAttribute('aria-label', 'Like ' + pick.title + ' by ' + pick.artist);
    }

    views.set(section, refresh);
    refresh();

    return {
      section,
      button(title, artist, links = []) {
        const pick = { title, artist, links };
        const button = makeButton('', () => toggle(pick));
        button.dataset.likeSong = '';
        buttons.set(button, pick);
        paint(button, pick, picks.some(item => item.theme === themeKey && songKey(item) === songKey(pick)));
        return button;
      },
    };
  };
})();
