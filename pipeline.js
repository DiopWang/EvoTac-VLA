(() => {
  const player = document.getElementById('pipeline-player');
  if (!player) return;
  const playButton = document.getElementById('pipeline-play');
  const progress = document.getElementById('pipeline-progress');
  const clock = document.getElementById('pipeline-time');
  const stageLabel = document.getElementById('pipeline-stage-label');
  const caption = document.getElementById('pipeline-caption-text');
  const trainingNote = document.getElementById('pipeline-training-note');
  const trainingNotes = ['', 'Training only · TDUE: 3D Force Head and ΔForce Head supervise contact dynamics.', 'Training only · PAE: frozen V-JEPA2 and AnyTouch2 provide visual and tactile foresight targets.', ''];
  const stageButtons = [...player.querySelectorAll('[data-pipeline-step]')];
  const methodButtons = [...document.querySelectorAll('[data-method]')];
  const viewport = player.querySelector('.pipeline-viewport');
  const overviewDescription = ['FULL ARCHITECTURE', 'Explore the four stages of the architecture in a 10-second walkthrough.'];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 10000;
  const stageDuration = duration / stageButtons.length;
  const stagePan = [0, .44, 1, 1];
  const totalSeconds = duration / 1000;
  const descriptions = [
    ['CURRENT OBSERVATIONS', 'Vision and language describe the scene and task. The Tactile Expert captures the current contact state.'],
    ['HISTORICAL CONTACT DYNAMICS', 'TDUE encodes a short tactile history in a dedicated stream. Its representation carries ongoing contact trends into shared attention.'],
    ['IN-EXPERT FORESIGHT', 'Visual and tactile foresight tokens evolve inside PAE alongside action denoising. Action tokens read these representations; the reverse attention direction is blocked.'],
    ['FORESIGHT-GUIDED ACTION', 'Action denoising uses historical contact dynamics, visual and tactile foresight, and robot proprioception. The blue output tokens represent the resulting action sequence.']
  ];
  let elapsed = 0, playing = false, lastFrame = 0, raf = null;
  let method = 'full', currentStep = null, inView = false, resumeOnView = !reduceMotion.matches;

  function render() {
    const step = method === 'full' ? -1 : Math.min(stageButtons.length - 1, Math.floor(elapsed / stageDuration));
    const training = step >= 0 ? trainingNotes[step] : '';
    trainingNote.hidden = player.dataset.training !== 'true' || player.dataset.highlights !== 'true' || !training;
    if (step !== currentStep) {
      currentStep = step;
      const view = step === 1 ? 'tdue' : step >= 2 ? 'pae' : 'full';
      for (const button of methodButtons) {
        button.setAttribute('aria-pressed', String(button.dataset.method === view));
      }
      if (playing && step >= 0) panTo(stagePan[step]);
      player.dataset.step = step < 0 ? 'overview' : String(step);
      const [label, copy] = step < 0 ? overviewDescription : descriptions[step];
      stageLabel.textContent = label;
      caption.textContent = copy;
      trainingNote.textContent = training;
      stageButtons.forEach((button, i) => {
        button.classList.toggle('active', i === step);
        button.classList.toggle('done', i < step);
        button.setAttribute('aria-pressed', String(i === step));
      });
    }
    const stageProgress = step < 0 ? 0 : Math.min(1, (elapsed - step * stageDuration) / stageDuration);
    player.style.setProperty('--step-progress', String(stageProgress));
    progress.value = String(Math.round(elapsed / duration * 1000));
    const seconds = Math.min(totalSeconds, Math.floor(elapsed / 1000));
    clock.textContent = `0:${String(seconds).padStart(2, '0')} / 0:${String(totalSeconds).padStart(2, '0')}`;
    const stageName = step < 0 ? 'Full architecture' : stageButtons[step].textContent.trim();
    progress.setAttribute('aria-valuetext', `${seconds} seconds of ${totalSeconds}. ${stageName}`);
  }

  function setPlayback(next) {
    playing = next;
    player.dataset.playing = String(next);
    playButton.querySelector('span').textContent = next ? 'Pause' : elapsed >= duration ? 'Play again' : 'Play';
    playButton.setAttribute('aria-label', next ? 'Pause architecture animation' : 'Play architecture animation');
    if (raf !== null) cancelAnimationFrame(raf);
    raf = null;
    if (next) {
      if (elapsed >= duration) elapsed = 0;
      method = null;
      lastFrame = 0;
      render();
      raf = requestAnimationFrame(tick);
    }
  }
  function tick(now) {
    if (!playing) return;
    if (lastFrame) elapsed = (elapsed + now - lastFrame) % duration;
    lastFrame = now;
    render();
    raf = requestAnimationFrame(tick);
  }

  function seek(value) {
    elapsed = Math.max(0, Math.min(duration, value));
    render();
    if (!playing) playButton.querySelector('span').textContent = elapsed >= duration ? 'Play again' : 'Play';
  }

  function panTo(fraction) {
    viewport.scrollTo({
      left: (viewport.scrollWidth - viewport.clientWidth) * fraction,
      behavior: reduceMotion.matches ? 'instant' : 'smooth'
    });
  }

  playButton.addEventListener('click', () => {
    resumeOnView = false;
    if (!playing && (method === 'full' || elapsed >= duration)) panTo(0);
    setPlayback(!playing);
  });
  document.getElementById('pipeline-replay').addEventListener('click', () => {
    resumeOnView = false;
    method = null;
    seek(0);
    panTo(0);
    setPlayback(true);
  });
  progress.addEventListener('input', () => {
    resumeOnView = false;
    setPlayback(false);
    method = null;
    seek(Number(progress.value) / 1000 * duration);
  });
  stageButtons.forEach((button, i) => button.addEventListener('click', () => {
    resumeOnView = false;
    setPlayback(false);
    method = null;
    seek((i + 0.48) * stageDuration);
    panTo(stagePan[i]);
  }));
  document.getElementById('pipeline-overlays').addEventListener('click', event => {
    const enabled = player.dataset.highlights !== 'true';
    player.dataset.highlights = String(enabled);
    event.currentTarget.setAttribute('aria-pressed', String(enabled));
    event.currentTarget.textContent = enabled ? 'Highlights on' : 'Highlights off';
    render();
  });
  document.getElementById('pipeline-training').addEventListener('change', event => {
    player.dataset.training = String(event.target.checked);
    render();
  });
  methodButtons.forEach(button => button.addEventListener('click', () => {
    resumeOnView = false;
    setPlayback(false);
    const focus = button.dataset.method;
    method = focus;
    seek(focus === 'tdue' ? 1.48 * stageDuration : focus === 'pae' ? 2.48 * stageDuration : 0);
    panTo(focus === 'tdue' ? .44 : focus === 'pae' ? 1 : 0);
  }));
  const observer = new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting && entries[0].intersectionRatio >= .2;
    if (inView && !document.hidden && resumeOnView) {
      resumeOnView = false;
      setPlayback(true);
    } else if (!inView && playing) {
      resumeOnView = true;
      setPlayback(false);
    }
  }, { threshold: 0.2 });
  observer.observe(viewport);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && playing) { resumeOnView = true; setPlayback(false); }
    else if (!document.hidden && inView && resumeOnView) { resumeOnView = false; setPlayback(true); }
  });
  reduceMotion.addEventListener('change', event => { if (event.matches) { resumeOnView = false; setPlayback(false); } });
  render();
})();
