/* Dar Desk mascot "Pip" — a small procedural three.js companion resting on a
   giant Run key (echoes the site's primary CTA).
   Decorative. three.js loads lazily from CDN; on any failure (import, WebGL,
   context loss) the CSS illustration in .hero returns as the fallback.
   Each page load randomizes: body hue, accessory, floating props, greeting. */
'use strict';
(function () {
  const stage = document.getElementById('mascot-stage');
  const bubble = document.getElementById('mascot-bubble');
  const line = document.getElementById('mascot-line');
  const status = document.getElementById('mascot-status');
  const hero = stage && stage.closest('.hero');
  if (!stage || !hero || !window.WebGLRenderingContext) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 860px)');
  const darkScheme = window.matchMedia('(prefers-color-scheme: dark)');
  const IMPORT_URL = 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.min.js';
  const PALETTE = [0xffb7a8, 0xa8e6cf, 0xc3b1ff, 0xffe08a, 0xffb3d9, 0xa8d8ff];
  const PROP_COLORS = [0xffc9b8, 0xffb7c8, 0xffda83, 0xa9d9c2, 0xabcff7];
  const ACCESSORIES = ['sprout', 'star', 'scarf', 'heartTag'];
  const INNER = 0x2b2b33;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const easeOutBack = (k) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };

  let THREE = null;
  let renderer = null, scene = null, camera = null;
  let body = null, keyGroup = null, keyCap = null, keyBase = null, accGroup = null;
  const eyes = [];   // {white, pupil, spark, x0, y0, px, py}
  const props = [];  // {mesh, y0, ampY, ampX, speed, phase, rot}
  let hearts = [];
  let rafId = null;
  let onScreen = true;
  let last = 0;
  let petStart = -1;
  let petted = false;
  let blinkT = 0;
  let nextBlink = performance.now() + rnd(1800, 3600);
  let bubbleTimer = null;
  let dict = null;
  let activeLineKey = null;
  let lastLineKey = null;
  const BOB_AMP = rnd(0.025, 0.045);
  const BOB_PERIOD = rnd(3.2, 4.4);
  const BODY_TILT = rnd(-0.07, 0.07); // ±4°
  const BODY_REST = { x: 1, y: 0.9, z: 0.95 };
  const BODY_Y = 0.3;
  const KEY_Y = -0.55;
  const pointer = { x: 0, y: 0 };
  const gaze = { x: 0, y: 0 };

  /* ---------- i18n ---------- */
  function lineKeys(prefixRe) {
    if (!dict) return [];
    return Object.keys(dict).filter((k) => prefixRe.test(k)).sort();
  }
  function showLine(key) {
    activeLineKey = key;
    const text = dict ? dict[key] : '';
    if (!text) return;
    if (line) line.textContent = text;               // mobile row (kept in flow)
    if (!mobile.matches && bubble) {                 // desktop speech bubble
      bubble.textContent = text;
      bubble.classList.add('is-show');
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => bubble.classList.remove('is-show'), 2400);
    }
    if (status) status.textContent = text;           // screen-reader response
  }
  function speak(prefixRe) {
    const keys = lineKeys(prefixRe);
    if (!keys.length) return;
    let key = pick(keys);
    if (keys.length > 1 && key === lastLineKey) key = keys[(keys.indexOf(key) + 1) % keys.length];
    lastLineKey = key;
    showLine(key);
  }
  window.addEventListener('dardesk:i18n', (e) => {
    dict = (e.detail && e.detail.dict) || dict;
    if (!dict) return;
    stage.setAttribute('aria-label', dict['mascot.pet'] || dict['mascot.g1'] || 'mascot');
    if (activeLineKey) showLine(activeLineKey); // re-translate the active line in both displays
  });

  /* ---------- shapes ---------- */
  function starShape(size) {
    const shape = new THREE.Shape();
    const points = 5;
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 ? size * 0.45 : size;
      const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
    }
    shape.closePath();
    return shape;
  }
  function heartShape(s) {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.32 * s);
    shape.bezierCurveTo(0.58 * s, 0.12 * s, 0.34 * s, 0.58 * s, 0, 0.26 * s);
    shape.bezierCurveTo(-0.34 * s, 0.58 * s, -0.58 * s, 0.12 * s, 0, -0.32 * s);
    return shape;
  }
  function playShape(s) {
    const shape = new THREE.Shape();
    shape.moveTo(-0.3 * s, -0.24 * s);
    shape.lineTo(-0.3 * s, 0.24 * s);
    shape.lineTo(0.3 * s, 0);
    shape.closePath();
    return shape;
  }
  function mat(color, opts) {
    return new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55, metalness: 0 }, opts || {}));
  }
  function accentHex() {
    try {
      const v = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
      return v || '#1565c0';
    } catch (e) { return '#1565c0'; }
  }

  /* ---------- scene ---------- */
  function buildScene() {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile.matches ? 1.5 : 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setSize(stage.clientWidth || 290, stage.clientHeight || 290, false);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    stage.appendChild(renderer.domElement);

    scene = new THREE.Scene();
    scene.background = null;
    camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 1.15, 5.3);
    camera.lookAt(0, -0.05, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 1.2));
    const key1 = new THREE.DirectionalLight(0xfff0dd, 2.2);
    key1.position.set(2.5, 3, 4);
    scene.add(key1);
    const fill = new THREE.DirectionalLight(0xcfe0ff, 0.7);
    fill.position.set(-3, -1, 2);
    scene.add(fill);

    const bodyColor = pick(PALETTE);
    const bodyMat = mat(bodyColor, { roughness: 0.42 });
    body = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), bodyMat);
    body.position.set(0, BODY_Y, -0.15);
    body.rotation.z = BODY_TILT;
    body.scale.set(BODY_REST.x, BODY_REST.y, BODY_REST.z);
    scene.add(body);

    const earGeo = new THREE.SphereGeometry(0.3, 24, 18);
    const earL = new THREE.Mesh(earGeo, bodyMat);
    earL.position.set(-0.5, 0.78, -0.05);
    earL.scale.set(0.9, 1.3, 0.6);
    earL.rotation.z = 0.28;
    const earR = new THREE.Mesh(earGeo, bodyMat);
    earR.position.set(0.5, 0.78, -0.05);
    earR.scale.set(0.9, 1.3, 0.6);
    earR.rotation.z = -0.28;
    body.add(earL, earR);

    // facial features sit ON the scaled ellipsoid (z pushed to ~1.0 surface)
    function addEye(x) {
      const white = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), mat(0xffffff, { roughness: 0.25 }));
      white.position.set(x, 0.16, 0.88);
      white.scale.set(1, 1, 0.55);
      body.add(white);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.085, 20, 14), mat(INNER, { roughness: 0.3 }));
      pupil.position.set(x, 0.16, 0.97);
      body.add(pupil);
      const spark = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      spark.position.set(x + 0.03, 0.2, 1.0);
      body.add(spark);
      eyes.push({ white, pupil, spark, x0: x, y0: 0.16, px: x, py: 0.16 });
    }
    addEye(-0.33);
    addEye(0.33);

    const cheekGeo = new THREE.SphereGeometry(0.1, 16, 12);
    const cheekMat = new THREE.MeshStandardMaterial({ color: 0xffa7b6, roughness: 0.7, transparent: true, opacity: 0.85 });
    for (const x of [-0.52, 0.52]) {
      const cheek = new THREE.Mesh(cheekGeo, cheekMat);
      cheek.position.set(x, -0.1, 0.8);
      cheek.scale.set(1.3, 0.8, 0.4);
      body.add(cheek);
    }
    const smile = new THREE.Mesh(
      new THREE.TorusGeometry(0.09, 0.02, 10, 22, Math.PI),
      new THREE.MeshBasicMaterial({ color: INNER })
    );
    smile.position.set(0, -0.08, 1.0);
    smile.rotation.x = Math.PI;
    body.add(smile);

    // random accessory
    accGroup = null;
    const kind = pick(ACCESSORIES);
    const side = Math.random() < 0.5 ? -1 : 1;
    const tilt = rnd(-0.21, 0.21);
    if (kind === 'sprout') {
      accGroup = new THREE.Group();
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.22, 8), mat(0x6da75e));
      stem.position.set(side * 0.22, 1, 0);
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), mat(0x8fce7d));
      leaf.scale.set(1, 0.45, 0.7);
      leaf.position.set(side * 0.34, 1.16, 0);
      leaf.rotation.z = -side * 0.5 + tilt;
      accGroup.add(stem, leaf);
    } else if (kind === 'star') {
      accGroup = new THREE.Mesh(
        new THREE.ExtrudeGeometry(starShape(0.2), { depth: 0.06, bevelEnabled: false }),
        mat(0xffd166, { roughness: 0.35 })
      );
      accGroup.position.set(side * 0.42, 0.98, 0.25);
      accGroup.rotation.z = tilt;
    } else if (kind === 'scarf') {
      accGroup = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.12, 14, 40), mat(0xe56b6f));
      ring.rotation.x = Math.PI / 2 - 0.25;
      ring.position.y = -0.35;
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.4, 0.07), mat(0xe56b6f));
      tail.position.set(side * 0.45, -0.62, 0.75);
      tail.rotation.z = side * 0.3;
      accGroup.add(ring, tail);
    } else {
      accGroup = new THREE.Mesh(
        new THREE.ExtrudeGeometry(heartShape(0.22), { depth: 0.05, bevelEnabled: false }),
        mat(0xf4788a, { roughness: 0.4 })
      );
      accGroup.position.set(-side * 0.32, 0.3, 0.88);
      accGroup.rotation.z = 0.15 + tilt;
    }
    body.add(accGroup);

    // the giant Run key
    keyGroup = new THREE.Group();
    keyGroup.position.set(0, KEY_Y, 0.8);
    keyGroup.rotation.x = -0.06;
    const accent = new THREE.Color(accentHex());
    keyBase = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.1, 1.58), mat(accent.clone().multiplyScalar(0.62), { roughness: 0.5 }));
    keyBase.position.y = -0.14;
    keyCap = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.24, 1.5), mat(accent, { roughness: 0.35 }));
    keyCap.position.y = 0.05;
    const keySymbol = new THREE.Mesh(
      new THREE.ExtrudeGeometry(playShape(1), { depth: 0.05, bevelEnabled: false }),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    keySymbol.rotation.x = -Math.PI / 2;
    keySymbol.position.set(0, 0.22, 0);
    keyGroup.add(keyBase, keyCap, keySymbol);
    scene.add(keyGroup);

    // paws resting on the key
    const pawGeo = new THREE.SphereGeometry(0.15, 20, 14);
    for (const x of [-0.33, 0.33]) {
      const paw = new THREE.Mesh(pawGeo, bodyMat);
      paw.position.set(x, -0.3, 0.72);
      paw.scale.set(1.1, 0.75, 1);
      scene.add(paw);
    }

    // floating props: both sides, translucent, non-overlapping after drift
    const count = mobile.matches ? 2 + Math.floor(rnd(0, 2)) : 4 + Math.floor(rnd(0, 4));
    const placed = [];
    let guard = 0;
    while (placed.length < count && guard < 30) {
      guard++;
      const sign = placed.length % 2 === 0 ? -1 : 1;
      const x = sign * rnd(1.15, 1.45);
      const y = rnd(-0.85, 1.25);
      const z = rnd(-0.9, -1.6);
      if (placed.some((p) => Math.hypot(p.x - x, p.y - y) < 0.42)) continue;
      placed.push({ x, y, z });
      const roll = Math.random();
      const kind2 = roll < 0.45 ? 'blob' : roll < 0.75 ? 'heart' : 'star';
      const geoOpts = { depth: 0.05, bevelEnabled: false };
      let mesh;
      if (kind2 === 'heart') mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(heartShape(rnd(0.09, 0.16)), geoOpts), null);
      else if (kind2 === 'star') mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(starShape(rnd(0.1, 0.17)), geoOpts), null);
      else mesh = new THREE.Mesh(new THREE.SphereGeometry(rnd(0.055, 0.14), 18, 12), null);
      mesh.material = mat(pick(PROP_COLORS), { transparent: true, opacity: rnd(0.42, 0.72), depthWrite: false, roughness: 0.6 });
      mesh.position.set(x, y, z);
      mesh.rotation.z = rnd(0, Math.PI * 2);
      scene.add(mesh);
      props.push({ mesh, y0: y, ampY: rnd(0.03, 0.08), ampX: rnd(0.015, 0.055), speed: (Math.PI * 2) / rnd(3.5, 7), phase: rnd(0, Math.PI * 2), rot: rnd(-0.22, 0.22) });
    }

    // burst hearts pool
    hearts = [];
    const heartGeo = new THREE.ExtrudeGeometry(heartShape(0.075), { depth: 0.03, bevelEnabled: false });
    for (let i = 0; i < 8; i++) {
      const mesh = new THREE.Mesh(heartGeo, new THREE.MeshBasicMaterial({ color: 0xff7d9c, transparent: true, opacity: 0, depthWrite: false }));
      mesh.visible = false;
      scene.add(mesh);
      hearts.push({ mesh, t: 0, dur: rnd(0.75, 1.15), vx: 0, vz: 0, active: false });
    }

    resize();
  }

  function resize() {
    if (!renderer) return;
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (reduced.matches) renderOnce();
  }

  function resetPose() {
    if (!body) return;
    petStart = -1;
    blinkT = 0;
    body.scale.set(BODY_REST.x, BODY_REST.y, BODY_REST.z);
    body.position.set(0, BODY_Y, -0.15);
    body.rotation.z = BODY_TILT;
    if (keyGroup) keyGroup.position.y = KEY_Y;
    for (const h of hearts) { h.active = false; h.mesh.visible = false; }
    for (const eye of eyes) {
      eye.pupil.position.set(eye.px, eye.py, 0.97);
      eye.white.scale.y = 1;
      eye.pupil.scale.y = 1;
      eye.spark.visible = true;
    }
  }

  /* ---------- interaction ---------- */
  function pet() {
    petted = true;
    speak(/^mascot\.p\d/);
    if (reduced.matches) return;
    petStart = performance.now();
    const need = 5 + Math.floor(rnd(0, 4));
    const fan = rnd(0, 0.6);
    let spawned = 0;
    for (const h of hearts) {
      if (spawned >= need) break;
      h.active = true; // recycled freely: rapid petting reuses the pool
      h.t = 0;
      h.dur = rnd(0.75, 1.15);
      const angle = -Math.PI / 2 + fan + (spawned / Math.max(1, need - 1)) * Math.PI * 0.9;
      h.vx = Math.cos(angle) * rnd(0.5, 0.9);
      h.vz = rnd(-0.1, 0.1);
      h.mesh.visible = true;
      h.mesh.position.set(rnd(-0.3, 0.3), 0.75, 0.45);
      h.mesh.scale.setScalar(rnd(0.6, 1.15));
      h.mesh.rotation.set(0, rnd(0, Math.PI * 2), rnd(-0.3, 0.3));
      spawned++;
    }
  }
  stage.addEventListener('click', pet);
  window.addEventListener('pointermove', (e) => {
    if (!onScreen || document.hidden || reduced.matches) return;
    const rect = stage.getBoundingClientRect();
    if (!rect.width) return;
    pointer.x = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
    pointer.y = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
  }, { passive: true });
  window.addEventListener('pointerleave', () => { pointer.x = 0; pointer.y = 0; });

  /* ---------- loop ---------- */
  function frame(now) {
    if (!onScreen || document.hidden) { rafId = null; return; } // IO/visibility restart the loop
    rafId = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    const t = now / 1000;

    body.position.y = BODY_Y + Math.sin((t * Math.PI * 2) / BOB_PERIOD) * BOB_AMP;
    body.rotation.z = BODY_TILT + Math.sin((t * Math.PI * 2) / BOB_PERIOD + 1.2) * 0.026;

    if (petStart > 0) {
      const e = (now - petStart) / 1000;
      let sx = 1, sy = 1, sz = 1, lift = 0, depress = 0;
      if (e < 0.1) { const k = e / 0.1; sx = 1 + 0.09 * k; sy = 1 - 0.05 * k; sz = 1 + 0.11 * k; depress = 0.065 * k; }
      else if (e < 0.24) { const k = (e - 0.1) / 0.14; sx = 1.09 - 0.15 * k; sy = 0.95 + 0.15 * k; sz = 1.11 - 0.14 * k; depress = 0.065 * (1 - 0.6 * k); lift = 0.09 * k; }
      else if (e < 0.44) { const k = (e - 0.24) / 0.2; const eb = easeOutBack(k); sx = 0.94 + 0.06 * eb; sy = 1.1 - 0.1 * eb; sz = 1.11 - 0.11 * eb; depress = 0.026 * (1 - eb); lift = 0.09 * (1 - eb); }
      else { petStart = -1; }
      body.scale.set(BODY_REST.x * sx, BODY_REST.y * sy, BODY_REST.z * sz);
      body.position.y = BODY_Y + Math.sin((t * Math.PI * 2) / BOB_PERIOD) * BOB_AMP + lift;
      keyGroup.position.y = KEY_Y - depress;
    }

    const gx = Math.max(-0.045, Math.min(0.045, pointer.x * 0.05));
    const gy = Math.max(-0.03, Math.min(0.03, -pointer.y * 0.035));
    gaze.x += (gx - gaze.x) * Math.min(1, dt * 10);
    gaze.y += (gy - gaze.y) * Math.min(1, dt * 10);
    for (const eye of eyes) {
      eye.pupil.position.x = eye.px + gaze.x;
      eye.pupil.position.y = eye.py + gaze.y;
      eye.spark.position.x = eye.x0 + 0.03 + gaze.x;
      eye.spark.position.y = eye.y0 + 0.04 + gaze.y;
    }
    if (now > nextBlink) { blinkT = 0.14; nextBlink = now + rnd(3000, 6000); }
    if (blinkT > 0) {
      blinkT = Math.max(0, blinkT - dt);
      const k = blinkT / 0.14;
      const lid = 1 - 0.92 * Math.sin(k * Math.PI);
      for (const eye of eyes) { eye.white.scale.y = lid; eye.pupil.scale.y = lid; eye.spark.visible = lid > 0.5; }
    } else {
      for (const eye of eyes) { eye.white.scale.y = 1; eye.pupil.scale.y = 1; eye.spark.visible = true; }
    }

    for (const p of props) {
      p.mesh.position.y = p.y0 + Math.sin(t * p.speed + p.phase) * p.ampY;
      p.mesh.position.x += Math.sin(t * p.speed * 0.8 + p.phase) * p.ampX * dt;
      p.mesh.rotation.z += p.rot * dt;
    }
    for (const h of hearts) {
      if (!h.active) continue;
      h.t += dt;
      h.mesh.position.y += dt * 0.85;
      h.mesh.position.x += h.vx * dt;
      h.mesh.position.z += h.vz * dt;
      h.mesh.rotation.y += dt * 2;
      h.mesh.material.opacity = Math.max(0, 1 - h.t / h.dur);
      if (h.t >= h.dur) { h.active = false; h.mesh.visible = false; }
    }

    renderer.render(scene, camera);
  }
  function renderOnce() {
    if (!renderer || !body) return;
    renderer.render(scene, camera);
  }
  function startLoop() {
    if (rafId !== null) return;
    if (reduced.matches || !onScreen || document.hidden) { renderOnce(); return; }
    last = performance.now();
    rafId = requestAnimationFrame(frame);
  }
  function stopLoop() {
    if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
  }
  function showFallback() {
    stopLoop();
    hero.classList.remove('mascot-on');
    if (bubble) bubble.classList.remove('is-show');
    stage.disabled = true;
  }

  /* ---------- theme / lifecycle ---------- */
  function applyTheme() {
    if (!keyCap) return;
    const accent = new THREE.Color(accentHex());
    keyCap.material.color.copy(accent);
    keyBase.material.color.copy(accent).multiplyScalar(0.62);
    if (!rafId) renderOnce();
  }
  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  darkScheme.addEventListener?.('change', applyTheme);

  async function boot() {
    stage.disabled = true; // not clickable until the scene exists
    let mod = null;
    try {
      mod = await import(IMPORT_URL);
    } catch (e) {
      stage.disabled = false;
      return; // CSS illustration remains
    }
    THREE = mod;
    hero.classList.add('mascot-on');
    try {
      buildScene();
    } catch (e) {
      showFallback();
      return;
    }
    stage.disabled = false;
    window.addEventListener('resize', resize);
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(stage);
    if (typeof IntersectionObserver !== 'undefined') {
      new IntersectionObserver((entries) => {
        onScreen = entries[0].isIntersecting;
        if (onScreen) startLoop(); else stopLoop();
      }).observe(hero);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop(); else startLoop();
    });
    renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); showFallback(); });
    reduced.addEventListener?.('change', () => { resetPose(); stopLoop(); startLoop(); });

    setTimeout(() => { if (!petted) speak('mascot.g'); }, 900);
    startLoop();
  }
  boot();
})();
