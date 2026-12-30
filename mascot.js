/* Dar Desk mascot — a procedural three.js companion on a giant Run key.
   Per page load randomizes: pet species (cat/bunny/bear/chick/panda),
   body hue, accessory (7 kinds + none), Taiwan-themed environment
   (cozy sky / Pingxi sky lanterns / Jiufen lantern row / Taipei 101),
   floating props, and greeting line. Decorative; three.js loads lazily
   from CDN and any failure falls back to the CSS illustration. */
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
  const SPECIES = ['cat', 'cat', 'bunny', 'bear', 'chick', 'panda'];
  const ENVS = ['sky', 'lanterns', 'jiufen', 'taipei101'];
  const ACCESSORIES = ['sprout', 'star', 'scarf', 'heartTag', 'boba', 'headphones', 'glasses', 'none'];
  const INNER = 0x2b2b33;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const easeOutBack = (k) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };

  let THREE = null;
  let renderer = null, scene = null, camera = null;
  let body = null, bodyMat = null, earPair = null, earL = null, earR = null;
  let earBaseL = 0, earBaseR = 0;
  let keyGroup = null, keyCap = null, keyBase = null, contact = null;
  let accGroup = null, happyL = null, happyR = null;
  const eyes = [];
  const props = [];
  const envUpdaters = [];
  const hearts = [];
  let burst = null;
  let rafId = null;
  let onScreen = true;
  let last = 0;
  let petStart = -1;
  let petted = false;
  let lastPetAt = 0;
  let streak = 0;
  let blinkT = 0;
  let nextBlink = performance.now() + rnd(1800, 3600);
  let nextWander = performance.now() + rnd(6000, 12000);
  let wanderUntil = 0;
  let lastPointerAt = 0;
  const wanderTarget = { x: 0, y: 0 };
  let wiggleT = 0;
  let nextWiggle = performance.now() + rnd(7000, 14000);
  let bubbleTimer = null;
  let dict = null;
  let activeLineKey = null;
  let lastLineKey = null;
  const BOB_AMP = rnd(0.025, 0.045);
  const BOB_PERIOD = rnd(3.2, 4.4);
  const BODY_TILT = rnd(-0.07, 0.07);
  const BODY_REST = { x: 1, y: 0.9, z: 0.95 };
  const BODY_Y = 0.3;
  const KEY_Y = -0.55;
  const CAP_TOP = 0.19;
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
    if (line) line.textContent = text;
    if (!mobile.matches && bubble) {
      bubble.textContent = text;
      bubble.classList.add('is-show');
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => bubble.classList.remove('is-show'), 2400);
    }
    if (status) status.textContent = text;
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
    if (activeLineKey) showLine(activeLineKey);
  });

  /* ---------- shapes ---------- */
  function starShape(size) {
    const shape = new THREE.Shape();
    const points = 5;
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 ? size * 0.45 : size;
      const a = (i / (points * 2)) * Math.PI * 2 + Math.PI / 2;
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
  function playShape() {
    const shape = new THREE.Shape();
    shape.moveTo(-0.2, -0.2);
    shape.lineTo(-0.2, 0.2);
    shape.quadraticCurveTo(-0.2, 0.26, -0.14, 0.23);
    shape.lineTo(0.29, 0.04);
    shape.quadraticCurveTo(0.37, 0, 0.29, -0.04);
    shape.lineTo(-0.14, -0.23);
    shape.quadraticCurveTo(-0.2, -0.26, -0.2, -0.2);
    shape.closePath();
    return shape;
  }
  function roundedPlate(width, height, radius, depth, bevel) {
    const shape = new THREE.Shape();
    const x = width / 2 - radius, y = height / 2 - radius;
    const halfPi = Math.PI / 2;
    shape.absarc(x, y, radius, 0, halfPi);
    shape.absarc(-x, y, radius, halfPi, Math.PI);
    shape.absarc(-x, -y, radius, Math.PI, 3 * halfPi);
    shape.absarc(x, -y, radius, 3 * halfPi, Math.PI * 2);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel,
      bevelSegments: 3, curveSegments: 5
    }).translate(0, 0, -depth / 2);
    // Smooth the extruder's faceted normals around the quarter-round lip.
    const { position, normal } = geo.attributes;
    const edge = new THREE.Vector3();
    for (let i = 0; i < position.count; i++) {
      const px = position.getX(i), py = position.getY(i), pz = position.getZ(i);
      edge.set(px - THREE.MathUtils.clamp(px, -x, x), py - THREE.MathUtils.clamp(py, -y, y), 0);
      edge.setLength(Math.max(0, edge.length() - radius));
      edge.z = pz - THREE.MathUtils.clamp(pz, -depth / 2, depth / 2);
      edge.normalize();
      normal.setXYZ(i, edge.x, edge.y, edge.z);
    }
    return geo;
  }
  function paintedTexture(width, height, draw) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    draw(canvas.getContext('2d'), width, height);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }
  function softSpot() {
    return paintedTexture(128, 128, (ctx) => {
      const fade = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      fade.addColorStop(0, '#fff');
      fade.addColorStop(0.48, 'rgba(255,255,255,0.88)');
      fade.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, 128, 128);
    });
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

  /* ---------- species ---------- */
  function buildSpecies() {
    const species = pick(SPECIES);
    let bodyColor = pick(PALETTE);
    let earColor = null;
    if (species === 'chick') bodyColor = pick([0xffdf7e, 0xffd97a]);
    if (species === 'panda') { bodyColor = 0xf7f1e3; earColor = 0x2b2b33; }

    bodyMat = new THREE.MeshPhysicalMaterial({
      color: bodyColor, roughness: 0.45, clearcoat: 0.5, clearcoatRoughness: 0.4
    });
    body = new THREE.Mesh(new THREE.SphereGeometry(1, 56, 40), bodyMat);
    body.castShadow = true;
    body.position.set(0, BODY_Y, -0.15);
    body.rotation.z = BODY_TILT;
    body.scale.set(BODY_REST.x, BODY_REST.y, BODY_REST.z);
    scene.add(body);

    const earMat = earColor ? mat(earColor, { roughness: 0.42 }) : bodyMat;
    const earGeo = new THREE.SphereGeometry(1, 28, 20);
    earPair = new THREE.Group();
    body.add(earPair);
    if (species === 'cat') {
      // Taper the tips but keep the soft radius of a molded ear.
      const p = earGeo.attributes.position;
      for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - 0.52 * p.getY(i)));
      earGeo.computeVertexNormals();
    }
    const lining = mat(0xff999f, { roughness: 0.6 });
    function addEar(side) {
      const ear = new THREE.Mesh(earGeo, earMat);
      if (species === 'bunny') {
        ear.position.set(side * 0.34, 1.14, -0.03);
        ear.scale.set(0.19, 0.47, 0.19);
        ear.rotation.z = -side * 0.2;
      } else if (species === 'chick') {
        ear.position.set(side * 0.1, 0.99, 0);
        ear.scale.set(0.08, 0.18, 0.085);
        ear.rotation.z = -side * 0.68;
      } else if (species === 'cat') {
        ear.position.set(side * 0.54, 0.8, -0.03);
        ear.scale.set(0.29, 0.4, 0.23);
        ear.rotation.z = -side * 0.42;
      } else {
        ear.position.set(side * 0.55, 0.81, -0.05);
        ear.scale.set(0.266, 0.266, 0.22);
      }
      if (species !== 'panda' && species !== 'chick') {
        const inset = new THREE.Mesh(earGeo, lining);
        inset.position.set(0, 0.06, 0.76);
        inset.scale.set(0.6, 0.75, 0.32);
        ear.add(inset);
      }
      earPair.add(ear);
      return ear;
    }
    earL = addEar(-1);
    earR = addEar(1);
    earBaseL = earL.rotation.z;
    earBaseR = earR.rotation.z;

    // Fit the painted markings to the surface instead of burying them in the head.
    const bead = new THREE.SphereGeometry(1, 24, 16);
    function marking(x, y, w, h, material) {
      const mesh = new THREE.Mesh(bead, material);
      mesh.position.set(x, y, Math.sqrt(1 - x * x - y * y));
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), mesh.position);
      mesh.scale.set(w, h, 0.038);
      body.add(mesh);
      return mesh;
    }
    const whiteMat = mat(0xfffafa, { roughness: 0.32 });
    const pupilMat = mat(0x221e30, { roughness: 0.36 });
    const whiteGeo = new THREE.SphereGeometry(0.17, 28, 20);
    const pupilGeo = new THREE.SphereGeometry(0.103, 28, 20);
    const sparkGeo = new THREE.SphereGeometry(1, 12, 10);
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const blush = mat(species === 'chick' ? 0xff9267 : 0xff92a5, { roughness: 0.65 });
    for (const side of [-1, 1]) {
      const x = side * 0.33;
      if (species === 'panda') marking(x, 0.16, 0.24, 0.28, earMat).rotateZ(-side * 0.44);
      marking(side * 0.55, -0.09, 0.13, 0.068, blush);

      const white = new THREE.Mesh(whiteGeo, whiteMat);
      white.position.set(x, 0.16, 0.935);
      white.scale.z = 0.62;
      const pupil = new THREE.Mesh(pupilGeo, pupilMat);
      pupil.position.set(x, 0.16, 1.0);
      // Local highlights travel and blink with the pupil.
      const outer = new THREE.Mesh(sparkGeo, sparkMat);
      outer.scale.setScalar(0.032);
      outer.position.set(side * 0.04, 0.044, 0.084);
      const inner = new THREE.Mesh(sparkGeo, sparkMat);
      inner.scale.setScalar(0.018);
      inner.position.set(-side * 0.034, -0.028, 0.094);
      pupil.add(outer, inner);
      body.add(white, pupil);
      eyes.push({ white, pupil, outer, inner, px: x, py: 0.16 });
    }
    if (species === 'chick') {
      const beak = new THREE.Mesh(bead, mat(0xff8d30, { roughness: 0.4 }));
      beak.scale.set(0.12, 0.065, 0.093);
      beak.position.set(0, -0.05, 1);
      body.add(beak);
    } else {
      const smile = new THREE.Mesh(
        new THREE.TorusGeometry(0.09, 0.019, 10, 22, Math.PI), mat(INNER)
      );
      smile.position.set(0, -0.08, 1.0);
      smile.rotation.x = Math.PI;
      body.add(smile);
    }

    // happy closed-eye arcs (^ ^) shown on pet streaks
    const arcGeo = new THREE.TorusGeometry(0.14, 0.028, 8, 20, Math.PI);
    const arcMat = mat(species === 'panda' ? 0xfffafa : INNER, { transparent: true, opacity: 0 });
    happyL = new THREE.Mesh(arcGeo, arcMat);
    happyL.position.set(-0.33, 0.16, 1.0);
    happyR = new THREE.Mesh(arcGeo, arcMat);
    happyR.position.set(0.33, 0.16, 1.0);
    happyL.visible = happyR.visible = false;
    body.add(happyL, happyR);
    return species;
  }

  /* ---------- accessories ---------- */
  function buildAccessory() {
    const kind = pick(ACCESSORIES);
    accGroup = null;
    const side = Math.random() < 0.5 ? -1 : 1;
    const tilt = rnd(-0.21, 0.21);
    if (kind === 'sprout') {
      accGroup = new THREE.Group();
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.22, 8), mat(0x6da75e));
      stem.position.set(side * 0.05, 1.04, 0.18);
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), mat(0x8fce7d));
      leaf.scale.set(1, 0.45, 0.7);
      leaf.position.set(side * 0.16, 1.18, 0.18);
      leaf.rotation.z = side * 0.5 + tilt;
      accGroup.add(stem, leaf);
    } else if (kind === 'star') {
      accGroup = new THREE.Mesh(
        new THREE.ExtrudeGeometry(starShape(0.164), { depth: 0.04, bevelSize: 0.015, bevelThickness: 0.015 }),
        mat(0xffd166, { roughness: 0.35 })
      );
      accGroup.position.set(side * 0.48, 0.75, 0.57);
      accGroup.rotation.x = -0.44;
      accGroup.rotation.y = side * 0.29;
      accGroup.rotation.z = tilt;
    } else if (kind === 'scarf') {
      accGroup = new THREE.Group();
      const knit = mat(0xe56b6f);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.109, 16, 56), knit);
      ring.rotation.x = Math.PI / 2 + 0.035;
      ring.position.y = -0.37;
      const tail = new THREE.Mesh(roundedPlate(0.14, 0.27, 0.042, 0.04, 0.025), knit);
      tail.position.set(side * 0.62, -0.53, 0.77);
      tail.rotation.z = side * 0.3;
      accGroup.add(ring, tail);
    } else if (kind === 'heartTag') {
      accGroup = new THREE.Mesh(
        new THREE.ExtrudeGeometry(heartShape(0.32), { depth: 0.04, bevelThickness: 0.014, bevelSize: 0.014 }),
        mat(0xf4788a, { roughness: 0.4 })
      );
      accGroup.position.set(-side * 0.52, 0.64, 0.59);
      accGroup.rotation.z = 0.15 + tilt;
    } else if (kind === 'boba') {
      accGroup = new THREE.Group();
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.125, 0.33, 28),
        mat(0xf9dbbc, { roughness: 0.3, transparent: true, opacity: 0.55, depthWrite: false }));
      const tea = new THREE.Mesh(new THREE.CylinderGeometry(0.138, 0.12, 0.235, 28),
        mat(0xb17342, { transparent: true, opacity: 0.32, depthWrite: false }));
      tea.position.y = -0.035;
      cup.renderOrder = 2;
      tea.renderOrder = 1;
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.157, 0.032, 28), mat(0xfff1d6));
      lid.position.y = 0.165;
      const pearls = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 14, 10), mat(0x271928), 7);
      const placement = new THREE.Matrix4();
      for (let i = 0; i < pearls.count; i++) {
        const a = i < 5 ? (i - 2) * 0.78 : (i - 5.5) * 0.9;
        placement.makeTranslation(0.09 * Math.sin(a), i < 5 ? -0.12 : -0.061, 0.09 * Math.cos(a));
        pearls.setMatrixAt(i, placement);
      }
      const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.3, 10), mat(0xe56b6f));
      straw.position.set(0.05, 0.26, 0);
      straw.rotation.z = 0.22;
      accGroup.add(cup, tea, lid, pearls, straw);
      accGroup.position.set(side * 0.68, -0.39, 0.85);
      accGroup.rotation.z = -side * 0.08;
    } else if (kind === 'headphones') {
      accGroup = new THREE.Group();
      const cushion = mat(0x343148, { roughness: 0.4 });
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.99, 0.048, 12, 48, Math.PI), cushion);
      band.position.set(0, 0.03, 0.1);
      accGroup.add(band);
      const padGeo = new THREE.SphereGeometry(1, 24, 16);
      const shell = mat(0xffb366, { roughness: 0.32 });
      for (const side of [-1, 1]) {
        const pad = new THREE.Mesh(padGeo, cushion);
        pad.scale.set(0.135, 0.26, 0.25);
        pad.position.set(side * 0.98, 0.02, 0.1);
        const outer = new THREE.Mesh(padGeo, shell);
        outer.scale.set(0.074, 0.205, 0.2);
        outer.position.set(side * 1.077, 0.02, 0.1);
        accGroup.add(pad, outer);
      }
    } else if (kind === 'glasses') {
      accGroup = new THREE.Group();
      const ringGeo = new THREE.TorusGeometry(0.19, 0.028, 10, 26);
      const glassMat = mat(0x2b2b33, { roughness: 0.35 });
      const rl = new THREE.Mesh(ringGeo, glassMat);
      rl.position.set(-0.33, 0.16, 1.0);
      const rr = new THREE.Mesh(ringGeo, glassMat);
      rr.position.set(0.33, 0.16, 1.0);
      const bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.28, 12), glassMat);
      bridge.rotation.z = Math.PI / 2;
      bridge.position.set(0, 0.18, 1.0);
      accGroup.add(rl, rr, bridge);
    }
    if (accGroup) body.add(accGroup);
  }

  /* ---------- environment ---------- */
  // Turn the paper, end caps and trim as a single piece. The middle of the
  // texture faces +Z, with the top and bottom margins reserved for gold.
  function lanternMesh(profile, paint, glow) {
    const geometry = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 36, -Math.PI);
    const { position, uv } = geometry.attributes;
    for (let i = 0; i < uv.count; i++) uv.setY(i, 0.5 + position.getY(i) * 1.25);
    const map = paintedTexture(512, 256, (ctx, w, h) => {
      ctx.fillStyle = '#d49836';
      ctx.fillRect(0, 0, w, h);
      paint(ctx, w);
    });
    return new THREE.Mesh(geometry, mat(0xffffff, {
      map, emissiveMap: map, emissive: 0xffce92, emissiveIntensity: glow
    }));
  }

  function buildSkyLanterns(spot) {
    const paper = lanternMesh([
      [0.23, -0.25], [0.26, -0.25], [0.27, -0.225], [0.29, -0.04],
      [0.27, 0.16], [0.215, 0.25], [0.2, 0.265], [0, 0.265]
    ], (ctx, w) => {
      const glow = ctx.createLinearGradient(0, 48, 0, 204);
      glow.addColorStop(0, '#f28a45');
      glow.addColorStop(0.62, '#ffcb77');
      glow.addColorStop(1, '#fff2ad');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 48, w, 156);
      ctx.fillStyle = 'rgba(178,78,24,0.24)';
      for (let x = 32; x < w; x += 64) ctx.fillRect(x, 48, 4, 156);
    }, 0.66);
    const haloMat = new THREE.SpriteMaterial({
      map: spot, color: 0xffab48, opacity: 0.35, transparent: true,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    const side = Math.random() < 0.5 ? -1 : 1;
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group();
      const halo = new THREE.Sprite(haloMat);
      halo.scale.setScalar(1.38);
      halo.position.z = -0.31;
      g.add(paper.clone(), halo);
      // Stagger depth and height so the nearest light always belongs to the first lantern.
      const x = i === 1 ? -side * rnd(1.85, 2.06) : side * rnd(1.66, 1.86);
      const y = [0.68, 0.12, -1.1][i] + rnd(-0.52, 0.52);
      g.position.set(x, y, -1.65 - 0.85 * i);
      if (i === 0) {
        const flame = new THREE.PointLight(0xffa243, 0.38, 2.6);
        flame.position.y = -0.17;
        g.add(flame);
      }
      scene.add(g);
      const phase = rnd(0, Math.PI * 2);
      envUpdaters.push((t, dt) => {
        g.position.y += dt * 0.14;
        if (g.position.y > 2.4) g.position.y = -3.4;
        g.rotation.z = Math.sin(t * 0.8 + phase) * 0.1;
      });
    }
  }

  function buildJiufen() {
    const profile = [[0, -0.53], [0.038, -0.53], [0.02, -0.33], [0.1, -0.33], [0.1, -0.26]];
    for (let i = -8; i <= 8; i++) {
      const a = i * Math.PI / 22;
      profile.push([0.25 * Math.cos(a), 0.28 * Math.sin(a)]);
    }
    profile.push([0.1, 0.26], [0.1, 0.33], [0, 0.33]);
    const lantern = lanternMesh(profile, (ctx, w) => {
      ctx.fillStyle = '#d53227';
      ctx.fillRect(0, 45, w, 166);
      ctx.fillStyle = 'rgba(115,12,7,0.22)';
      for (let y = 50; y < 211; y += 14) ctx.fillRect(0, y, w, 3);
      ctx.fillStyle = '#ffe18b';
      ctx.font = 'bold 116px "PingFang TC", "Noto Sans CJK TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('茶', w / 2, 128);
    }, 0.38);
    const cordGeo = new THREE.CylinderGeometry(0.009, 0.009, 1, 8);
    const cordMat = mat(0x5a4a3a);
    for (const x of [-1.76, -1.19, 1.19, 1.76]) {
      const pivot = new THREE.Group();
      pivot.position.set(x + rnd(-0.05, 0.05), 2.3, -1.7);
      const len = Math.abs(x) > 1.5 ? rnd(1.53, 1.75) : rnd(0.94, 1.04);
      const cord = new THREE.Mesh(cordGeo, cordMat);
      cord.scale.y = len;
      cord.position.y = -len / 2;
      const ball = lantern.clone();
      ball.position.y = -len;
      ball.rotation.y = -x * 0.14;
      pivot.add(cord, ball);
      scene.add(pivot);
      const phase = rnd(0, Math.PI * 2);
      envUpdaters.push((t) => { pivot.rotation.z = Math.sin(t * 0.7 + phase) * 0.07; });
    }
  }

  function buildTaipei101(side) {
    const tower = new THREE.Group();
    tower.position.set(side * 2.03, -1.35, -2.7);
    tower.rotation.y = side * 0.26;
    const windows = paintedTexture(128, 64, (ctx, w, h) => {
      ctx.fillStyle = '#244158';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#609196';
      ctx.fillRect(0, 2, w, 5);
      for (let x = 6; x < w - 6; x += 15) {
        for (let y = 12; y < h - 8; y += 13) {
          ctx.fillStyle = Math.random() < 0.42 ? '#ffe7ae' : '#427082';
          ctx.fillRect(x, y, 10, 8);
        }
      }
    });
    const tierGeo = new THREE.BoxGeometry(1, 1, 1);
    const { position, normal, uv } = tierGeo.attributes;
    for (let i = 0; i < position.count; i++) {
      // Flare each tier. Sample plain glass on the horizontal faces, keeping a single material.
      if (position.getY(i) < 0) {
        position.setX(i, position.getX(i) * 0.81);
        position.setZ(i, position.getZ(i) * 0.81);
      }
      if (normal.getY(i)) uv.setXY(i, 0.01, 0.04);
    }
    tierGeo.computeVertexNormals();
    const glass = mat(0xffffff, { map: windows, emissiveMap: windows, emissive: 0xfff3dc, emissiveIntensity: 0.42 });
    const tiers = new THREE.InstancedMesh(tierGeo, glass, 8);
    const placement = new THREE.Matrix4();
    for (let i = 0; i < tiers.count; i++) {
      const w = 0.67 - i * 0.013;
      placement.makeScale(w, 0.28, w).setPosition(0, i * 0.28, 0);
      tiers.setMatrixAt(i, placement);
    }
    const trim = mat(0x376075);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.17, 0.22, 8), trim);
    crown.position.y = 2.21;
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.036, 0.45, 8), trim);
    spire.position.y = 2.54;
    const beaconMat = mat(0xff4d4d, { emissive: 0xff3838, transparent: true });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), beaconMat);
    beacon.position.y = 2.78;
    tower.add(tiers, crown, spire, beacon);
    scene.add(tower);
    envUpdaters.push((t) => { beaconMat.opacity = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.5)); });
  }

  function buildEnvironment(env, spot) {
    let envLineKey = null;
    let towerSide = 0;
    let propCount = Math.floor(rnd(4, 8));
    if (env === 'lanterns') {
      envLineKey = 'mascot.e.lantern';
      propCount = Math.floor(rnd(3, 6));
      buildSkyLanterns(spot);
    } else if (env === 'jiufen') {
      envLineKey = 'mascot.e.jiufen';
      propCount = Math.floor(rnd(3, 6));
      buildJiufen();
    } else if (env === 'taipei101') {
      envLineKey = 'mascot.e.101';
      propCount = Math.floor(rnd(3, 7));
      towerSide = Math.random() < 0.5 ? -1 : 1;
      buildTaipei101(towerSide);
    }

    // Distribute the floaters in bands, leaving the tower and the lantern row legible.
    const kinds = env === 'sky' ? ['heart', 'star', 'blob', 'blob']
      : towerSide ? ['star', 'star', 'blob'] : ['star', 'blob'];
    const shapes = {};
    const bevel = { depth: 0.19, bevelThickness: 0.07, bevelSize: 0.07, bevelSegments: 2 };
    for (let i = 0; i < propCount; i++) {
      const sign = towerSide ? -towerSide : (i % 2 ? 1 : -1);
      const rows = towerSide ? propCount : Math.ceil((propCount - i % 2) / 2);
      const row = towerSide ? i : Math.floor(i / 2);
      const top = env === 'jiufen' ? -0.06 : 1.42;
      const behindPaper = env === 'lanterns';
      const x = sign * (behindPaper ? rnd(1.86, 2.45) : rnd(1.34, 1.74));
      const y = (behindPaper ? -2.18 : -1.32) + (top + 1.32) * (row + rnd(0.17, 0.83)) / rows;
      const z = behindPaper ? rnd(-4, -3.7) : rnd(-0.9, -1.6);
      const kind = pick(kinds);
      if (!shapes[kind]) {
        if (kind === 'heart') shapes.heart = new THREE.ExtrudeGeometry(heartShape(2.1), bevel);
        else if (kind === 'star') shapes.star = new THREE.ExtrudeGeometry(starShape(0.86), bevel);
        else shapes.blob = new THREE.SphereGeometry(1, 18, 12);
      }
      const mesh = new THREE.Mesh(shapes[kind], mat(pick(PROP_COLORS), {
        transparent: true, opacity: rnd(0.42, 0.72), depthWrite: false, roughness: 0.5
      }));
      mesh.scale.setScalar(kind === 'blob' ? rnd(0.055, 0.14) : rnd(0.095, 0.16));
      mesh.position.set(x, y, z);
      mesh.rotation.set(rnd(-0.25, 0.25), rnd(-0.4, 0.4), rnd(0, Math.PI * 2));
      scene.add(mesh);
      props.push({ mesh, x0: x, y0: y, ampY: rnd(0.03, 0.08), ampX: rnd(0.015, 0.055),
        speed: (Math.PI * 2) / rnd(3.5, 7), phase: rnd(0, Math.PI * 2), rot: rnd(-0.22, 0.22) });
    }
    return envLineKey;
  }

  /* ---------- scene ---------- */
  function buildKey(spot) {
    keyGroup = new THREE.Group();
    keyGroup.position.set(0, KEY_Y, 0.8);
    keyGroup.rotation.x = 0.08;
    const accent = new THREE.Color(accentHex());
    keyBase = new THREE.Mesh(roundedPlate(1.64, 1.64, 0.18, 0.07, 0.025),
      mat(accent.clone().multiplyScalar(0.52), { roughness: 0.5 }));
    keyBase.rotation.x = -Math.PI / 2;
    keyBase.position.y = -0.15;

    const capGeo = roundedPlate(1.5, 1.5, 0.12, 0.18, 0.05);
    // Tint the upper bevel into the lighter deck without a second draw or theme color.
    const p = capGeo.attributes.position;
    const tint = new THREE.BufferAttribute(new Float32Array(p.count * 3), 3);
    for (let i = 0; i < p.count; i++) {
      const v = 0.92 + 0.32 * THREE.MathUtils.smoothstep(p.getZ(i), 0.075, 0.14);
      tint.setXYZ(i, v, v, v);
    }
    capGeo.setAttribute('color', tint);
    keyCap = new THREE.Mesh(capGeo, new THREE.MeshPhysicalMaterial({
      color: accent, vertexColors: true, roughness: 0.36, clearcoat: 0.6, clearcoatRoughness: 0.32
    }));
    keyCap.rotation.x = -Math.PI / 2;
    keyCap.position.y = 0.05;
    keyCap.castShadow = keyCap.receiveShadow = true;
    const keySymbol = new THREE.Mesh(new THREE.ShapeGeometry(playShape()),
      new THREE.MeshBasicMaterial({ color: 0xffffff }));
    keySymbol.rotation.x = -Math.PI / 2;
    keySymbol.position.set(0, CAP_TOP + 0.006, 0.31);
    keyGroup.add(keyBase, keyCap, keySymbol);
    scene.add(keyGroup);

    const pawGeo = new THREE.SphereGeometry(0.16, 28, 18);
    for (const x of [-0.38, 0.38]) {
      const paw = new THREE.Mesh(pawGeo, bodyMat);
      paw.position.set(x, CAP_TOP + 0.092, -0.13);
      paw.scale.set(1.1, 0.75, 1);
      paw.castShadow = true;
      keyGroup.add(paw);
    }

    // Just below the lowest point of the key press, so the shadow stays on the ground.
    contact = new THREE.Mesh(new THREE.PlaneGeometry(2.85, 2.54), mat(0x253556, {
      map: spot, transparent: true, opacity: 0.22, roughness: 1, depthWrite: false
    }));
    contact.receiveShadow = true;
    contact.rotation.x = keyGroup.rotation.x - Math.PI / 2;
    contact.position.set(0, KEY_Y - 0.29, 0.8);
    scene.add(contact);
  }

  function buildScene() {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    stage.appendChild(renderer.domElement);

    scene = new THREE.Scene();
    scene.background = null;
    camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    const bunny = buildSpecies() === 'bunny';
    camera.position.set(0, 1.38, bunny ? 6.08 : 5.75);
    camera.lookAt(0, bunny ? 0.14 : -0.035, 0);

    const key = new THREE.DirectionalLight(0xffefdc, 2.35);
    key.position.set(2.8, 4.7, 2.7);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -2, right: 1.65, bottom: -2.05, top: 1.85, near: 2.8, far: 8.6 });
    key.shadow.camera.updateProjectionMatrix();
    key.shadow.bias = -0.00025;
    key.shadow.normalBias = 0.009;
    const fill = new THREE.DirectionalLight(0xc8dfff, 0.94);
    fill.position.set(-3, -0.6, 2.5);
    const rim = new THREE.DirectionalLight(0xfff3e6, 1.15);
    rim.position.set(-1.8, 2.6, -3.6);
    scene.add(new THREE.AmbientLight(0xfffaff, 1.04), key, fill, rim);
    buildAccessory();

    const spot = softSpot();
    buildKey(spot);
    const envLineKey = buildEnvironment(pick(ENVS), spot);

    // One draw for the whole pool. Per-instance RGBA lets each heart fade independently.
    const poolSize = 8;
    const heartGeo = new THREE.ShapeGeometry(heartShape(0.14));
    heartGeo.setAttribute('color', new THREE.InstancedBufferAttribute(new Float32Array(poolSize * 4), 4));
    burst = new THREE.InstancedMesh(heartGeo, new THREE.MeshBasicMaterial({
      vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true
    }), poolSize);
    burst.frustumCulled = false;
    burst.count = 0;
    scene.add(burst);
    for (let i = 0; i < poolSize; i++) {
      const color = new THREE.Color(i % 3 === 2 ? 0xffd166 : 0xff7d9c);
      hearts.push({ pose: new THREE.Object3D(), color, t: 0, dur: 0, vx: 0, vz: 0 });
    }

    resize();
    return envLineKey;
  }

  function resize() {
    if (!renderer) return;
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, mobile.matches ? 1.5 : 1.75);
    const canvas = renderer.domElement;
    if (renderer.getPixelRatio() !== dpr) renderer.setPixelRatio(dpr);
    else if (canvas.width === Math.floor(w * dpr) && canvas.height === Math.floor(h * dpr)) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (reduced.matches) renderOnce();
  }

  function resetPose() {
    if (!body) return;
    petStart = -1;
    blinkT = 0;
    streak = 0;
    body.scale.set(BODY_REST.x, BODY_REST.y, BODY_REST.z);
    body.position.set(0, BODY_Y, -0.15);
    body.rotation.z = BODY_TILT;
    body.rotation.y = 0;
    contact.scale.setScalar(1);
    contact.material.opacity = 0.22;
    if (keyGroup) keyGroup.position.y = KEY_Y;
    burst.count = 0;
    for (const h of hearts) h.dur = 0;
    for (const eye of eyes) {
      eye.pupil.position.set(eye.px, eye.py, 1);
      eye.white.scale.y = 1;
      eye.pupil.scale.y = 1;
      eye.white.visible = eye.pupil.visible = eye.outer.visible = eye.inner.visible = true;
    }
    happyL.visible = happyR.visible = false;
    happyL.material.opacity = 0;
    earPair.scale.y = 1;
    earL.rotation.z = earBaseL;
    earR.rotation.z = earBaseR;
  }

  /* ---------- interaction ---------- */
  function pet() {
    petted = true;
    const now = performance.now();
    streak = (now - lastPetAt < 1600) ? streak + 1 : 1;
    lastPetAt = now;
    speak(/^mascot\.p\d/);
    if (reduced.matches) return;
    petStart = now;
    const need = Math.min(hearts.length, 5 + Math.max(0, streak - 1) + Math.floor(rnd(0, 2)));
    const fan = rnd(0, 0.6);
    for (let i = 0; i < need; i++) {
      const h = hearts[i];
      h.t = 0;
      h.dur = rnd(0.75, 1.15);
      const offset = i / (need - 1) - 0.5;
      const angle = -Math.PI / 2 + fan + (offset + 0.5) * Math.PI * 0.9;
      h.vx = Math.sin(angle) * rnd(0.5, 0.9);
      h.vz = rnd(-0.1, 0.1);
      h.pose.position.set(offset * 0.86, rnd(0.74, 0.87), 0.88);
      h.pose.scale.setScalar(rnd(0.6, 1.15));
      h.pose.rotation.set(0, rnd(-0.8, 0.48), rnd(-0.3, 0.3));
    }
  }
  stage.addEventListener('click', pet);
  window.addEventListener('pointermove', (e) => {
    if (!onScreen || document.hidden || reduced.matches) return;
    lastPointerAt = performance.now();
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

    const phase = (t * Math.PI * 2) / BOB_PERIOD;
    const bob = Math.sin(phase);
    const breath = 1 + 0.008 * Math.sin(t * Math.PI * 2 * 0.4);
    body.scale.set(BODY_REST.x, BODY_REST.y, BODY_REST.z).multiplyScalar(breath);
    body.position.y = BODY_Y + bob * BOB_AMP;
    body.rotation.z = BODY_TILT + Math.sin(phase + 1.2) * 0.026;
    contact.scale.setScalar(1 + 0.018 * bob);
    contact.material.opacity = 0.22 - 0.014 * bob;
    body.rotation.y = gaze.x * 1.4; // curious lean toward the pointer

    if (petStart > 0) {
      const e = (now - petStart) / 1000;
      let sx = 1, sy = 1, sz = 1, lift = 0, depress = 0, hop = 0;
      if (e < 0.1) { const k = e / 0.1; sx = 1 + 0.09 * k; sy = 1 - 0.05 * k; sz = 1 + 0.11 * k; depress = 0.065 * k; }
      else if (e < 0.24) { const k = (e - 0.1) / 0.14; sx = 1.09 - 0.15 * k; sy = 0.95 + 0.15 * k; sz = 1.11 - 0.14 * k; depress = 0.065 * (1 - 0.6 * k); lift = 0.09 * k; hop = 0.05 * k * (streak >= 3 ? 1 : 0); }
      else if (e < 0.44) { const k = (e - 0.24) / 0.2; const eb = easeOutBack(k); sx = 0.94 + 0.06 * eb; sy = 1.1 - 0.1 * eb; sz = 1.11 - 0.11 * eb; depress = 0.026 * (1 - eb); lift = 0.09 * (1 - eb); hop = 0.05 * (1 - eb) * (streak >= 3 ? 1 : 0); }
      else { petStart = -1; }
      body.scale.x *= sx;
      body.scale.y *= sy;
      body.scale.z *= sz;
      body.position.y += lift + hop;
      // The ears lag the stretch so even the bunny's tips stay in frame on the highest hop.
      earPair.scale.y = 1 - 1.25 * Math.max(0, sy - 1);
      keyGroup.position.y = KEY_Y - depress;
    }

    // gaze: pointer when recent, gentle wander when idle
    let tx, ty;
    if (now - lastPointerAt < 4000 || now < wanderUntil) {
      if (now < wanderUntil) { tx = wanderTarget.x; ty = wanderTarget.y; }
      else { tx = Math.max(-0.045, Math.min(0.045, pointer.x * 0.05)); ty = Math.max(-0.03, Math.min(0.03, -pointer.y * 0.035)); }
    } else {
      if (now > nextWander) {
        wanderTarget.x = rnd(-0.045, 0.045);
        wanderTarget.y = rnd(-0.03, 0.02);
        wanderUntil = now + rnd(900, 1500);
        nextWander = now + rnd(6000, 12000);
      }
      tx = now < wanderUntil ? wanderTarget.x : 0;
      ty = now < wanderUntil ? wanderTarget.y : 0;
    }
    gaze.x += (tx - gaze.x) * Math.min(1, dt * 10);
    gaze.y += (ty - gaze.y) * Math.min(1, dt * 10);
    for (const eye of eyes) {
      eye.pupil.position.x = eye.px + gaze.x;
      eye.pupil.position.y = eye.py + gaze.y;
    }

    // blink
    if (now > nextBlink) { blinkT = 0.14; nextBlink = now + rnd(3000, 6000); }
    if (blinkT > 0) blinkT = Math.max(0, blinkT - dt);
    const lid = blinkT > 0 ? 1 - 0.92 * Math.sin((blinkT / 0.14) * Math.PI) : 1;

    // happy arcs on pet streaks
    const happy = streak >= 3 && (now - lastPetAt) < 2200;
    const happyOp = happy ? Math.min(1, (now - lastPetAt) / 200 + 0.3) : 0;
    for (const eye of eyes) {
      eye.white.scale.y = lid;
      eye.pupil.scale.y = lid;
      eye.outer.visible = eye.inner.visible = lid > 0.5 && !happy;
      eye.white.visible = !happy;
      eye.pupil.visible = !happy;
    }
    happyL.visible = happyR.visible = happy;
    happyL.material.opacity = happyOp;

    // Ear wiggle with a small, out-of-phase sway between wiggles.
    if (now > nextWiggle) { wiggleT = 0.7; nextWiggle = now + rnd(7000, 14000); }
    wiggleT = Math.max(0, wiggleT - dt);
    const wiggle = 0.16 * Math.sin((1 - wiggleT / 0.7) * Math.PI * 3);
    earL.rotation.z = earBaseL + wiggle + 0.02 * Math.sin(phase - 0.45);
    earR.rotation.z = earBaseR - wiggle - 0.02 * Math.sin(phase - 0.93);

    for (const p of props) {
      p.mesh.position.y = p.y0 + Math.sin(t * p.speed + p.phase) * p.ampY;
      p.mesh.position.x = p.x0 + Math.sin(t * p.speed * 0.8 + p.phase) * p.ampX;
      p.mesh.rotation.z += p.rot * dt;
    }
    for (const fn of envUpdaters) fn(t, dt);
    const colors = burst.geometry.attributes.color;
    burst.count = 0;
    for (const h of hearts) {
      if (h.t >= h.dur) continue;
      h.t += dt;
      h.pose.position.y += dt * 0.85;
      h.pose.position.x += h.vx * dt;
      h.pose.position.z += h.vz * dt;
      h.pose.rotation.y += dt * 2;
      h.pose.updateMatrix();
      colors.setXYZW(burst.count, h.color.r, h.color.g, h.color.b, Math.max(0, 1 - h.t / h.dur));
      burst.setMatrixAt(burst.count++, h.pose.matrix);
    }
    if (burst.count) {
      burst.instanceMatrix.needsUpdate = true;
      colors.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }
  function renderOnce() {
    if (!renderer || !body || stage.disabled || !onScreen || document.hidden) return;
    renderer.render(scene, camera);
  }
  function startLoop() {
    if (rafId !== null || stage.disabled || !onScreen || document.hidden) return;
    if (reduced.matches) { renderOnce(); return; }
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
    keyBase.material.color.copy(accent).multiplyScalar(0.52);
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
    let envLineKey = null;
    try {
      envLineKey = buildScene();
    } catch (e) {
      showFallback();
      return;
    }
    stage.disabled = false;
    window.addEventListener('resize', resize);
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(stage);
    if (typeof IntersectionObserver !== 'undefined') {
      new IntersectionObserver((entries) => {
        if (onScreen === entries[0].isIntersecting) return;
        onScreen = entries[0].isIntersecting;
        if (onScreen) startLoop(); else stopLoop();
      }).observe(hero);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop(); else startLoop();
    });
    renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); showFallback(); });
    reduced.addEventListener?.('change', () => { resetPose(); stopLoop(); startLoop(); });

    setTimeout(() => {
      if (petted || stage.disabled) return;
      const pool = lineKeys(/^mascot\.g\d/);
      if (envLineKey) pool.push(envLineKey);
      if (!pool.length) return;
      const key = pick(pool);
      lastLineKey = key;
      showLine(key);
    }, 900);
    startLoop();
  }
  boot();
})();
