// Start the two large research figures near their sections, including direct anchor visits.
const researchFigures = document.querySelectorAll('img[data-figure-src]');
const loadResearchFigure = image => {
  image.src = image.dataset.figureSrc;
  image.style.removeProperty('visibility');
};
if ('IntersectionObserver' in window) {
  const nearFigure = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      loadResearchFigure(entry.target);
      nearFigure.unobserve(entry.target);
    }
  }, {rootMargin: '240px 0px'});
  researchFigures.forEach(image => nearFigure.observe(image));
} else {
  researchFigures.forEach(loadResearchFigure);
}

const benchmarks = {
 real: {name:'Real-world robot',avg:'77.3',gain:'25.3',protocol:'30 evaluation trials per task. RealMan RM65-B with Xense G1-WS sensors; wrist-camera visual input. 50 demonstrations per task.',tasks:['Lift Bottle','Wipe Board','Toaster Button','Grasp Chip','Insert Tube'],rows:[['ACT',3.3,0,3.3,6.7,6.7,4.0],['π0.5',50,30,76.7,40,50,49.3],['DreamTacVLA',40,23.3,43.3,16.7,56.7,36.0],['SimpleTouch',63.3,30,66.7,26.7,50,47.3],['N0-VTLA',66.7,70,60,23.3,63.3,56.7],['FTP-1',46.7,33.3,83.3,33.3,63.3,52.0],['EvoTac-VLA',76.7,86.7,100,50,73.3,77.3]],decimals:1},
 univtac:{name:'UniVTAC',avg:'83.50',gain:'16.83',protocol:'100 evaluation episodes per task. Simulated GelSight Mini sensors; single-task training. Public baseline results follow the manuscript protocol.',tasks:['Lift Bottle','Pull-out Key','Lift Can','Put Bottle','Insert Hole','Insert Tube'],rows:[['VITaL',72,47,8,32,25,34,36.33],['UniVTAC-ACT',71,46,29,31,25,56,43.00],['π0.5',97,38,72,16,31,41,49.17],['Tactile-VLA',97,32,15,10,41,56,41.83],['TacForcing',90,48,63,43,69,79,65.33],['TF²-Steering',98,34,60,44,94,80,68.33],['SimpleTouch',100,62,68,50,58,88,71.00],['FTP-1',97,48,65,47,64,79,66.67],['EvoTac-VLA',100,95,69,57,91,89,83.50]],decimals:2},
 openvitac:{name:'OpenViTac',avg:'70.16',gain:'9.50',protocol:'100 evaluation episodes per task, except Insert Block v2 (300 episodes). Simulated GelSight Mini sensors; single-task training.',tasks:['Weight Classification','Hardness Classification','Roughness Classification','Gear Assembly','Pull Drawer','Insert USB','Insert Block v1','Insert Block v2'],rows:[['π0.5',53,60,64,87,99,14,9,9.3,49.41],['FastWAM',49,84,67,51,88,6,0,0,43.13],['Lingbot-VA',50,44,39,59,15,2,2,6,27.13],['N0-TWAM',85,52,100,73,100,8,12,7,54.63],['N0-VTLA',52,97,100,51,87,17,0,0,50.50],['OpenVTLA',89,99,100,91,99,27,11,8,65.50],['FTP-1',61,100,100,83,94,27,12,8.3,60.66],['EvoTac-VLA',90,100,100,93,97,42,19,20.3,70.16]],decimals:2}
};
const stages = [
  {
    title: 'Initial grasp',
    cue: 'Start with the two fingertip views. These marker patterns provide a reference for the changes that follow.',
    ftp: 'Grasps the key with balanced contact.',
    evo: 'Grasps the key with a similar contact pattern.'
  },
  {
    title: 'Rotational limit',
    cue: 'Both grippers have reached the same mechanical stop. Compare this frame with the grasp to see how contact has changed.',
    ftp: 'Turns the key until it reaches the stop.',
    evo: 'Reaches the stop as contact force rises.'
  },
  {
    title: 'Contact transition',
    cue: 'Compare the right fingertip (R) across T2 and T3 to see how the marker pattern changes as each gripper responds to the stop.',
    ftp: 'Keeps twisting as it pulls. Shear builds at the fingertips.',
    evo: 'Re-centers before pulling, relieving shear at the fingertips.'
  },
  {
    title: 'Key extraction',
    cue: 'Read the final gripper pose together with the tactile markers to see which grasp held during extraction.',
    ftp: 'The key slips during the pull and extraction fails.',
    evo: 'Pulls the key straight out with no visible marker slip.'
  }
];
const ablations={
 components:{rows:[['Without TDUE',70.83],['Without PAE',72.67],['Full EvoTac-VLA',83.50]],insight:'Removing either expert reduces success. The full model combines future interaction foresight with historical contact dynamics.',source:'Table 4'},
 modalities:{rows:[['Visual foresight only',69.83],['Tactile foresight only',78.17],['Visual + tactile',83.50]],insight:'Tactile foresight alone outperforms visual foresight. Combining the two modalities gives the highest reported average success, joining local contact evolution with broader visual context.',source:'Table 8'},
 information:{rows:[['Current as future target',74.67],['Current as history',68.67],['Full EvoTac-VLA',83.50]],insight:'Both controls retain the full architecture. Replacing future targets or tactile history with current-frame information lowers success, supporting the value of temporal information beyond extra capacity.',source:'Table 6'},
 direction:{rows:[['No foresight readout',72.17],['No future supervision',76.33],['Reverse only',72.00],['Bidirectional',75.33],['Action reads foresight',83.50]],insight:'The highest reported success comes from supervised foresight with one-way readout by action tokens. This prevents foresight tokens from reading noisy action tokens.',source:'Table 7'}
};
const $=id=>document.getElementById(id);
function setActive(selector,current){document.querySelectorAll(selector).forEach(b=>{b.classList.toggle('active',b===current);b.setAttribute('aria-pressed',String(b===current))})}
function barHTML(name,value,decimals,ours){return `<div class="bar-row ${ours?'ours':''}" aria-label="${name}: ${value.toFixed(decimals)} percent"><span class="bar-label">${name}</span><div class="bar-track" aria-hidden="true"><div class="bar-fill" style="--value:${value}%"></div></div><span class="bar-value">${value.toFixed(decimals)}</span></div>`}
const benchmarkScene = document.querySelector('.benchmark-scene');
const benchmarkPhotos = new Map([['univtac', $('benchmark-photo')]]);
for (const template of benchmarkScene.querySelectorAll('template')) {
  const image = template.content.querySelector('img');
  benchmarkPhotos.set(image.dataset.benchmarkPhoto, image);
}
for (const image of benchmarkPhotos.values()) {
  image.addEventListener('error', () => image.removeAttribute('srcset'), { once: true });
}

function prepareBenchmarkPhoto(key) {
  const photo = benchmarkPhotos.get(key);
  // Adopt the matching responsive image only when this section needs it.
  if (photo.ownerDocument !== document) document.adoptNode(photo);
  return photo;
}

if ('IntersectionObserver' in window && !navigator.connection?.saveData) {
  const nearBenchmarks = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    nearBenchmarks.disconnect();
    for (const key of ['openvitac', 'real']) {
      prepareBenchmarkPhoto(key).decode().catch(() => {});
    }
  }, { rootMargin: '400px 0px' });
  nearBenchmarks.observe(document.querySelector('.benchmark-tabs'));
}

function renderBenchmark(key) {
  const d = benchmarks[key];
  const sorted = [...d.rows].sort((a, b) => b.at(-1) - a.at(-1));
  const chart = $('benchmark-bars');

  $('benchmark-label').textContent = d.name;
  $('protocol').textContent = d.protocol;
  const currentPhoto = $('benchmark-photo');
  const photo = prepareBenchmarkPhoto(key);
  if (currentPhoto !== photo) {
    currentPhoto.removeAttribute('id');
    photo.id = 'benchmark-photo';
    currentPhoto.replaceWith(photo);
  }

  const lead = Number((sorted[0].at(-1) - sorted[1].at(-1)).toFixed(d.decimals));
  chart.innerHTML = sorted.map(([name, ...scores], index) => {
    const value = scores.at(-1).toFixed(d.decimals);
    const rank = index + 1;
    const leadBadge = index === 0
      ? `<span class="rank-lead" title="${lead} percentage points ahead of ${sorted[1][0]}" aria-label="${lead} percentage points ahead of ${sorted[1][0]}">+${lead} pp</span>`
      : '';
    return `<div class="bar-row ${name === 'EvoTac-VLA' ? 'ours' : ''}" style="--bar-delay:${index * 45}ms">
      <span class="rank-number" aria-label="Rank ${rank}">${rank}</span>
      <span class="bar-label">${name}</span>
      <div class="bar-track" aria-hidden="true"><div class="bar-fill" style="--value:${value}%"></div></div>
      <span class="rank-result">${leadBadge}<span class="bar-value">${value}%</span></span>
    </div>`;
  }).join('');
  $('results-table').innerHTML=`<table><caption class="sr-only">${d.name}: success rates in percent</caption><thead><tr><th scope="col">Method</th>${d.tasks.map(t=>`<th scope="col">${t}</th>`).join('')}<th scope="col">Average</th></tr></thead><tbody>${d.rows.map(r=>`<tr class="${r[0]==='EvoTac-VLA'?'ours':''}"><th scope="row">${r[0]}</th>${r.slice(1).map((n,i)=>`<td>${i===r.length-2?n.toFixed(d.decimals):n.toFixed(key==='real'?1:Number.isInteger(n)?0:1)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
}
document.querySelector('.results-breakdown-link').addEventListener('click', () => {
  $('task-level-results').open = true;
});
document.querySelectorAll('[data-benchmark]').forEach(b=>b.addEventListener('click',()=>{setActive('[data-benchmark]',b);renderBenchmark(b.dataset.benchmark)}));

const keyMethods = [
  { name: 'FTP-1', file: 'ftp1', id: 'key-ftp-image' },
  { name: 'EvoTac-VLA', file: 'evotac', id: 'key-evo-image' }
];
const keyButtons = [...document.querySelectorAll('[data-stage]')];
const firstPair = keyMethods.map(method => $(method.id));
const stageSizes = firstPair[0].sizes;
const keyPairs = new Map([[0, firstPair]]);
let requestedStage = 0;

function prepareKeyStage(index) {
  if (!keyPairs.has(index)) {
    const images = keyMethods.map(method => {
      const image = new Image(1600, 919);
      const stem = method.file + '-' + (index + 1);
      image.id = method.id;
      image.alt = method.name + ' during ' + stages[index].title.toLowerCase() + ', with left and right fingertip views';
      image.sizes = stageSizes;
      image.srcset = [448, 640, 1120, 1600].map(width =>
        `assets/previews/${stem}-${width}.webp?v=2 ${width}w`
      ).join(', ');
      image.src = 'assets/key-stages/' + stem + '.webp';
      return image;
    });
    keyPairs.set(index, images);
  }
  return keyPairs.get(index);
}

async function decodeKeyImage(image) {
  try {
    await image.decode();
  } catch (error) {
    if (image.complete && image.naturalWidth > 0) return;
    if (!image.srcset) throw error;
    image.removeAttribute('srcset');
    await image.decode();
  }
}

keyButtons.forEach((button, index) => {
  button.addEventListener('click', async () => {
    requestedStage = index;
    const images = prepareKeyStage(index);
    try {
      await Promise.all(images.map(decodeKeyImage));
    } catch {
      keyPairs.delete(index);
      return;
    }
    if (requestedStage !== index) return;
    images.forEach(image => {
      const current = $(image.id);
      if (current !== image) current.replaceWith(image);
    });
    setActive('[data-stage]', button);
    const stage = stages[index];
    $('key-ftp-note').textContent = stage.ftp;
    $('key-evo-note').textContent = stage.evo;
    $('stage-title').textContent = stage.title;
    $('stage-copy').textContent = stage.cue;
    const dial = $('stage-dial');
    const label = 'T' + (index + 1);
    if (dial.textContent !== label) {
      dial.textContent = label;
      $('key-insight').style.setProperty('--step', index + 1);
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        dial.closest('.stage-insight').animate([
          { opacity: .65, transform: 'translateY(3px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 220, easing: 'ease-out' });
      }
    }
  });
});

// Load the remaining pairs once the visitor reaches the comparison and T1 is ready.
if ('IntersectionObserver' in window && !navigator.connection?.saveData) {
  const nearKeyFrames = new IntersectionObserver(async entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    nearKeyFrames.disconnect();
    await Promise.allSettled(firstPair.map(image => image.decode()));
    for (let i = 1; i < stages.length; i++) {
      await Promise.allSettled(prepareKeyStage(i).map(decodeKeyImage));
    }
  }, { rootMargin: '240px 0px' });
  nearKeyFrames.observe($('key-frames'));
}

function renderAblation(key){const d=ablations[key];$('ablation-bars').innerHTML=d.rows.map((r,i)=>barHTML(r[0],r[1],2,i===d.rows.length-1)).join('');$('ablation-insight').textContent=d.insight;$('ablation-source').textContent=`Source: manuscript, ${d.source}.`}
document.querySelectorAll('[data-ablation]').forEach(b=>b.addEventListener('click',()=>{setActive('[data-ablation]',b);renderAblation(b.dataset.ablation)}));
let previousFocus;
document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
  previousFocus = button;
  const image = $('lightbox-image');
  const original = $('lightbox-original');
  if (button.dataset.previewSet) {
    image.sizes = '(min-width: 1474px) 1352px, 95vw';
    image.srcset = button.dataset.previewSet;
    original.href = button.dataset.image;
    original.hidden = button.classList.contains('wipe-figure');
  } else {
    image.removeAttribute('srcset');
    image.removeAttribute('sizes');
    original.hidden = true;
    original.removeAttribute('href');
  }
  $('wipe-zoom').hidden = !button.classList.contains('wipe-figure');
  image.src = button.dataset.image;
  image.alt = button.dataset.caption || button.querySelector('img')?.alt || '';
  $('lightbox-caption').textContent = button.dataset.caption || '';
  $('lightbox').showModal();
}));
$('wipe-zoom').addEventListener('click', () => {
  const zoomed = $('figure-view').classList.toggle('zoomed');
  const image = $('lightbox-image');
  if (zoomed) {
    image.removeAttribute('srcset');
    image.removeAttribute('sizes');
  }
  $('wipe-zoom').setAttribute('aria-pressed', String(zoomed));
  $('wipe-zoom').textContent = zoomed ? 'Fit to window' : 'Zoom in';
});
$('close-lightbox').addEventListener('click', () => $('lightbox').close());
$('lightbox').addEventListener('click', event => {
  if (event.target === $('lightbox')) $('lightbox').close();
});
$('lightbox').addEventListener('close', () => {
  $('figure-view').classList.remove('zoomed');
  $('wipe-zoom').hidden = true;
  $('wipe-zoom').setAttribute('aria-pressed', 'false');
  $('wipe-zoom').textContent = 'Zoom in';
  if (!iesEnlarged.hidden) {
    iesZoom.append(iesDiagram);
    iesFigure.querySelector('figcaption').append(iesToggle);
    iesZoom.classList.remove('is-expanded');
    iesEnlarged.hidden = true;
    $('lightbox-image').hidden = false;
    updateIesPlayback();
  }
  previousFocus?.focus({ preventScroll: true });
});
renderBenchmark('univtac');renderAblation('components');
const benchmarkBars = $('benchmark-bars');
new IntersectionObserver(([entry]) => {
  benchmarkBars.classList.toggle('is-in-view', entry.isIntersecting);
}, { threshold: .2 }).observe(benchmarkBars);

const iesFigure = document.querySelector('.idea-figure');
const iesToggle = iesFigure.querySelector('.ies-toggle');
const iesZoom = iesFigure.querySelector('.ies-zoom');
const iesDiagram = $('ies-diagram');
const iesEnlarged = $('ies-enlarged');
let iesInView = false;
let iesPaused = false;

function updateIesPlayback() {
  iesDiagram.classList.toggle('is-playing', (iesInView || !iesEnlarged.hidden) && !document.hidden && !iesPaused);
}

const iesObserver = new IntersectionObserver(([entry]) => {
  iesInView = entry.isIntersecting && entry.intersectionRatio >= .3;
  updateIesPlayback();
}, { threshold: .3 });

const iesImage = iesFigure.querySelector('img');
function enableIesPlayback() {
  iesObserver.observe(iesDiagram);
  iesToggle.hidden = false;
}
if (iesImage.complete && iesImage.naturalWidth > 0) {
  enableIesPlayback();
} else {
  iesImage.addEventListener('load', enableIesPlayback, { once: true });
}

iesZoom.addEventListener('click', () => {
  previousFocus = iesZoom;
  if (!iesImage.hasAttribute('src')) loadResearchFigure(iesImage);
  iesZoom.classList.add('is-expanded');
  iesEnlarged.hidden = false;
  iesEnlarged.append(iesDiagram, iesToggle);
  $('lightbox-image').hidden = true;
  $('lightbox-original').hidden = true;
  $('lightbox-caption').textContent = iesFigure.querySelector('figcaption span').textContent;
  $('lightbox').showModal();
  updateIesPlayback();
});

document.addEventListener('visibilitychange', updateIesPlayback);
iesToggle.addEventListener('click', () => {
  iesPaused = !iesPaused;
  iesToggle.textContent = iesPaused ? 'Resume animation' : 'Pause animation';
  updateIesPlayback();
});
