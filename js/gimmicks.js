// Billy the Hood Dog — small extra touches
// 1) a paw-print cursor trail
// 2) tap-to-reveal support for the redacted case-file text (hover already
//    works via CSS; this adds a click/tap toggle for touch devices)
// 3) a "Loot Secured" stamp + confetti burst when a PFP is downloaded

(function () {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // ---------------------------------------------------------------------
  // 1) Paw-print cursor trail
  // ---------------------------------------------------------------------
  if (!prefersReducedMotion) {
    const PAW_INTERVAL_MS = 90;
    const PAW_LIFETIME_MS = 850;
    let lastPawAt = 0;
    let pawSide = 1; // alternate left/right for a little "walking" feel

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return; // skip touch/pen
      const now = performance.now();
      if (now - lastPawAt < PAW_INTERVAL_MS) return;
      lastPawAt = now;

      const paw = document.createElement('span');
      paw.className = 'paw-trail';
      paw.textContent = '🐾';
      paw.style.left = e.clientX + 'px';
      paw.style.top = e.clientY + 'px';
      paw.style.setProperty('--r', pawSide * 18 + 'deg');
      pawSide *= -1;

      document.body.appendChild(paw);
      setTimeout(() => paw.remove(), PAW_LIFETIME_MS);
    });
  }

  // ---------------------------------------------------------------------
  // 2) Redacted case-file passages — tap/click toggle for touch devices
  //    (desktop already gets this via :hover / :focus in CSS)
  // ---------------------------------------------------------------------
  document.querySelectorAll('.redacted').forEach((el) => {
    el.addEventListener('click', () => {
      el.classList.toggle('revealed');
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.classList.toggle('revealed');
      }
    });
  });

  // ---------------------------------------------------------------------
  // 3) "Loot Secured" stamp + confetti on PFP download
  // ---------------------------------------------------------------------
  const lootFx = document.getElementById('lootFx');
  const lootStamp = document.getElementById('lootStamp');

  function spawnConfetti(container, count) {
    const colors = ['#8cff3b', '#ffd23f', '#e9e2c8', '#4e9a1e'];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      const angle = Math.random() * Math.PI * 2;
      const distance = 90 + Math.random() * 110;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance - 40; // slight upward bias
      const rot = (Math.random() * 720 - 360) + 'deg';
      piece.style.setProperty('--tx', tx + 'px');
      piece.style.setProperty('--ty', ty + 'px');
      piece.style.setProperty('--r', rot);
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.12) + 's';
      container.appendChild(piece);
      piece.addEventListener('animationend', () => piece.remove());
    }
  }

  window.addEventListener('billy:pfp-downloaded', () => {
    if (!lootFx || !lootStamp) return;

    if (prefersReducedMotion) {
      // still confirm success, just without the motion
      lootStamp.classList.add('show-static');
      setTimeout(() => lootStamp.classList.remove('show-static'), 1400);
      return;
    }

    lootStamp.classList.remove('show');
    // force reflow so the animation can restart on repeated downloads
    void lootStamp.offsetWidth;
    lootStamp.classList.add('show');
    spawnConfetti(lootFx, 26);

    setTimeout(() => lootStamp.classList.remove('show'), 1700);
  });
})();
