(function (root) {
  'use strict';

  const providers = new Map([
    ['music.apple.com','Apple Music'], ['open.spotify.com','Spotify'],
    ['audius.co','Audius'], ['www.audius.co','Audius'],
    ['youtube.com','YouTube'], ['www.youtube.com','YouTube'],
    ['m.youtube.com','YouTube'], ['youtu.be','YouTube'], ['music.youtube.com','YouTube Music'],
    ['soundcloud.com','SoundCloud'], ['www.soundcloud.com','SoundCloud'],
  ]);

  function sourceLink(value) {
    try {
      const url = new URL(value);
      const service = providers.get(url.hostname);
      if (service && url.protocol === 'https:' && !url.username && !url.password && !url.port) {
        return { url: url.href, service };
      }
    } catch {}
    return null;
  }

  const newId = () => root.crypto.randomUUID();

  function fromLike(song) {
    const query = encodeURIComponent(song.title + ' ' + song.artist);
    const origins = (Array.isArray(song.links) ? song.links : []).map(sourceLink).filter(Boolean);
    return {
      id: newId(), kind: 'link', title: song.title, artist: song.artist,
      likeKey: root.IMAGIN8Expanded.key(song.title, song.artist),
      sources: origins.length ? origins : [
        { url: 'https://music.apple.com/us/search?term=' + query, service: 'Apple Music', search: true },
        { url: 'https://open.spotify.com/search/' + query, service: 'Spotify', search: true },
      ],
    };
  }

  let dbPromise;
  function database() {
    if (!dbPromise) dbPromise = new Promise((resolve, reject) => {
      const request = root.indexedDB.open('imagin8-my-music', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('playlists', {keyPath:'id'});
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error('Close any older IMAGIN8 tabs, then try again.'));
    }).catch(error => { dbPromise = null; throw error; });
    return dbPromise;
  }

  async function playlistStore(mode, operation) {
    const db = await database();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('playlists', mode);
      let result;
      transaction.oncomplete = () => resolve(result);
      transaction.onabort = () => reject(transaction.error || new Error('Playlist storage was interrupted.'));
      operation(transaction.objectStore('playlists'), value => { result = value; });
    });
  }

  function readPlaylists() {
    return playlistStore('readonly', (store, set) => {
      const request = store.getAll();
      request.onsuccess = () => set(request.result);
    });
  }

  function editPlaylist(id, edit) {
    return playlistStore('readwrite', store => {
      const request = store.get(id);
      request.onsuccess = () => {
        if (request.result) store.put(edit(request.result));
      };
    });
  }

  function node(tag, text) {
    const item = document.createElement(tag);
    if (text !== undefined) item.textContent = text;
    return item;
  }

  function button(text, onClick) {
    const item = node('button', text);
    item.type = 'button';
    item.onclick = onClick;
    return item;
  }

  function label(text, input) {
    const item = node('label', text);
    item.append(input);
    return item;
  }

  function anchor(text, href) {
    const item = node('a', text);
    item.href = href;
    item.target = '_blank';
    item.rel = 'noopener noreferrer';
    return item;
  }

  function mount() {
    const panel = document.querySelector('#my-music .panel');
    if (!panel) return;

    const name = node('input');
    name.maxLength = 80;
    const create = node('form');
    const createButton = node('button', 'Create playlist');
    createButton.type = 'submit';
    create.append(label('Playlist name ', name), createButton);
    const select = node('select');
    const controls = node('div');
    select.hidden = true;
    controls.hidden = true;
    const status = node('p');
    status.setAttribute('role','status');

    const audio = node('audio');
    audio.controls = true;
    audio.preload = 'metadata';
    audio.style.width = '100%';
    const playing = node('p','Choose a file below to play it here.');
    playing.setAttribute('aria-live','polite');
    const player = node('section');
    player.className = 'catalog-discovery';

    const tracks = node('ol');
    const file = node('input');
    file.type = 'file';
    file.accept = 'audio/*,.mp3,.m4a,.aac,.wav,.aif,.aiff,.flac,.ogg,.opus,.caf,.alac';
    file.multiple = true;

    const likeDetails = node('details');
    const likeList = node('div');
    const addLikes = button('Add selected songs', addSelectedLikes);
    likeDetails.append(node('summary','Add from Liked Songs'), likeList, addLikes);

    const linkForm = node('form');
    const linkTitle = node('input');
    linkTitle.maxLength = 150;
    linkTitle.required = true;
    const linkURL = node('input');
    linkURL.type = 'url';
    linkURL.required = true;
    const linkSubmit = node('button','Add service link');
    linkSubmit.type = 'submit';
    linkForm.append(label('Song name ',linkTitle), label('Original service link ',linkURL), linkSubmit);
    const linkDetails = node('details');
    linkDetails.append(node('summary','Add a linked song'), linkForm);

    const next = button('Next file', () => nextFile());
    player.append(node('h3','File player'),playing,audio,next);
    controls.append(label('Add audio from Files ',file),likeDetails,linkDetails,player,node('h3','Playlist tracks'),tracks);
    panel.append(node('p','Play audio from Files here. Linked songs open on their original service in a new tab. Playlists and audio are saved in this browser on this device.'),create,label('Playlist ',select),status,controls);

    let playlists = [];
    let activeId;
    let currentId;
    let objectURL;
    let busy = false;
    const active = () => playlists.find(list => list.id === activeId);

    function releaseAudio() {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      if (objectURL) URL.revokeObjectURL(objectURL);
      objectURL = undefined;
      currentId = undefined;
      playing.textContent = 'Choose a file below to play it here.';
    }

    function play(track) {
      if (track.id !== currentId) {
        releaseAudio();
        currentId = track.id;
        objectURL = URL.createObjectURL(track.audio);
        audio.src = objectURL;
        playing.textContent = 'Now playing: ' + track.title;
      }
      audio.play().catch(() => {
        playing.textContent = track.title + ' · Tap Play to start, or try another file if this format is unsupported.';
      });
    }

    function nextFile() {
      const songs = active()?.tracks || [];
      const index = songs.findIndex(track => track.id === currentId);
      const nextTrack = songs.slice(index + 1).find(track => track.kind === 'file');
      if (nextTrack) play(nextTrack);
      else if (currentId) playing.textContent = 'End of saved audio files.';
    }

    audio.onended = nextFile;
    audio.onerror = () => {
      if (currentId) playing.textContent = 'This audio file couldn’t be played by your browser.';
    };

    function renderLikes() {
      const selected = new Set(active()?.tracks.map(track => track.likeKey));
      const seen = new Set();
      likeList.replaceChildren();
      for (const song of root.getImagin8LikedSongs?.() || []) {
        const key = root.IMAGIN8Expanded.key(song.title, song.artist);
        if (seen.has(key)) continue;
        seen.add(key);
        const checkbox = node('input');
        checkbox.type = 'checkbox';
        checkbox.disabled = selected.has(key);
        checkbox.song = song;
        const row = node('div');
        const item = node('label');
        item.append(checkbox, ' ' + song.title + ' — ' + song.artist + (checkbox.disabled ? ' · Added' : ''));
        row.append(item);
        likeList.append(row);
      }
      if (!seen.size) likeList.append(node('p','Like a song in Music Finder to add it here.'));
      addLikes.disabled = !seen.size;
    }

    function render() {
      select.replaceChildren();
      select.hidden = !playlists.length;
      for (const playlist of playlists) {
        const option = node('option', playlist.name);
        option.value = playlist.id;
        select.append(option);
      }
      const playlist = active();
      select.value = activeId || '';
      controls.hidden = !playlist;
      tracks.replaceChildren();
      if (!playlist) return;
      if (currentId && !playlist.tracks.some(track => track.id === currentId)) releaseAudio();
      next.disabled = !playlist.tracks.some(track => track.kind === 'file');

      for (const [index, track] of playlist.tracks.entries()) {
        const item = node('li');
        item.className = 'song';
        item.append(node('strong',track.title),node('p',track.artist || (track.kind === 'file' ? 'Audio from Files' : 'Linked song')));
        const actions = node('div');
        actions.className = 'links';
        if (track.kind === 'file') actions.append(button('Play file', () => play(track)));
        else for (const source of track.sources) {
          const verified = sourceLink(source.url);
          if (verified) actions.append(anchor((source.search ? 'Search ' : 'Open on ') + verified.service, verified.url));
        }
        const up = button('Move up', () => move(track.id, -1));
        const down = button('Move down', () => move(track.id, 1));
        up.disabled = index === 0;
        down.disabled = index === playlist.tracks.length - 1;
        actions.append(up, down, button('Remove', () =>
          change(list => ({...list, tracks:list.tracks.filter(song => song.id !== track.id)}), 'Removed from the playlist.')));
        item.append(actions);
        tracks.append(item);
      }
      if (!playlist.tracks.length) tracks.append(node('li','Add liked songs, a service link, or audio from Files.'));
      renderLikes();
    }

    async function reload() {
      playlists = (await readPlaylists()).sort((a,b) => a.createdAt - b.createdAt);
      if (!active()) activeId = playlists[0]?.id;
      render();
    }

    async function save(operation, success) {
      if (busy) return;
      busy = true;
      try {
        await operation();
        await reload();
        status.textContent = success;
      } catch {
        status.textContent = 'Couldn’t save on this device. Check available Safari storage and try again.';
      } finally { busy = false; }
    }

    function change(edit, success) {
      const id = activeId;
      if (id) return save(() => editPlaylist(id, edit), success);
    }

    function addSelectedLikes() {
      const checked = [...likeList.querySelectorAll('input:checked:not(:disabled)')];
      if (!checked.length) { status.textContent = 'Select one or more liked songs first.'; return; }
      const newTracks = checked.map(input => fromLike(input.song));
      return change(list => ({
        ...list, tracks:[...list.tracks, ...newTracks.filter(track => !list.tracks.some(saved => saved.likeKey === track.likeKey))],
      }), 'Selected songs added to the playlist.');
    }

    function move(id, step) {
      return change(list => {
        const songs = list.tracks.slice();
        const index = songs.findIndex(track => track.id === id);
        const target = index + step;
        if (index >= 0 && target >= 0 && target < songs.length) [songs[index],songs[target]] = [songs[target],songs[index]];
        return {...list, tracks:songs};
      }, 'Playlist order saved.');
    }

    create.onsubmit = event => {
      event.preventDefault();
      const title = name.value.trim();
      if (!title) { status.textContent = 'Enter a playlist name.'; return; }
      return save(async () => {
        const id = newId();
        await playlistStore('readwrite', store => store.add({id, name:title, createdAt:Date.now(), tracks:[]}));
        activeId = id;
        name.value = '';
        releaseAudio();
      }, 'Playlist created.');
    };
    select.onchange = () => { releaseAudio(); activeId = select.value; render(); };

    file.onchange = () => {
      const files = [...file.files];
      file.value = '';
      if (!files.length) return;
      if (files.some(item => !item.size || (!item.type.startsWith('audio/') &&
          !/\.(mp3|m4a|aac|wav|aiff?|flac|ogg|opus|caf|alac)$/i.test(item.name)))) {
        status.textContent = 'Choose a supported audio file, such as MP3, M4A or WAV.';
        return;
      }
      const added = files.map(item => ({id:newId(),kind:'file',title:item.name,audio:item}));
      return change(list => ({...list, tracks:[...list.tracks,...added]}), 'Audio saved to this device.');
    };

    linkForm.onsubmit = event => {
      event.preventDefault();
      const source = sourceLink(linkURL.value.trim());
      const title = linkTitle.value.trim();
      if (!title || !source) {
        status.textContent = 'Enter a song name and an HTTPS link from Apple Music, Spotify, Audius, YouTube, or SoundCloud.';
        return;
      }
      const track = {id:newId(),kind:'link',title,sources:[source]};
      return change(list => ({
        ...list, tracks: list.tracks.some(saved => saved.sources?.some(link => link.url === source.url))
          ? list.tracks : [...list.tracks, track],
      }), 'Service link saved.');
    };

    root.loadImagin8MyMusic = () => reload().catch(() => {
      controls.hidden = true;
      status.textContent = 'My Music storage is unavailable in this browser.';
    });
    root.pauseImagin8MyMusic = () => audio.pause();
  }

  if (typeof module === 'object' && module.exports) module.exports = { sourceLink, fromLike };
  if (root.document) mount();
})(typeof globalThis === 'object' ? globalThis : this);
