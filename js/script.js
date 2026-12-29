/* Rafiya Birthday Surprise - scripted flow */
(function () {
  'use strict';

  const CONFIG = {
    name: 'Rafiya',
    birthdate: '29-12-2012'
  };

  const byId = (id) => document.getElementById(id);
  const stages = Array.from(document.querySelectorAll('.stage'));
  let currentStage = 1;
  let musicStarted = false;

  const bgMusic = byId('bg-music');

  function showStage(n) {
    if (n < 1 || n > stages.length) return;
    currentStage = n;
    stages.forEach((s) => {
      const on = Number(s.dataset.stage) === n;
      s.classList.toggle('active', on);
      s.hidden = !on;
      s.style.display = on ? 'flex' : 'none';
      s.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    document.body.classList.toggle('lights-off', n === 2 && !document.body.classList.contains('lights-on'));
    if (n !== 2) {
      document.body.classList.remove('lights-off');
      document.body.classList.remove('lights-on');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (n === 2) initLights();
    if (n === 3) initCake();
    if (n === 7) initLetter();
  }

  function spawnHearts(btn) {
    if (!btn) return;
    const chars = ['\u2665', '\u2726', '\u2661', '\u2734'];
    for (let i = 0; i < 7; i++) {
      const h = document.createElement('span');
      h.className = 'btn-heart-pop';
      h.textContent = chars[i % chars.length];
      h.style.left = (20 + Math.random() * 60) + '%';
      h.style.top = (40 + Math.random() * 20) + '%';
      h.style.setProperty('--hx', ((Math.random() - 0.5) * 90).toFixed(0) + 'px');
      h.style.setProperty('--hy', (-20 - Math.random() * 60).toFixed(0) + 'px');
      h.style.color = ['#d98bb3', '#b48ad8', '#e8cfa5', '#f0ac8d'][i % 4];
      btn.appendChild(h);
      setTimeout(() => h.remove(), 950);
    }
  }

  function wireNavButtons() {
    document.querySelectorAll('.surprise-nav-btn[data-next]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (btn.disabled || btn.classList.contains('hidden')) return;
        const next = Number(btn.getAttribute('data-next'));
        if (!next) return;
        spawnHearts(btn);
        btn.disabled = true;
        btn.classList.remove('ready-pulse');
        setTimeout(() => {
          btn.disabled = false;
          btn.classList.add('hidden');
          showStage(next);
        }, 260);
      });
    });
  }

  async function startMusic() {
    if (!bgMusic || musicStarted) return;
    try {
      bgMusic.volume = 0.32;
      bgMusic.loop = true;
      await bgMusic.play();
      musicStarted = true;
    } catch (err) {
      musicStarted = false;
    }
  }

  function initAmbient() {
    const stars = byId('ambient-stars');
    const hearts = byId('ambient-hearts');
    const sparkles = byId('ambient-sparkles');
    const isSmall = window.innerWidth < 700;

    if (stars) {
      for (let i = 0; i < (isSmall ? 28 : 50); i++) {
        const s = document.createElement('span');
        s.className = 'star ' + (i % 3 === 0 ? 'star-gold' : i % 3 === 1 ? 'star-pink' : 'star-lilac');
        s.style.left = Math.random() * 100 + '%';
        s.style.top = Math.random() * 100 + '%';
        const size = 2 + Math.random() * 3;
        s.style.width = size + 'px';
        s.style.height = size + 'px';
        s.style.setProperty('--twinkle-duration', (2.4 + Math.random() * 3.6).toFixed(2) + 's');
        s.style.setProperty('--twinkle-delay', (Math.random() * 4).toFixed(2) + 's');
        stars.appendChild(s);
      }
    }

    if (hearts) {
      const chars = ['\u2665', '\u2661', '\u2764', '\u2661'];
      for (let i = 0; i < (isSmall ? 8 : 14); i++) {
        const h = document.createElement('span');
        h.className = 'floating-heart ' + (i % 3 === 0 ? 'heart-gold' : i % 3 === 1 ? 'heart-lilac' : 'heart-pink');
        h.textContent = chars[i % chars.length];
        h.style.left = Math.random() * 100 + '%';
        h.style.setProperty('--float-duration', (12 + Math.random() * 10).toFixed(2) + 's');
        h.style.setProperty('--float-delay', (Math.random() * 10).toFixed(2) + 's');
        h.style.setProperty('--drift', ((Math.random() - 0.5) * 90).toFixed(0) + 'px');
        h.style.fontSize = (12 + Math.random() * 16).toFixed(0) + 'px';
        hearts.appendChild(h);
      }
    }

    if (sparkles) {
      for (let i = 0; i < (isSmall ? 8 : 14); i++) {
        const sp = document.createElement('span');
        sp.className = 'ambient-sparkle';
        sp.style.left = Math.random() * 100 + '%';
        sp.style.top = Math.random() * 100 + '%';
        sp.style.setProperty('--twinkle-duration', (2 + Math.random() * 3).toFixed(2) + 's');
        sp.style.setProperty('--twinkle-delay', (Math.random() * 4).toFixed(2) + 's');
        sparkles.appendChild(sp);
      }
    }
  }

  function burstConfetti(container, opts) {
    if (!container) return;
    const o = opts || {};
    const count = o.count || 60;
    const colors = ['#F8D7E8', '#DCC6F2', '#FFD6BA', '#BFA2DB', '#E8CFA5', '#f7bfd5', '#fff3a8'];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      const kind = i % 3;
      p.className = 'confetti ' + (kind === 0 ? 'heart-confetti' : kind === 1 ? 'star-confetti' : 'dot-confetti');
      if (kind === 0) p.textContent = '\u2665';
      else if (kind === 1) p.textContent = '\u2726';
      p.style.left = Math.random() * 100 + '%';
      p.style.background = colors[i % colors.length];
      p.style.color = colors[i % colors.length];
      p.style.setProperty('--fall-duration', (3.2 + Math.random() * 2.8).toFixed(2) + 's');
      p.style.setProperty('--drift', ((Math.random() - 0.5) * 180).toFixed(0) + 'px');
      p.style.animationDelay = (Math.random() * 0.8).toFixed(2) + 's';
      container.appendChild(p);
      setTimeout(() => p.remove(), 7500);
    }
  }

  /* ==========================================
     STAGE 1: BIRTHDATE GATE
     ========================================== */
  function initGate() {
    const form = byId('gate-form');
    const input = byId('birthdate-input');
    const error = byId('gate-error');
    const btn = byId('gate-btn');
    if (!form || !input) return;

    function normalizeDate(v) {
      return (v || '').trim().replace(/[\/.\s]/g, '-');
    }

    function formatAsTyped(raw) {
      const digits = raw.replace(/\D/g, '').slice(0, 8);
      let out = '';
      if (digits.length > 0) out = digits.slice(0, 2);
      if (digits.length >= 3) out += '-' + digits.slice(2, 4);
      if (digits.length >= 5) out += '-' + digits.slice(4, 8);
      return out;
    }

    input.addEventListener('input', () => {
      const pos = input.selectionStart;
      const before = input.value;
      input.value = formatAsTyped(before);
      // best-effort caret: keep at end when auto-formatting
      if (pos !== null && before === input.value) {
        input.setSelectionRange(pos, pos);
      }
      if (error) error.textContent = '';
      input.classList.remove('input-error');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = normalizeDate(input.value);
      if (value === CONFIG.birthdate) {
        if (error) error.textContent = '';
        input.classList.remove('input-error');
        spawnHearts(btn);
        startMusic();
        setTimeout(() => showStage(2), 260);
      } else {
        if (error) error.textContent = 'Oops, try the birthdate: 29-12-2012';
        input.classList.add('input-error');
        input.focus();
      }
    });
  }

  /* ==========================================
     STAGE 2: LIGHTS
     ========================================== */
  let lightsReady = false;
  function initLights() {
    if (lightsReady) return;
    lightsReady = true;

    const room = byId('light-blips');
    const sw = byId('light-switch');
    const status = byId('lights-status');
    const nextBtn = byId('lights-next-btn');
    const label = byId('switch-label');
    if (!sw) return;

    // create white blips
    if (room && !room.dataset.built) {
      room.dataset.built = '1';
      const isSmall = window.innerWidth < 700;
      const count = isSmall ? 26 : 44;
      for (let i = 0; i < count; i++) {
        const b = document.createElement('span');
        b.className = 'light-blip';
        b.style.left = (Math.random() * 100).toFixed(2) + '%';
        b.style.top = (Math.random() * 100).toFixed(2) + '%';
        const size = 3 + Math.random() * 6;
        b.style.width = size.toFixed(1) + 'px';
        b.style.height = size.toFixed(1) + 'px';
        b.style.setProperty('--twinkle-duration', (1.6 + Math.random() * 2.8).toFixed(2) + 's');
        b.style.setProperty('--twinkle-delay', (Math.random() * 2.5).toFixed(2) + 's');
        room.appendChild(b);
      }
    }

    document.body.classList.add('lights-off');
    document.body.classList.remove('lights-on');

    let on = false;
    sw.addEventListener('click', () => {
      if (on) return;
      on = true;
      sw.classList.add('on');
      sw.setAttribute('aria-pressed', 'true');
      if (label) label.textContent = 'ON';
      document.body.classList.remove('lights-off');
      document.body.classList.add('lights-on');
      if (status) status.textContent = 'The lights are on! \u2728';
      // little glow burst
      burstConfetti(byId('light-blips'), { count: 30 });
      if (nextBtn) {
        setTimeout(() => {
          nextBtn.classList.remove('hidden');
          nextBtn.classList.add('ready-pulse');
          nextBtn.disabled = false;
        }, 700);
      }
    });
  }

  /* ==========================================
     STAGE 3: CAKE
     ========================================== */
  let cakeDone = false;
  function initCake() {
    if (cakeDone) return;
    cakeDone = true;

    const scene = byId('cake-scene');
    const cake = byId('cake');
    const blowBtn = byId('blow-btn');
    const instruction = byId('cake-instruction');
    const candles = Array.from(document.querySelectorAll('#cake-candles .candle'));
    const guide = byId('cut-guide');
    const trailPath = byId('swipe-trail-path');
    let candlesOut = 0;
    let cutComplete = false;
    let swipeActive = false;
    let pointerId = null;
    let startPt = null;

    function updateInstruction(text) {
      if (instruction) instruction.textContent = text;
    }

    function updateBlowBtn() {
      if (!blowBtn || cutComplete) return;
      const left = candles.length - candlesOut;
      if (left <= 0) {
        blowBtn.classList.add('hidden');
      } else {
        blowBtn.innerHTML = '<span class="action-btn-icon">\uD83D\uDCA8</span> Blow the Candles (' + left + ')';
      }
    }

    function blowCandle(candle) {
      if (cutComplete || candle.classList.contains('out')) return;
      candle.classList.add('out', 'smoking');
      setTimeout(() => candle.classList.remove('smoking'), 1300);
      candlesOut++;
      updateBlowBtn();
      if (candlesOut >= candles.length) {
        updateInstruction('All candles out! Swipe down across the cake to cut it. \u2193');
        if (guide) guide.classList.add('show');
        if (scene) {
          scene.classList.add('cake-swipe-active');
          scene.style.touchAction = 'none';
        }
      }
    }

    candles.forEach((candle) => {
      candle.style.pointerEvents = 'auto';
      candle.style.cursor = 'pointer';
      candle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        blowCandle(candle);
      });
    });

    function blowAll() {
      if (cutComplete || candlesOut >= candles.length) return;
      updateInstruction('Make a wish and blow out the candles...');
      if (blowBtn) blowBtn.disabled = true;
      candles.forEach((candle, idx) => {
        if (!candle.classList.contains('out')) {
          setTimeout(() => blowCandle(candle), 180 + idx * 220);
        }
      });
      const totalWait = 200 + candles.length * 240 + 200;
      setTimeout(() => { if (blowBtn && !cutComplete) blowBtn.disabled = false; }, totalWait);
    }

    if (blowBtn) {
      blowBtn.disabled = false;
      blowBtn.classList.remove('hidden');
      updateBlowBtn();
      blowBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (cutComplete || candlesOut >= candles.length) return;
        blowAll();
      });
    }

    updateInstruction('Tap the candles or the button to blow them out! \uD83D\uDCA8');

    function localPoint(e) {
      const r = scene.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
    }
    function toPct(p) { return { x: (p.x / p.w) * 100, y: (p.y / p.h) * 100 }; }
    function clearTrail() { if (trailPath) trailPath.setAttribute('d', ''); }

    function onPointerDown(e) {
      if (cutComplete || candlesOut < candles.length || pointerId !== null) return;
      if (e.target.closest('.candle')) return;
      const p = localPoint(e);
      swipeActive = true; pointerId = e.pointerId; startPt = p;
      if (scene.setPointerCapture) {
        try { scene.setPointerCapture(e.pointerId); } catch (err) {}
      }
      clearTrail();
      if (trailPath) { const pt = toPct(p); trailPath.setAttribute('d', 'M ' + pt.x.toFixed(2) + ' ' + pt.y.toFixed(2)); }
      e.preventDefault();
    }
    function onPointerMove(e) {
      if (!swipeActive || e.pointerId !== pointerId || cutComplete) return;
      const p = localPoint(e);
      if (trailPath) {
        const d = trailPath.getAttribute('d') || '';
        const pt = toPct(p);
        trailPath.setAttribute('d', d + ' L ' + pt.x.toFixed(2) + ' ' + pt.y.toFixed(2));
      }
      e.preventDefault();
    }
    function onPointerUp(e) {
      if (!swipeActive || e.pointerId !== pointerId || cutComplete) return;
      swipeActive = false; pointerId = null;
      const start = startPt; startPt = null;
      const end = localPoint(e);
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const minDist = Math.min(start.w, start.h) * 0.18;
      if (dist >= minDist && dy > start.h * 0.14) performCut();
      else { updateInstruction('Swipe down across the cake to cut it! \u2193'); clearTrail(); }
      e.preventDefault();
    }
    function onPointerCancel(e) {
      if (e.pointerId !== pointerId) return;
      swipeActive = false; pointerId = null; startPt = null; clearTrail();
    }

    if (scene) {
      scene.addEventListener('pointerdown', onPointerDown);
      scene.addEventListener('pointermove', onPointerMove);
      scene.addEventListener('pointerup', onPointerUp);
      scene.addEventListener('pointercancel', onPointerCancel);
    }

    function performCut() {
      if (cutComplete || candlesOut < candles.length) return;
      cutComplete = true;
      swipeActive = false; pointerId = null; startPt = null;
      if (scene) {
        scene.classList.remove('cake-swipe-active');
        scene.style.touchAction = '';
        scene.classList.add('cut-complete');
      }
      if (cake) cake.classList.add('cut');
      if (guide) guide.classList.remove('show');
      if (blowBtn) blowBtn.classList.add('hidden');
      clearTrail();
      updateInstruction('Cake cut! Here comes your slice...');
      burstConfetti(byId('confetti-layer'), { count: 80 });
      setTimeout(() => showStage(4), 1800);
    }
  }

  /* ==========================================
     STAGE 6: LETTER (reveal animation)
     ========================================== */
  let letterDone = false;
  function initLetter() {
    if (letterDone) return;
    letterDone = true;

    const petalLayer = byId('letter-petal-layer');
    const items = [];
    const heading = byId('letter-heading');
    if (heading) items.push(heading);
    Array.from(document.querySelectorAll('#letter-body .letter-para')).forEach((p) => items.push(p));
    const signoff = document.querySelector('.letter-signoff');
    const signature = document.querySelector('.letter-signature');
    const heart = document.querySelector('.letter-final-heart');
    if (signoff) items.push(signoff);
    if (signature) items.push(signature);

    const step = items.length > 12 ? 240 : 450;
    items.forEach((el, i) => {
      setTimeout(() => el.classList.add('show'), 250 + i * step);
    });
    if (heart) {
      setTimeout(() => {
        heart.style.display = 'block';
        heart.classList.add('show');
      }, 350 + items.length * step);
    }

    if (petalLayer && !petalLayer.dataset.spawned) {
      petalLayer.dataset.spawned = '1';
      const chars = ['\u2665', '\u2726', '\u2661', '\u2734'];
      for (let i = 0; i < 14; i++) {
        const h = document.createElement('span');
        h.className = 'floating-heart';
        h.textContent = chars[i % chars.length];
        h.style.left = (5 + Math.random() * 90) + '%';
        h.style.bottom = '-20px';
        h.style.setProperty('--float-duration', (7 + Math.random() * 5).toFixed(2) + 's');
        h.style.setProperty('--float-delay', (Math.random() * 2.5).toFixed(2) + 's');
        h.style.setProperty('--drift', ((Math.random() - 0.5) * 70).toFixed(0) + 'px');
        h.style.fontSize = (13 + Math.random() * 16).toFixed(0) + 'px';
        h.style.opacity = '0.75';
        petalLayer.appendChild(h);
      }
    }
  }

  /* ==========================================
     INIT
     ========================================== */
  function init() {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const input = byId('birthdate-input');
    if (input) input.value = '';
    initAmbient();
    wireNavButtons();
    initGate();
    showStage(1);
    window.scrollTo(0, 0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
