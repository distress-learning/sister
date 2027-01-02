/* Mahin Birthday Surprise - scripted flow (Midnight Aurora) */
(function () {
  'use strict';

  const CONFIG = {
    name: 'Mahin',
    birthdate: '01-01-2000'
  };

  const PALETTE = ['#22d3ee', '#8b5cf6', '#f472b6', '#ffd58a', '#7df9ff', '#c4b5fd'];
  const TRAIL_COLORS = ['#7df9ff', '#c4b5fd', '#ff8fe0', '#ffd58a'];

  const byId = (id) => document.getElementById(id);
  const stages = Array.from(document.querySelectorAll('.stage'));
  let currentStage = 1;
  let musicStarted = false;

  const bgMusic = byId('bg-music');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touchOnly = window.matchMedia && window.matchMedia('(hover: none)').matches;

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
    if (n === 2) {
      const day = document.body.classList.contains('day-theme');
      document.body.classList.toggle('lights-off', !day && !document.body.classList.contains('lights-on'));
      if (day) document.body.classList.add('lights-on');
    } else {
      document.body.classList.remove('lights-off');
      document.body.classList.remove('lights-on');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (n === 2) initLights();
    if (n === 3) initBalloons();
    if (n === 4) initCake();
    if (n === 8) initLetter();
  }

  function spawnHearts(btn) {
    if (!btn) return;
    const chars = ['\u2726', '\u2665', '\u2727', '\u2661'];
    for (let i = 0; i < 7; i++) {
      const h = document.createElement('span');
      h.className = 'btn-heart-pop';
      h.textContent = chars[i % chars.length];
      h.style.left = (20 + Math.random() * 60) + '%';
      h.style.top = (40 + Math.random() * 20) + '%';
      h.style.setProperty('--hx', ((Math.random() - 0.5) * 90).toFixed(0) + 'px');
      h.style.setProperty('--hy', (-20 - Math.random() * 60).toFixed(0) + 'px');
      h.style.color = PALETTE[i % PALETTE.length];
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

  let unlocked = false;
  let musicStarting = false;

  async function startMusic() {
    if (!bgMusic || musicStarted || musicStarting) return;
    musicStarting = true;
    try {
      bgMusic.volume = 0.32;
      bgMusic.loop = true;
      await bgMusic.play();
      musicStarted = true;
    } catch (err) {
      musicStarted = false;
    } finally {
      musicStarting = false;
    }
  }

  function initAmbient() {
    const stars = byId('ambient-stars');
    const hearts = byId('ambient-hearts');
    const sparkles = byId('ambient-sparkles');
    const isSmall = window.innerWidth < 700;

    if (stars) {
      for (let i = 0; i < (isSmall ? 30 : 60); i++) {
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
      const chars = ['\u2726', '\u2665', '\u2727', '\u2661'];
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
      for (let i = 0; i < (isSmall ? 8 : 16); i++) {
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

  /* ==========================================
     SPECIAL EFFECTS: shooting stars, cursor glow,
     spark trail, click ripples, card tilt
     ========================================== */
  function spawnShootingStar() {
    const layer = byId('shooting-stars');
    if (!layer) return;
    const star = document.createElement('span');
    star.className = 'shooting-star';
    star.style.top = (Math.random() * 45) + '%';
    star.style.left = (35 + Math.random() * 75) + '%';
    star.style.setProperty('--shoot-duration', (1.2 + Math.random() * 0.9).toFixed(2) + 's');
    layer.appendChild(star);
    setTimeout(() => star.remove(), 2600);
  }

  function initShootingStars() {
    if (reducedMotion) return;
    spawnShootingStar();
    setTimeout(spawnShootingStar, 900);
    const loop = () => {
      spawnShootingStar();
      setTimeout(loop, 1800 + Math.random() * 2800);
    };
    setTimeout(loop, 2400);
  }

  function initCursorEffects() {
    if (touchOnly || reducedMotion) return;
    const glow = byId('cursor-glow');
    let lastSpark = 0;

    window.addEventListener('pointermove', (e) => {
      if (glow) {
        glow.style.transform = 'translate(' + (e.clientX - 160) + 'px, ' + (e.clientY - 160) + 'px)';
      }
      const now = performance.now();
      if (now - lastSpark < 42) return;
      lastSpark = now;
      const spark = document.createElement('span');
      spark.className = 'cursor-spark';
      spark.style.left = e.clientX + 'px';
      spark.style.top = e.clientY + 'px';
      spark.style.setProperty('--c', TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)]);
      spark.style.setProperty('--sx', ((Math.random() - 0.5) * 34).toFixed(0) + 'px');
      spark.style.setProperty('--sy', (-12 - Math.random() * 26).toFixed(0) + 'px');
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 800);
    }, { passive: true });

    window.addEventListener('pointerdown', (e) => {
      const ripple = document.createElement('span');
      ripple.className = 'click-ripple';
      ripple.style.left = e.clientX + 'px';
      ripple.style.top = e.clientY + 'px';
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 760);

      for (let i = 0; i < 6; i++) {
        const spark = document.createElement('span');
        spark.className = 'cursor-spark';
        spark.style.left = e.clientX + 'px';
        spark.style.top = e.clientY + 'px';
        spark.style.setProperty('--c', TRAIL_COLORS[i % TRAIL_COLORS.length]);
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.6;
        const dist = 26 + Math.random() * 32;
        spark.style.setProperty('--sx', (Math.cos(angle) * dist).toFixed(0) + 'px');
        spark.style.setProperty('--sy', (Math.sin(angle) * dist).toFixed(0) + 'px');
        document.body.appendChild(spark);
        setTimeout(() => spark.remove(), 800);
      }
    }, { passive: true });
  }

  function initTilt() {
    if (touchOnly || reducedMotion) return;
    const targets = document.querySelectorAll('.gate-inner, .piece-card, .flower-card, .wish-card, .letter-card, .cake-scene');
    targets.forEach((el) => {
      el.classList.add('tilt');
      el.addEventListener('pointermove', (e) => {
        if (window.matchMedia('(hover: none)').matches) return;
        if (el.classList.contains('cake-swipe-active')) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--ry', (px * 10).toFixed(2) + 'deg');
        el.style.setProperty('--rx', (-py * 8).toFixed(2) + 'deg');
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--ry', '0deg');
        el.style.setProperty('--rx', '0deg');
      });
    });
  }

  function burstConfetti(container, opts) {
    if (!container) return;
    const o = opts || {};
    const count = o.count || 60;
    const colors = ['#22d3ee', '#8b5cf6', '#f472b6', '#ffd58a', '#7df9ff', '#c4b5fd', '#5eead4'];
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
      const raw = (v || '').trim();
      if (!raw) return '';
      const parts = raw.split(/[\/.\-\s]+/).filter(Boolean);
      if (parts.length === 3) {
        return parts[0].padStart(2, '0') + '-' + parts[1].padStart(2, '0') + '-' + parts[2];
      }
      const digits = raw.replace(/\D/g, '');
      if (digits.length === 8) return digits.slice(0, 2) + '-' + digits.slice(2, 4) + '-' + digits.slice(4);
      return raw.replace(/[\/.\s]/g, '-');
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
      const before = input.value;
      const formatted = formatAsTyped(before);
      if (formatted !== before) {
        input.value = formatted;
        input.setSelectionRange(formatted.length, formatted.length);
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
        unlocked = true;
        spawnHearts(btn);
        startMusic();
        setTimeout(() => showStage(2), 260);
      } else {
        if (error) error.textContent = 'Oops, try the birthdate: 01-01-2000';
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
      document.body.classList.add('day-theme');
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) themeMeta.setAttribute('content', '#eaf6ff');
      if (status) status.textContent = 'The lights are on! \u2728';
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
     STAGE 3: BALLOONS
     ========================================== */
  let balloonsDone = false;
  function initBalloons() {
    if (balloonsDone) return;
    balloonsDone = true;

    const field = byId('balloon-field');
    const slotRow = byId('balloon-letters-row');
    const confettiLayer = byId('balloon-confetti');
    const message = byId('balloon-message');
    const nextBtn = byId('balloon-next-btn');
    if (!field || !slotRow) return;

    const letters = CONFIG.name.toUpperCase().split('');
    const spots = [
      { x: 10, y: 12 },
      { x: 30, y: 40 },
      { x: 50, y: 10 },
      { x: 70, y: 38 },
      { x: 90, y: 14 }
    ];
    const balloonColors = [
      { color: '#22d3ee', glow: 'rgba(34, 211, 238, 0.55)' },
      { color: '#8b5cf6', glow: 'rgba(139, 92, 246, 0.6)' },
      { color: '#f472b6', glow: 'rgba(244, 114, 182, 0.55)' },
      { color: '#ffd58a', glow: 'rgba(255, 213, 138, 0.55)' },
      { color: '#5eead4', glow: 'rgba(94, 234, 212, 0.55)' }
    ];

    const slotEls = letters.map(() => {
      const slot = document.createElement('span');
      slot.className = 'slot-letter';
      slotRow.appendChild(slot);
      return slot;
    });

    let popped = 0;

    function popBalloon(balloon, index) {
      if (balloon.classList.contains('popped')) return;
      balloon.classList.add('popped');

      const fieldRect = field.getBoundingClientRect();
      const rect = balloon.getBoundingClientRect();
      const cx = rect.left - fieldRect.left + rect.width / 2;
      const cy = rect.top - fieldRect.top + rect.height * 0.45;
      const letter = letters[index];

      if (confettiLayer) {
        for (let k = 0; k < 12; k++) {
          const p = document.createElement('span');
          p.className = 'pop-particle';
          const c = PALETTE[(index + k) % PALETTE.length];
          p.style.left = cx + 'px';
          p.style.top = cy + 'px';
          p.style.background = c;
          p.style.color = c;
          const angle = (Math.PI * 2 * k) / 12 + Math.random() * 0.5;
          const dist = 34 + Math.random() * 48;
          p.style.setProperty('--tx', (Math.cos(angle) * dist).toFixed(0) + 'px');
          p.style.setProperty('--ty', (Math.sin(angle) * dist - 16).toFixed(0) + 'px');
          confettiLayer.appendChild(p);
          setTimeout(() => p.remove(), 900);
        }

        const fly = document.createElement('span');
        fly.className = 'fly-letter';
        fly.textContent = letter;
        fly.style.left = cx + 'px';
        fly.style.top = cy + 'px';
        fly.style.transform = 'translate(-50%, -50%)';
        confettiLayer.appendChild(fly);
        setTimeout(() => fly.remove(), 1000);
      }

      const slotIndex = index;
      setTimeout(() => {
        slotEls[slotIndex].textContent = letter;
        slotEls[slotIndex].classList.add('revealed');
      }, 260);

      popped++;
      if (popped >= letters.length) {
        if (message) {
          message.textContent = "It's " + CONFIG.name + '! \uD83C\uDF89';
          message.classList.add('show');
        }
        if (confettiLayer) burstConfetti(confettiLayer, { count: 70 });
        if (nextBtn) {
          setTimeout(() => {
            nextBtn.classList.remove('hidden');
            nextBtn.classList.add('ready-pulse');
            nextBtn.disabled = false;
          }, 500);
        }
      }
    }

    letters.forEach((letter, i) => {
      const spot = spots[i % spots.length];
      const palette = balloonColors[i % balloonColors.length];
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'balloon';
      b.style.setProperty('--x', spot.x + '%');
      b.style.setProperty('--y', spot.y + '%');
      b.style.setProperty('--balloon-color', palette.color);
      b.style.setProperty('--balloon-glow', palette.glow);
      b.style.setProperty('--float-dur', (4.6 + Math.random() * 2.4).toFixed(2) + 's');
      b.style.setProperty('--float-delay', (Math.random() * 2).toFixed(2) + 's');
      b.style.setProperty('--sway', (2 + Math.random() * 3).toFixed(1) + 'deg');
      b.setAttribute('aria-label', 'Pop balloon ' + (i + 1));
      b.innerHTML = '<span class="balloon-shape"><span class="balloon-shine"></span></span><span class="balloon-knot"></span><span class="balloon-string"></span>';
      b.addEventListener('click', (e) => {
        e.preventDefault();
        popBalloon(b, i);
      });
      field.appendChild(b);
    });
  }

  /* ==========================================
     STAGE 4: CAKE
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
      if (e.target.closest('.candle') && candlesOut < candles.length) return;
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
      setTimeout(() => showStage(5), 1800);
    }
  }

  /* ==========================================
     STAGE 8: LETTER (reveal animation)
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

    const step = reducedMotion ? 30 : (items.length > 12 ? 240 : 450);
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
      const chars = ['\u2726', '\u2665', '\u2727', '\u2734'];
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
    initShootingStars();
    initCursorEffects();
    initTilt();
    wireNavButtons();
    initGate();
    window.addEventListener('pointerdown', () => {
      if (unlocked && !musicStarted) startMusic();
    }, { passive: true });
    showStage(1);
    window.scrollTo(0, 0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
