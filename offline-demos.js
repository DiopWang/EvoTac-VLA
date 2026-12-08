(() => {
const tasks = [
  {
    "id": "pull-out-key",
    "label": "Pull-out Key",
    "benchmark": "univtac",
    "clips": [
      {
        "seed": "1000000",
        "src": "assets/demos/univtac/pull-out-key/run-1000000.mp4",
        "poster": "assets/demos/univtac/pull-out-key/run-1000000.jpg",
        "duration": 13.4,
        "width": 1014,
        "height": 320
      },
      {
        "seed": "1000003",
        "src": "assets/demos/univtac/pull-out-key/run-1000003.mp4",
        "poster": "assets/demos/univtac/pull-out-key/run-1000003.jpg",
        "duration": 15.5,
        "width": 1014,
        "height": 320
      }
    ]
  },
  {
    "id": "insert-hole",
    "label": "Insert Hole",
    "benchmark": "univtac",
    "clips": [
      {
        "seed": "1000000",
        "src": "assets/demos/univtac/insert-hole/run-1000000.mp4",
        "poster": "assets/demos/univtac/insert-hole/run-1000000.jpg",
        "duration": 15.7,
        "width": 1014,
        "height": 320
      },
      {
        "seed": "1000002",
        "src": "assets/demos/univtac/insert-hole/run-1000002.mp4",
        "poster": "assets/demos/univtac/insert-hole/run-1000002.jpg",
        "duration": 17.6,
        "width": 1014,
        "height": 320
      }
    ]
  },
  {
    "id": "insert-tube",
    "label": "Insert Tube",
    "benchmark": "univtac",
    "clips": [
      {
        "seed": "1000000",
        "src": "assets/demos/univtac/insert-tube/run-1000000.mp4",
        "poster": "assets/demos/univtac/insert-tube/run-1000000.jpg",
        "duration": 20.1,
        "width": 1014,
        "height": 320
      },
      {
        "seed": "1000001",
        "src": "assets/demos/univtac/insert-tube/run-1000001.mp4",
        "poster": "assets/demos/univtac/insert-tube/run-1000001.jpg",
        "duration": 12.7,
        "width": 1014,
        "height": 320
      }
    ]
  },
  {
    "id": "lift-bottle",
    "label": "Lift Bottle",
    "benchmark": "univtac",
    "clips": [
      {
        "seed": "1000000",
        "src": "assets/demos/univtac/lift-bottle/run-1000000-2x.mp4",
        "poster": "assets/demos/univtac/lift-bottle/run-1000000.jpg",
        "duration": 16.7,
        "width": 1014,
        "height": 320
      },
      {
        "seed": "1000001",
        "src": "assets/demos/univtac/lift-bottle/run-1000001-2x.mp4",
        "poster": "assets/demos/univtac/lift-bottle/run-1000001.jpg",
        "duration": 17.3,
        "width": 1014,
        "height": 320
      }
    ]
  },
  {
    "id": "lift-can",
    "label": "Lift Can",
    "benchmark": "univtac",
    "clips": [
      {
        "seed": "1000000",
        "src": "assets/demos/univtac/lift-can/run-1000000.mp4",
        "poster": "assets/demos/univtac/lift-can/run-1000000.jpg",
        "duration": 16.5,
        "width": 1014,
        "height": 320
      },
      {
        "seed": "1000002",
        "src": "assets/demos/univtac/lift-can/run-1000002.mp4",
        "poster": "assets/demos/univtac/lift-can/run-1000002.jpg",
        "duration": 28.9,
        "width": 1014,
        "height": 320
      }
    ]
  },
  {
    "id": "put-bottle-in-shelf",
    "label": "Put Bottle in Shelf",
    "benchmark": "univtac",
    "clips": [
      {
        "seed": "1000000",
        "src": "assets/demos/univtac/put-bottle-in-shelf/run-1000000.mp4",
        "poster": "assets/demos/univtac/put-bottle-in-shelf/run-1000000.jpg",
        "duration": 25.9,
        "width": 1014,
        "height": 320
      },
      {
        "seed": "1000001",
        "src": "assets/demos/univtac/put-bottle-in-shelf/run-1000001.mp4",
        "poster": "assets/demos/univtac/put-bottle-in-shelf/run-1000001.jpg",
        "duration": 25.3,
        "width": 1014,
        "height": 320
      }
    ]
  },
  {
    "id": "weight-classify",
    "label": "Weight Classification",
    "benchmark": "openvitac",
    "clips": [
      {
        "seed": "10001",
        "src": "assets/demos/openvitac/weight-classify/run-10001.mp4",
        "poster": "assets/demos/openvitac/weight-classify/run-10001.jpg",
        "duration": 10.2,
        "width": 960,
        "height": 320
      },
      {
        "seed": "10008",
        "src": "assets/demos/openvitac/weight-classify/run-10008.mp4",
        "poster": "assets/demos/openvitac/weight-classify/run-10008.jpg",
        "duration": 10.8,
        "width": 960,
        "height": 320
      }
    ]
  },
  {
    "id": "hardness-classify",
    "label": "Hardness Classification",
    "benchmark": "openvitac",
    "clips": [
      {
        "seed": "10000",
        "src": "assets/demos/openvitac/hardness-classify/run-10000.mp4",
        "poster": "assets/demos/openvitac/hardness-classify/run-10000.jpg",
        "duration": 10.5,
        "width": 960,
        "height": 320
      },
      {
        "seed": "10001",
        "src": "assets/demos/openvitac/hardness-classify/run-10001.mp4",
        "poster": "assets/demos/openvitac/hardness-classify/run-10001.jpg",
        "duration": 9.7,
        "width": 960,
        "height": 320
      }
    ]
  },
  {
    "id": "roughness-classify",
    "label": "Roughness Classification",
    "benchmark": "openvitac",
    "clips": [
      {
        "seed": "10000",
        "src": "assets/demos/openvitac/roughness-classify/run-10000.mp4",
        "poster": "assets/demos/openvitac/roughness-classify/run-10000.jpg",
        "duration": 10.3,
        "width": 960,
        "height": 320
      },
      {
        "seed": "10001",
        "src": "assets/demos/openvitac/roughness-classify/run-10001.mp4",
        "poster": "assets/demos/openvitac/roughness-classify/run-10001.jpg",
        "duration": 9.9,
        "width": 960,
        "height": 320
      }
    ]
  },
  {
    "id": "gear-assembly",
    "label": "Gear Assembly",
    "benchmark": "openvitac",
    "clips": [
      {
        "seed": "10000",
        "src": "assets/demos/openvitac/gear-assembly/run-10000.mp4",
        "poster": "assets/demos/openvitac/gear-assembly/run-10000.jpg",
        "duration": 23.2,
        "width": 960,
        "height": 320
      },
      {
        "seed": "10002",
        "src": "assets/demos/openvitac/gear-assembly/run-10002.mp4",
        "poster": "assets/demos/openvitac/gear-assembly/run-10002.jpg",
        "duration": 23.7,
        "width": 960,
        "height": 320
      }
    ]
  },
  {
    "id": "pull-drawer",
    "label": "Pull Drawer",
    "benchmark": "openvitac",
    "clips": [
      {
        "seed": "10000",
        "src": "assets/demos/openvitac/pull-drawer/run-10000.mp4",
        "poster": "assets/demos/openvitac/pull-drawer/run-10000.jpg",
        "duration": 17.6,
        "width": 960,
        "height": 320
      },
      {
        "seed": "10001",
        "src": "assets/demos/openvitac/pull-drawer/run-10001.mp4",
        "poster": "assets/demos/openvitac/pull-drawer/run-10001.jpg",
        "duration": 17.2,
        "width": 960,
        "height": 320
      }
    ]
  },
  {
    "id": "insert-usb",
    "label": "Insert USB",
    "benchmark": "openvitac",
    "clips": [
      {
        "seed": "10004",
        "src": "assets/demos/openvitac/insert-usb/run-10004.mp4",
        "poster": "assets/demos/openvitac/insert-usb/run-10004.jpg",
        "duration": 18.0,
        "width": 960,
        "height": 320
      },
      {
        "seed": "10006",
        "src": "assets/demos/openvitac/insert-usb/run-10006.mp4",
        "poster": "assets/demos/openvitac/insert-usb/run-10006.jpg",
        "duration": 22.0,
        "width": 960,
        "height": 320
      }
    ]
  },
  {
    "id": "insert-block-v1",
    "label": "Insert Block v1",
    "benchmark": "openvitac",
    "clips": [
      {
        "seed": "10006",
        "src": "assets/demos/openvitac/insert-block-v1/run-10006.mp4",
        "poster": "assets/demos/openvitac/insert-block-v1/run-10006.jpg",
        "duration": 19.1,
        "width": 960,
        "height": 320
      },
      {
        "seed": "10069",
        "src": "assets/demos/openvitac/insert-block-v1/run-10069.mp4",
        "poster": "assets/demos/openvitac/insert-block-v1/run-10069.jpg",
        "duration": 21.8,
        "width": 960,
        "height": 320
      }
    ]
  },
  {
    "id": "insert-block-v2",
    "label": "Insert Block v2",
    "benchmark": "openvitac",
    "clips": [
      {
        "seed": "10002",
        "src": "assets/demos/openvitac/insert-block-v2/run-10002.mp4",
        "poster": "assets/demos/openvitac/insert-block-v2/run-10002.jpg",
        "duration": 26.2,
        "width": 960,
        "height": 320
      },
      {
        "seed": "10017",
        "src": "assets/demos/openvitac/insert-block-v2/run-10017.mp4",
        "poster": "assets/demos/openvitac/insert-block-v2/run-10017.jpg",
        "duration": 25.1,
        "width": 960,
        "height": 320
      }
    ]
  }
];

const robotTasks = [
  {
    "id": "grasp-chip",
    "label": "Grasp Chip",
    "clips": [
      {
        "src": "assets/demos/real-world/grasp-chip/trial-3.mp4?v=70",
        "poster": "assets/demos/real-world/grasp-chip/trial-3.jpg?v=70",
        "duration": 12.9,
        "width": 912,
        "height": 684
      },
      {
        "src": "assets/demos/real-world/grasp-chip/trial-2.mp4?v=70",
        "poster": "assets/demos/real-world/grasp-chip/trial-2.jpg?v=70",
        "duration": 12.9,
        "width": 912,
        "height": 684
      },
      {
        "src": "assets/demos/real-world/grasp-chip/trial-1.mp4?v=70",
        "poster": "assets/demos/real-world/grasp-chip/trial-1.jpg?v=70",
        "duration": 11.2,
        "width": 912,
        "height": 684
      }
    ]
  },
  {
    "id": "insert-tube",
    "label": "Insert Tube",
    "clips": [
      {
        "src": "assets/demos/real-world/insert-tube/trial-1.mp4?v=20",
        "poster": "assets/demos/real-world/insert-tube/trial-1.jpg?v=20",
        "duration": 10.5,
        "width": 896,
        "height": 672
      },
      {
        "src": "assets/demos/real-world/insert-tube/trial-2.mp4?v=20",
        "poster": "assets/demos/real-world/insert-tube/trial-2.jpg?v=20",
        "duration": 10.7,
        "width": 896,
        "height": 672
      },
      {
        "src": "assets/demos/real-world/insert-tube/trial-3.mp4?v=20",
        "poster": "assets/demos/real-world/insert-tube/trial-3.jpg?v=20",
        "duration": 9.5,
        "width": 896,
        "height": 672
      }
    ]
  },
  {
    "id": "toaster-button",
    "label": "Toaster Button",
    "clips": [
      {
        "src": "assets/demos/real-world/toaster-button/trial-1.mp4?v=20",
        "poster": "assets/demos/real-world/toaster-button/trial-1.jpg?v=20",
        "duration": 12.1,
        "width": 928,
        "height": 696
      },
      {
        "src": "assets/demos/real-world/toaster-button/trial-2.mp4?v=20",
        "poster": "assets/demos/real-world/toaster-button/trial-2.jpg?v=20",
        "duration": 14.3,
        "width": 928,
        "height": 696
      },
      {
        "src": "assets/demos/real-world/toaster-button/trial-3.mp4?v=20",
        "poster": "assets/demos/real-world/toaster-button/trial-3.jpg?v=20",
        "duration": 16.0,
        "width": 928,
        "height": 696
      }
    ]
  },
  {
    "id": "wipe-board",
    "label": "Wipe Board",
    "clips": [
      {
        "src": "assets/demos/real-world/wipe-board/trial-1-continuous.avif",
        "poster": "assets/demos/real-world/wipe-board/trial-1-continuous.jpg",
        "duration": 22.75,
        "width": 896,
        "height": 672
      },
      {
        "src": "assets/demos/real-world/wipe-board/trial-2.mp4?v=20",
        "poster": "assets/demos/real-world/wipe-board/trial-2.jpg?v=20",
        "duration": 18.1,
        "width": 960,
        "height": 720
      },
      {
        "src": "assets/demos/real-world/wipe-board/trial-3-16s.mp4",
        "poster": "assets/demos/real-world/wipe-board/trial-3-16s.jpg",
        "duration": 16.0,
        "width": 960,
        "height": 720
      }
    ]
  },
  {
    "id": "lift-bottle",
    "label": "Lift Bottle",
    "clips": [
      {
        "src": "assets/demos/real-world/lift-bottle/trial-1-3x.mp4?v=84",
        "poster": "assets/demos/real-world/lift-bottle/trial-1.jpg?v=84",
        "duration": 12.8,
        "width": 960,
        "height": 600
      },
      {
        "src": "assets/demos/real-world/lift-bottle/trial-2-3x.mp4?v=84",
        "poster": "assets/demos/real-world/lift-bottle/trial-2.jpg?v=84",
        "duration": 10.3,
        "width": 960,
        "height": 600
      },
      {
        "src": "assets/demos/real-world/lift-bottle/trial-3-3x.mp4?v=84",
        "poster": "assets/demos/real-world/lift-bottle/trial-3.jpg?v=84",
        "duration": 9.6,
        "width": 960,
        "height": 600
      }
    ]
  }
];

const gallery = document.getElementById('real-world-demos');
const frame = gallery.querySelector('.demo-frame');
const still = frame.querySelector('.demo-still');
const original = gallery.querySelector('#demo-original');
const motionButton = gallery.querySelector('#demo-motion');
const speedButtons = [...gallery.querySelectorAll('[data-demo-speed]')];
const playerTitle = gallery.querySelector('#demo-player-title');
const taskList = gallery.querySelector('#demo-tasks');
const runList = gallery.querySelector('.demo-runs');
const benchmarkButtons = [...gallery.querySelectorAll('[data-demo-benchmark]')];
const status = gallery.querySelector('#demo-status');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

const groups = {
  'real-world': robotTasks,
  univtac: tasks.filter(task => task.benchmark === 'univtac'),
  openvitac: tasks.filter(task => task.benchmark === 'openvitac')
};
const pullOutKey = groups.univtac.find(task => task.id === 'pull-out-key');
const selectedTasks = {
  'real-world': robotTasks[0],
  univtac: pullOutKey,
  openvitac: groups.openvitac[0]
};

let benchmark;
let task;
let run;
let speed = 1;
let motion = !motionPreference.matches;
let visible = false;
let loopImage;
let activeMedia;

// AVIF sequences store their playback clocks in the movie and media headers.
// Changing both timescales leaves every compressed frame and its order intact.
function doubleSpeedBlob(buffer) {
  const view = new DataView(buffer);
  const clockOffsets = [];
  function readBoxes(start, end) {
    for (let pos = start; pos < end;) {
      const size = view.getUint32(pos);
      const type = String.fromCharCode(...new Uint8Array(buffer, pos + 4, 4));
      if (size < 8 || pos + size > end) throw new Error('Invalid animation box');
      if (type === 'moov' || type === 'trak' || type === 'mdia') {
        readBoxes(pos + 8, pos + size);
      } else if (type === 'mvhd' || type === 'mdhd') {
        clockOffsets.push(pos + (view.getUint8(pos + 8) === 1 ? 28 : 20));
      }
      pos += size;
    }
  }
  readBoxes(0, buffer.byteLength);
  if (clockOffsets.length < 2) throw new Error('Missing animation timing');
  const headerSize = Math.max(...clockOffsets) + 4;
  const header = new DataView(buffer.slice(0, headerSize));
  for (const offset of clockOffsets) header.setUint32(offset, view.getUint32(offset) * 2);
  return new Blob([header, new Uint8Array(buffer, headerSize)], {type: 'image/avif'});
}

async function readAnimation(source, signal) {
  if (gallery.hasAttribute('data-portable-animations')) {
    // A classic script can load a local asset when file URLs disallow fetch.
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = source.split('?')[0] + '.js';
      script.accept = encoded => resolve(Uint8Array.from(atob(encoded), c => c.charCodeAt(0)).buffer);
      script.onload = () => script.remove();
      script.onerror = () => { script.remove(); reject(new Error('Animation unavailable')); };
      document.head.append(script);
    });
  }
  const response = await fetch(source, {signal});
  if (!response.ok) throw new Error('Animation unavailable');
  return response.arrayBuffer();
}

function releaseMedia() {
  if (!activeMedia) return;
  activeMedia.controller.abort();
  for (const url of activeMedia.urls.values()) URL.revokeObjectURL(url);
  activeMedia = null;
}

async function animationURL(clip, rate) {
  const source = clip.src.replace(/\.mp4(?=\?|$)/, '.avif');
  if (activeMedia?.source !== source) {
    releaseMedia();
    const controller = new AbortController();
    activeMedia = {source, clip, controller, bytes: readAnimation(source, controller.signal), urls: new Map()};
  }
  const media = activeMedia;
  const bytes = await media.bytes;
  if (media !== activeMedia) throw new Error('Trial changed');
  if (!media.urls.has(rate)) {
    const blob = rate === 1 ? new Blob([bytes], {type: 'image/avif'}) : doubleSpeedBlob(bytes);
    media.urls.set(rate, URL.createObjectURL(blob));
  }
  return media.urls.get(rate);
}

async function syncLoop() {
  const clip = task.clips[run];
  motionButton.textContent = motion ? 'Show still' : 'Play loop';
  const shouldPlay = visible && motion && !document.hidden;
  if (clip.src.endsWith('.avif')) original.href = activeMedia?.urls.get(speed) || clip.src;
  if (shouldPlay && loopImage?.dataset.clip === clip.src && Number(loopImage.dataset.speed) === speed) return;
  loopImage?.remove();
  loopImage = null;
  if (!shouldPlay) return;

  const image = new Image();
  loopImage = image;
  image.className = 'demo-loop';
  image.dataset.clip = clip.src;
  image.dataset.speed = speed;
  image.alt = '';
  image.onload = () => { if (loopImage === image) frame.append(image); };
  function failed() {
    if (loopImage !== image) return;
    releaseMedia();
    status.textContent = 'The animation could not load. Select Play loop to retry.';
    motion = false;
    syncLoop();
  }
  image.onerror = failed;
  try {
    const url = await animationURL(clip, speed);
    if (loopImage !== image) return;
    image.src = url;
    if (clip.src.endsWith('.avif')) original.href = url;
  } catch { failed(); }
}

original.addEventListener('click', async event => {
  const clip = task.clips[run];
  if (!clip.src.endsWith('.avif') || original.href.startsWith('blob:')) return;
  if (speed === 1 && !gallery.hasAttribute('data-portable-animations')) return;
  event.preventDefault();
  const tab = window.open('about:blank', '_blank');
  if (!tab) return;
  tab.opener = null;
  try { tab.location.replace(await animationURL(clip, speed)); }
  catch { tab.close(); status.textContent = 'The animation could not be opened.'; }
});

function setRun(index) {
  run = index;
  const clip = task.clips[run];
  if (activeMedia && activeMedia.clip !== clip) releaseMedia();
  const title = `${task.label} · Trial ${run + 1}`;

  still.width = clip.width;
  still.height = clip.height;
  still.alt = title;
  still.src = clip.poster;
  original.href = clip.src;
  original.textContent = clip.src.endsWith('.avif') ? 'Open animation' : 'Open MP4';
  playerTitle.textContent = title;
  status.textContent = '';
  for (const button of runList.children) {
    button.setAttribute('aria-pressed', String(Number(button.dataset.demoRun) === run));
  }
  syncLoop();
}

function trialDetail(clip) {
  const duration = `${(clip.duration / speed).toFixed(1)} s`;
  return clip.seed === undefined ? duration : `${duration} · Seed ${clip.seed}`;
}

function trialButton(clip, index) {
  const button = document.createElement('button');
  button.className = 'demo-run';
  button.type = 'button';
  button.dataset.demoRun = index;

  const poster = document.createElement('img');
  poster.src = clip.poster;
  poster.alt = '';
  poster.loading = 'lazy';
  const description = document.createElement('span');
  const label = document.createElement('strong');
  label.textContent = `Trial ${index + 1}`;
  const detail = document.createElement('span');
  detail.className = 'demo-run-detail';
  detail.textContent = trialDetail(clip);
  description.append(label, detail);
  button.append(poster, description);
  button.addEventListener('click', () => {
    if (index !== run) setRun(index);
  });
  return button;
}

function selectTask(next) {
  task = next;
  selectedTasks[benchmark] = next;
  for (const button of taskList.children) {
    button.setAttribute('aria-pressed', String(button.dataset.task === task.id));
  }
  runList.replaceChildren(...task.clips.map(trialButton));
  setRun(0);
}

function showBenchmark(next) {
  benchmark = next;
  gallery.dataset.demoGroup = next;
  for (const button of benchmarkButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.demoBenchmark === next));
  }
  taskList.replaceChildren(...groups[next].map(item => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item.label;
    button.dataset.task = item.id;
    button.addEventListener('click', () => {
      if (item !== task) selectTask(item);
    });
    return button;
  }));
  selectTask(selectedTasks[next]);
}

benchmarkButtons.forEach(button => button.addEventListener('click', () => {
  if (button.dataset.demoBenchmark !== benchmark) showBenchmark(button.dataset.demoBenchmark);
}));

speedButtons.forEach(button => button.addEventListener('click', () => {
  const next = Number(button.dataset.demoSpeed);
  if (next === speed) return;
  speed = next;
  for (const option of speedButtons) {
    option.setAttribute('aria-pressed', String(option === button));
  }
  for (const trial of runList.children) {
    const clip = task.clips[Number(trial.dataset.demoRun)];
    trial.querySelector('.demo-run-detail').textContent = trialDetail(clip);
  }
  status.textContent = '';
  syncLoop();
}));

motionButton.addEventListener('click', () => {
  motion = !motion;
  status.textContent = '';
  syncLoop();
});
motionPreference.addEventListener('change', event => {
  motion = !event.matches;
  syncLoop();
});

document.querySelectorAll('[data-watch-real-world]').forEach(link => {
  link.addEventListener('click', () => {
    if (benchmark !== 'real-world') showBenchmark('real-world');
  });
});
window.addEventListener('hashchange', () => {
  if (location.hash === '#simulation-demos' && benchmark === 'real-world') showBenchmark('univtac');
  if (location.hash === '#real-world-demos' && benchmark !== 'real-world') showBenchmark('real-world');
});

showBenchmark(location.hash === '#simulation-demos' ? 'univtac' : 'real-world');
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncLoop();
}, {rootMargin: '160px'}).observe(frame);
document.addEventListener('visibilitychange', syncLoop);
})();
