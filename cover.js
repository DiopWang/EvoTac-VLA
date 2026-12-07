(() => {
  const wall = document.querySelector('.cover-scenes');
  const video = wall.querySelector('video');
  const poster = wall.querySelector('img');
  const canvas = wall.querySelector('canvas');
  const context = canvas.getContext('2d', {alpha: false});
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 700px)');
  // Same source order and crop anchors as the individual trial tiles.
  const mobileCells = [0, 2, 4, 6, 8, 9, 12, 14, 15, 19, 21, 23];
  const anchors = new Map([[0,[.68,.60]], [17,[.68,.60]], [4,[1,.57]], [6,[.60,.58]], [15,[.78,.62]]]);
  let inView = false;
  let layout;
  let frame = null;

  function paint(source) {
    if (!context) return;
    const small = narrow.matches;
    const cols = small ? 2 : 6;
    const rows = small ? 6 : 4;
    const sw = source === video ? video.videoWidth : poster.naturalWidth;
    const sh = source === video ? video.videoHeight : poster.naturalHeight;
    if (!sw || !sh || (sw > sh) === small) return;
    const w = wall.clientWidth, h = wall.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.round(w * ratio), ch = Math.round(h * ratio);
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    context.setTransform(cw / w, 0, 0, ch / h, 0, 0);
    context.fillStyle = '#0b2035';
    context.fillRect(0, 0, w, h);
    const gap = 3, dw = (w - gap * (cols - 1)) / cols, dh = (h - gap * (rows - 1)) / rows;
    const tw = sw / cols, th = sh / rows;
    const scale = Math.max(dw / tw, dh / th);
    const cropW = dw / scale, cropH = dh / scale;
    for (let i = 0; i < cols * rows; i++) {
      const col = i % cols, row = Math.floor(i / cols);
      const [x,y] = anchors.get(small ? mobileCells[i] : i) || [.5,.5];
      context.drawImage(source, col * tw + (tw - cropW) * x, row * th + (th - cropH) * y,
        cropW, cropH, col * (dw + gap), row * (dh + gap), dw, dh);
    }
    canvas.hidden = false;
  }

  function cancelFrame() {
    if (frame === null) return;
    if (video.cancelVideoFrameCallback) video.cancelVideoFrameCallback(frame);
    else cancelAnimationFrame(frame);
    frame = null;
  }

  function drawNext() {
    frame = null;
    if (video.paused || !inView || document.hidden || reduced.matches) return;
    if (video.readyState >= 2) paint(video);
    frame = video.requestVideoFrameCallback ? video.requestVideoFrameCallback(drawNext) : requestAnimationFrame(drawNext);
  }

  function loadMovie() {
    video.src = 'assets/cover-wall/' + layout + '.mp4';
  }

  function sync() {
    const next = narrow.matches ? 'mobile' : 'desktop';
    if (layout !== next) {
      layout = next;
      cancelFrame();
      video.pause();
      video.removeAttribute('src');
      video.load();
      canvas.hidden = true;
    }
    if (!inView || document.hidden || reduced.matches) {
      video.pause();
      cancelFrame();
      if (reduced.matches) paint(poster);
      return;
    }
    if (!video.hasAttribute('src')) loadMovie();
    if (video.paused) video.play().catch(() => {});
  }

  video.addEventListener('playing', () => { cancelFrame(); drawNext(); });
  video.addEventListener('pause', cancelFrame);
  video.addEventListener('error', () => { cancelFrame(); paint(poster); });
  poster.addEventListener('load', () => { if (video.readyState < 2 || reduced.matches) paint(poster); });
  new ResizeObserver(() => {
    paint(video.readyState >= 2 && !reduced.matches ? video : poster);
  }).observe(wall);
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); }).observe(wall);
  narrow.addEventListener('change', sync);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
})();
