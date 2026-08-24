/* ================================================================
   DIGITAL BIRTHDAY BOOK — INTERACTION ENGINE
   Page-Turn + Touch/Swipe + Wheel + Keyboard + Stats Animation
   ================================================================ */

(function () {
  'use strict';

  /* ============================================================
     CONFIGURATION
     ============================================================ */
  const TOTAL_PAGES = 6;
  const TURN_MS = 800;          // must match CSS --turn-ms
  const SWIPE_MIN = 40;         // px threshold
  const WHEEL_COOLDOWN = 650;   // ms between wheel events

  /* ============================================================
     STATE
     ============================================================ */
  let currentPage = 1;
  let animating = false;
  let touchX0 = 0;
  let touchY0 = 0;
  let touchT0 = 0;
  let lastWheel = 0;
  let hintTimer = null;
  let statsRevealed = false;
  let audioCtx = null;

  /* ============================================================
     PAGE-TURN SOUND EFFECT (Web Audio API — no external files)
     ============================================================ */
  function playPageTurnSound() {
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }

      var ctx = audioCtx;
      var duration = 0.35;
      var sampleRate = ctx.sampleRate;
      var bufLen = Math.floor(sampleRate * duration);
      var buf = ctx.createBuffer(1, bufLen, sampleRate);
      var data = buf.getChannelData(0);

      // Generate shaped noise that mimics paper rustling
      for (var i = 0; i < bufLen; i++) {
        var t = i / sampleRate;
        // Envelope: fast attack, quick decay, slight sustain, fade out
        var env;
        if (t < 0.02) {
          env = t / 0.02;                          // attack
        } else if (t < 0.08) {
          env = 1.0 - (t - 0.02) / 0.06 * 0.4;   // initial decay
        } else if (t < 0.2) {
          env = 0.6 - (t - 0.08) / 0.12 * 0.25;  // sustain/rustle
        } else {
          env = 0.35 * (1 - (t - 0.2) / (duration - 0.2)); // fade out
        }
        data[i] = (Math.random() * 2 - 1) * env;
      }

      var src = ctx.createBufferSource();
      src.buffer = buf;

      // Bandpass filter to make it sound like paper, not static
      var bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 2800;
      bp.Q.value = 0.6;

      // Highpass to remove low rumble
      var hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 600;

      var gain = ctx.createGain();
      gain.gain.value = 0.18;

      src.connect(bp);
      bp.connect(hp);
      hp.connect(gain);
      gain.connect(ctx.destination);

      src.start();
    } catch (e) {
      // Audio not supported — fail silently
    }
  }

  /* ============================================================
     DOM
     ============================================================ */
  const pages    = document.querySelectorAll('.page');
  const pageCur  = document.getElementById('pageCurrent');
  const btnPrev  = document.getElementById('navPrev');
  const btnNext  = document.getElementById('navNext');
  const hint     = document.getElementById('swipeHint');
  const bookBox  = document.getElementById('bookContainer');

  /* ============================================================
     INIT
     ============================================================ */
  function boot() {
    syncClasses();
    syncNav();
    bindTouch();
    bindWheel();
    bindKeys();
    bindButtons();

    // Show swipe hint on touch devices
    if (isTouch()) {
      hintTimer = setTimeout(showHint, 2200);
    }
  }

  /* ============================================================
     PAGE CLASS MANAGEMENT
     ============================================================ */
  function syncClasses() {
    pages.forEach(function (p, i) {
      var n = i + 1;
      p.classList.remove('active', 'turned', 'below', 'turning');
      p.style.transform = '';

      if (n < currentPage) {
        p.classList.add('turned');
        p.style.zIndex = n;
      } else if (n === currentPage) {
        p.classList.add('active');
        p.style.zIndex = TOTAL_PAGES + 10;
      } else {
        p.classList.add('below');
        p.style.zIndex = TOTAL_PAGES - n;
      }
    });
  }

  function syncNav() {
    pageCur.textContent = String(currentPage).padStart(2, '0');
    btnPrev.classList.toggle('disabled', currentPage <= 1);
    btnNext.classList.toggle('disabled', currentPage >= TOTAL_PAGES);
  }

  /* ============================================================
     PAGE TURNING
     ============================================================ */
  function nextPage() {
    if (animating || currentPage >= TOTAL_PAGES) return;

    // If page content is scrollable and user hasn't scrolled to bottom, let them scroll
    var inner = pages[currentPage - 1].querySelector('.page-inner');
    if (inner && inner.scrollHeight > inner.clientHeight + 5) {
      var gap = inner.scrollHeight - inner.scrollTop - inner.clientHeight;
      if (gap > 15) return;
    }

    animating = true;
    hideHint();
    playPageTurnSound();

    var el = pages[currentPage - 1];
    el.classList.add('turning');
    el.style.zIndex = TOTAL_PAGES + 20;
    el.style.transform = 'rotateY(-180deg)';

    setTimeout(function () {
      el.classList.remove('turning', 'active');
      el.classList.add('turned');
      el.style.transform = '';

      currentPage++;
      syncClasses();
      syncNav();
      onEnter(currentPage);
      animating = false;
    }, TURN_MS);
  }

  function prevPage() {
    if (animating || currentPage <= 1) return;

    // If page content scrolled, let user scroll back up first
    var curInner = pages[currentPage - 1].querySelector('.page-inner');
    if (curInner && curInner.scrollHeight > curInner.clientHeight + 5) {
      if (curInner.scrollTop > 15) return;
    }

    animating = true;
    playPageTurnSound();

    var el = pages[currentPage - 2];
    el.style.zIndex = TOTAL_PAGES + 20;
    el.classList.remove('turned');
    el.classList.add('turning');
    el.style.transform = 'rotateY(-180deg)';

    // Force reflow then animate back
    void el.offsetHeight;

    requestAnimationFrame(function () {
      el.style.transform = 'rotateY(0deg)';
    });

    setTimeout(function () {
      el.classList.remove('turning');
      el.style.transform = '';

      currentPage--;
      syncClasses();
      syncNav();
      onEnter(currentPage);
      animating = false;
    }, TURN_MS);
  }

  /* ============================================================
     ON PAGE ENTER — trigger page-specific effects
     ============================================================ */
  function onEnter(num) {
    if (num === 2) revealStats();
  }

  /* ============================================================
     TOUCH / SWIPE
     ============================================================ */
  function bindTouch() {
    bookBox.addEventListener('touchstart', function (e) {
      if (animating) return;
      var t = e.touches[0];
      touchX0 = t.clientX;
      touchY0 = t.clientY;
      touchT0 = Date.now();
    }, { passive: true });

    bookBox.addEventListener('touchend', function (e) {
      if (animating) return;
      var t = e.changedTouches[0];
      var dx = t.clientX - touchX0;
      var dy = t.clientY - touchY0;
      var dt = Date.now() - touchT0;

      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > SWIPE_MIN && dt < 600) {
        if (dx < 0) nextPage();
        else prevPage();
        e.preventDefault();
      }
    }, { passive: false });
  }

  /* ============================================================
     MOUSE WHEEL / TRACKPAD
     ============================================================ */
  function bindWheel() {
    document.addEventListener('wheel', function (e) {
      if (animating) return;
      var now = Date.now();
      if (now - lastWheel < WHEEL_COOLDOWN) return;

      // Respect inner scroll
      var inner = pages[currentPage - 1].querySelector('.page-inner');
      if (inner && inner.scrollHeight > inner.clientHeight + 5) {
        var top = inner.scrollTop;
        var bot = inner.scrollHeight - top - inner.clientHeight;
        if (e.deltaY > 0 && bot > 15) return;
        if (e.deltaY < 0 && top > 15) return;
      }

      e.preventDefault();
      lastWheel = now;
      if (e.deltaY > 0) nextPage();
      else if (e.deltaY < 0) prevPage();
    }, { passive: false });
  }

  /* ============================================================
     KEYBOARD
     ============================================================ */
  function bindKeys() {
    document.addEventListener('keydown', function (e) {
      if (animating) return;
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
        case 'PageDown':
          e.preventDefault();
          nextPage();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault();
          prevPage();
          break;
      }
    });
  }

  /* ============================================================
     NAV BUTTONS
     ============================================================ */
  function bindButtons() {
    btnPrev.addEventListener('click', prevPage);
    btnNext.addEventListener('click', nextPage);
  }

  /* ============================================================
     STATS REVEAL ANIMATION
     ============================================================ */
  function revealStats() {
    if (statsRevealed) return;
    statsRevealed = true;

    var rows = document.querySelectorAll('.stat-row');
    rows.forEach(function (row, i) {
      var d = parseInt(row.dataset.delay || 0, 10) * 110;
      setTimeout(function () {
        row.classList.add('animate-in');
      }, d + 150);
    });
  }

  /* ============================================================
     SWIPE HINT
     ============================================================ */
  function showHint() {
    if (currentPage > 1) return;
    hint.classList.add('visible');
    setTimeout(hideHint, 4500);
  }

  function hideHint() {
    hint.classList.remove('visible');
    if (hintTimer) { clearTimeout(hintTimer); hintTimer = null; }
  }

  /* ============================================================
     UTILS
     ============================================================ */
  function isTouch() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }

  /* ============================================================
     AUDIO HOOKS — Ready for optional narration
     ============================================================
     To add narration later:

     1. Create an 'audio/' folder next to index.html
     2. Place audio files:  audio/page1.mp3, audio/page2.mp3, etc.
     3. Uncomment the code below
     4. Call playNarration(pageNum) inside onEnter()

     const AUDIO_MAP = {
       1: 'audio/page1.mp3',
       2: 'audio/page2.mp3',
       3: 'audio/page3.mp3',
       4: 'audio/page4.mp3',
       5: 'audio/page5.mp3',
       6: 'audio/page6.mp3',
     };
     let activeAudio = null;

     function playNarration(pageNum) {
       if (activeAudio) { activeAudio.pause(); activeAudio = null; }
       const src = AUDIO_MAP[pageNum];
       if (!src) return;
       activeAudio = new Audio(src);
       activeAudio.volume = 0.8;
       activeAudio.play().catch(function(){});
     }
  */

  /* ============================================================
     BOOT
     ============================================================ */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})();
