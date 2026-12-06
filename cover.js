(() => {
  const cover = document.querySelector('.project-cover');
  const tiles = [...cover.querySelectorAll('.cover-tile')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 700px)');
  const smallSupported = !!document.createElement('video').canPlayType('video/webm; codecs="vp9"');
  const canStream = location.protocol !== 'file:' && typeof ReadableStream !== 'undefined';
  const packs = {"base-posters":[["base-posters-1.bin",[2,6,14,15,21,19,4,23,9,12,8]]],"base-small":[["base-small-1.bin",[6,2,12]],["base-small-2.bin",[4,21,23,15,9,19]],["base-small-3.bin",[14,8]],["base-small-4.bin",[0]]],"base-native":[["base-native-1.bin",[6,2]],["base-native-2.bin",[21,4,12]],["base-native-3.bin",[15,23,19]],["base-native-4.bin",[9,14]],["base-native-5.bin",[8]],["base-native-6.bin",[0]]],"wide-posters":[["wide-posters-1.bin",[5,3,16,1,20,13,7,17,22,18,10,11]]],"wide-small":[["wide-small-1.bin",[20,3,1,5,16]],["wide-small-2.bin",[13,17,11,7,18]],["wide-small-3.bin",[10]],["wide-small-4.bin",[22]]],"wide-native":[["wide-native-1.bin",[20,1]],["wide-native-2.bin",[3,16,13,5]],["wide-native-3.bin",[17,11,7]],["wide-native-4.bin",[18]],["wide-native-5.bin",[10]],["wide-native-6.bin",[22]]]};
  const assets = new Map();
  const running = new Set();
  const finished = new Set();
  let visible = false;

  function smallEnough() {
    const tile = tiles[0];
    return smallSupported && Math.max(tile.clientWidth, tile.clientHeight * 4 / 3) * devicePixelRatio <= 320;
  }

  function originalPath(tile, type) {
    if (type === 'posters') return tile.dataset.poster;
    if (type === 'small' && tile.dataset.small) return tile.dataset.small;
    return tile.dataset.src;
  }

  // Each record contains a tile index, a four-byte length and the intact media file.
  async function streamPack(name, type, indices) {
    const response = await fetch('assets/cover-packs/' + name);
    if (!response.ok || !response.body) throw Error('Cover media unavailable');
    const reader = response.body.getReader();
    let buffer = new Uint8Array(0);
    const expected = new Set(indices);
    for (;;) {
      const {value, done} = await reader.read();
      if (done) break;
      const next = new Uint8Array(buffer.length + value.length);
      next.set(buffer);
      next.set(value, buffer.length);
      buffer = next;
      while (buffer.length >= 5) {
        const index = buffer[0];
        const size = new DataView(buffer.buffer, buffer.byteOffset + 1).getUint32(0);
        if (!expected.has(index) || !size || size > 1024 * 1024) throw Error('Invalid cover record');
        if (buffer.length < size + 5) break;
        const tile = tiles[index];
        const path = originalPath(tile, type);
        const mime = type === 'posters' ? 'image/jpeg' : tile.tagName === 'IMG' ? 'image/avif' : path.endsWith('.webm') ? 'video/webm' : 'video/mp4';
        if (!assets.has(path)) assets.set(path, URL.createObjectURL(new Blob([buffer.subarray(5, 5 + size)], {type: mime})));
        expected.delete(index);
        buffer = buffer.subarray(size + 5);
        sync();
      }
    }
    if (buffer.length || expected.size) throw Error('Incomplete cover media');
  }

  function requestGroup(group, type) {
    const key = group + '-' + type;
    if (running.has(key)) return;
    const next = packs[key].find(([name]) => !finished.has(name));
    if (!next) return;
    const [name, indices] = next;
    running.add(key);
    streamPack(name, type, indices).catch(() => {
      for (const i of indices) {
        const path = originalPath(tiles[i], type);
        if (!assets.has(path)) assets.set(path, path);
      }
    }).finally(() => {
      finished.add(name);
      running.delete(key);
      sync();
    });
  }

  function sync() {
    const animate = visible && !document.hidden && !reduced.matches;
    const type = smallEnough() ? 'small' : 'native';
    if (canStream && visible && !document.hidden) {
      for (const group of narrow.matches ? ['base'] : ['base', 'wide']) {
        requestGroup(group, 'posters');
        if (animate) requestGroup(group, type);
      }
    }
    for (const tile of tiles) {
      const shown = !narrow.matches || !tile.classList.contains('cover-wide');
      const path = originalPath(tile, type);
      const media = canStream ? assets.get(path) : path;
      if (tile.tagName === 'IMG') {
        const url = animate && media ? media : tile.dataset.still;
        if (tile.getAttribute('src') !== url) tile.src = url;
        continue;
      }
      if (shown && !tile.poster) {
        const poster = canStream ? assets.get(tile.dataset.poster) : tile.dataset.poster;
        if (poster) tile.poster = poster;
      }
      if (!animate || !shown) {
        if (!tile.paused) tile.pause();
      } else if (media) {
        const playable = tile.dataset.failed === path ? tile.dataset.src : media;
        if (tile.getAttribute('src') !== playable) tile.src = playable;
        if (tile.paused) tile.play().catch(() => {});
      }
    }
  }
  for (const tile of tiles.filter(tile => tile.tagName === 'VIDEO')) {
    tile.addEventListener('error', () => {
      const path = originalPath(tile, smallEnough() ? 'small' : 'native');
      if (tile.dataset.failed === path) return;
      tile.dataset.failed = path;
      tile.src = tile.dataset.src;
      if (visible && !document.hidden && !reduced.matches) tile.play().catch(() => {});
    });
  }
  reduced.addEventListener('change', sync);
  narrow.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  new ResizeObserver(sync).observe(cover);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(cover);
  sync();
})();
