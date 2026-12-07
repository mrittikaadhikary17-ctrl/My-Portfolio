/* ============================================================
   WAND CURSOR + SPARKLE TRAIL
============================================================ */

console.log("Hello");

const wand = document.getElementById('wand-cursor');
const torchOverlay = document.getElementById('torch-overlay');
if (torchOverlay) torchOverlay.style.display = 'none';      // Remove the background dark shade

const WAND_W = 110;
const WAND_H = 32;
const WAND_HOLD_X = WAND_W * (2 / 120);
const WAND_HOLD_Y = WAND_H * (10 / 20);
const WAND_TIP_X = WAND_W * (112 / 120);
const WAND_TIP_Y = WAND_H * (6 / 20);
const WAND_ANGLE_DEG = -90;
const WAND_ANGLE_RAD = (WAND_ANGLE_DEG * Math.PI) / 180;

function getWandTip(cursorX, cursorY) {
  const dx = WAND_TIP_X - WAND_HOLD_X;
  const dy = WAND_TIP_Y - WAND_HOLD_Y;
  const cos = Math.cos(WAND_ANGLE_RAD);
  const sin = Math.sin(WAND_ANGLE_RAD);
  return {
    x: cursorX + dx * cos - dy * sin,
    y: cursorY + dx * sin + dy * cos,
  };
}

function updateWand(cursorX, cursorY) {
  if (!wand) return getWandTip(cursorX, cursorY);
  wand.style.left = (cursorX - WAND_HOLD_X) + 'px';
  wand.style.top = (cursorY - WAND_HOLD_Y) + 'px';
  wand.style.transformOrigin = `${WAND_HOLD_X}px ${WAND_HOLD_Y}px`;
  wand.style.transform = `rotate(${WAND_ANGLE_DEG}deg)`;
  return getWandTip(cursorX, cursorY);
}

let mx = window.innerWidth / 2;
let my = window.innerHeight / 2;
updateWand(mx, my);

window.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  const tip = updateWand(mx, my);
  spawnSparkle(tip.x, tip.y);
  if (torchOverlay) {
    torchOverlay.style.setProperty('--tx', tip.x + 'px');
    torchOverlay.style.setProperty('--ty', tip.y + 'px');
  }
});

let lastSpark = 0;
function spawnSparkle(tipX, tipY) {
  const now = performance.now();
  if (now - lastSpark < 40) return;
  lastSpark = now;
  const s = document.createElement('div');
  s.className = 'sparkle';
  const angle = 75 + Math.random() * 30;
  s.style.left = (tipX + (Math.random() * 6 - 3)) + 'px';
  s.style.top = (tipY + (Math.random() * 4 - 2)) + 'px';
  s.style.transform = `rotate(${angle}deg)`;
  document.body.appendChild(s);
  const fall = 20 + Math.random() * 24;
  const drift = Math.random() * 12 - 6;
  s.animate([
    { transform: `translate(0,0) rotate(${angle}deg) scale(1)`, opacity: 1 },
    { transform: `translate(${drift}px, ${fall}px) rotate(${angle}deg) scale(0.3)`, opacity: 0 }
  ], { duration: 550 + Math.random() * 250, easing: 'ease-out' }).onfinish = () => s.remove();
}

document.addEventListener('click', e => {
  const tip = getWandTip(e.clientX, e.clientY);
  for (let i = 0; i < 8; i++) spawnSparkle(tip.x, tip.y);
});

/* ============================================================
   AMBIENT FALLING MAGIC DUST (backdrop layer)
============================================================ */
(function initDust() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.createElement('canvas');
  canvas.id = 'dust-canvas';
  document.body.insertBefore(canvas, document.body.firstChild);
  const ctx = canvas.getContext('2d');
  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  const particles = [];
  const COUNT = 55;
  function makeParticle(randomY) {
    return {
      x: Math.random() * canvas.width,
      y: randomY ? Math.random() * canvas.height : -10,
      len: 8 + Math.random() * 16,
      speed: 0.4 + Math.random() * 0.9,
      drift: -0.3 + Math.random() * 0.6,
      opacity: 0.15 + Math.random() * 0.35,
    };
  }
  for (let i = 0; i < COUNT; i++) particles.push(makeParticle(true));

  function getHouseColor() {
    return getComputedStyle(document.documentElement).getPropertyValue('--house-soft').trim() || '#E4CE8F';
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const color = getHouseColor();
    particles.forEach(p => {
      ctx.strokeStyle = color;
      ctx.globalAlpha = p.opacity;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x + p.drift * 4, p.y + p.len);
      ctx.stroke();
      p.y += p.speed;
      p.x += p.drift;
      if (p.y > canvas.height + 20) {
        Object.assign(p, makeParticle(false));
      }
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ============================================================
   HOUSE SELECTION
============================================================ */
function applyHouse(house) {
  document.documentElement.setAttribute('data-house', house);
  try { localStorage.setItem('chosenHouse', house); } catch (err) { }
}

let revealed = false;
function revealHouses() {
  if (revealed) return;
  revealed = true;
  document.getElementById('house-select').classList.add('show');
  const hint = document.getElementById('orbit-hint');
  if (hint) hint.style.opacity = '0.7';
}

document.querySelectorAll('.house-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const house = btn.dataset.house;
    applyHouse(house);
    window.location.assign(`gryffinder.html?house=${encodeURIComponent(house)}`);
  });
});


document.addEventListener('DOMContentLoaded', () => {
  const skipbtn = document.getElementById('skip-intro');
  if (!skipbtn) return;
  skipbtn.addEventListener('click', (event) => {
    event.preventDefault();
    window.location.assign('gryffinder.html');
  });
});

function finishIntro() {
  document.getElementById('intro').classList.add('hide');
  setTimeout(() => {
    // Reveal site element (by id only)
    const site = document.getElementById('your-site-goes-here');
    if (site) site.classList.add('reveal');
  }, 300);
}




/* ============================================================
   THREE.JS INTRO SCENE — moonlit castle + flying owl + 360° orbit
============================================================ */
(function initScene() {
  const mount = document.getElementById('scene-mount');
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a0a18, 0.0095);

  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 1000);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.outputEncoding = THREE.sRGBEncoding;
  mount.appendChild(renderer.domElement);
  renderer.domElement.style.position = 'absolute';
  renderer.domElement.style.inset = '0';

  /* ---------- 360° drag-to-orbit camera rig ---------- */
  const target = new THREE.Vector3(0, 11, -40);
  let orbit = { theta: 0, phi: 1.15, radius: 42 };
  let dragging = false, lastX = 0, lastY = 0;
  let autoRotate = true;

  function updateCameraFromOrbit() {
    const p = Math.max(0.55, Math.min(1.5, orbit.phi));
    camera.position.x = target.x + orbit.radius * Math.sin(p) * Math.sin(orbit.theta);
    camera.position.z = target.z + orbit.radius * Math.sin(p) * Math.cos(orbit.theta);
    camera.position.y = target.y + orbit.radius * Math.cos(p);
    camera.lookAt(target);
  }
  updateCameraFromOrbit();

  const dom = renderer.domElement;
  let downX = 0, downY = 0, moved = false, lastInteraction = 0;
  function pointerDown(x, y) { dragging = true; autoRotate = false; lastInteraction = performance.now(); lastX = x; lastY = y; downX = x; downY = y; moved = false; }
  function pointerMove(x, y) {
    if (!dragging) return;
    lastInteraction = performance.now();
    const dx = x - lastX, dy = y - lastY;
    if (Math.abs(x - downX) > 5 || Math.abs(y - downY) > 5) moved = true;
    orbit.theta -= dx * 0.0045;
    orbit.phi -= dy * 0.0035;
    lastX = x; lastY = y;
  }
  function pointerUp(x, y) {
    dragging = false;
    if (!moved && x !== undefined) tryOwlClick(x, y);
  }

  dom.addEventListener('mousedown', e => pointerDown(e.clientX, e.clientY));
  window.addEventListener('mousemove', e => pointerMove(e.clientX, e.clientY));
  window.addEventListener('mouseup', e => pointerUp(e.clientX, e.clientY));
  dom.addEventListener('touchstart', e => { const t = e.touches[0]; pointerDown(t.clientX, t.clientY); }, { passive: true });
  dom.addEventListener('touchmove', e => { const t = e.touches[0]; pointerMove(t.clientX, t.clientY); }, { passive: true });
  dom.addEventListener('touchend', e => { const t = e.changedTouches[0]; pointerUp(t.clientX, t.clientY); });
  dom.style.cursor = 'none';

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function tryOwlClick(x, y) {
    const rect = dom.getBoundingClientRect();
    ndc.x = ((x - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((y - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObject(owlGroup, true);
    if (hits.length > 0) revealHouses();
  }

  /* ---------- Sky gradient ---------- */
  const skyGeo = new THREE.SphereGeometry(400, 32, 32);
  const skyMat = new THREE.ShaderMaterial({
    uniforms: { top: { value: new THREE.Color(0x0c1430) }, bottom: { value: new THREE.Color(0x232c52) } },
    vertexShader: `varying vec3 vPos; void main(){ vPos=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `varying vec3 vPos; uniform vec3 top; uniform vec3 bottom;
      void main(){ float h = normalize(vPos).y*0.5+0.5; gl_FragColor=vec4(mix(bottom, top, h), 1.0); }`,
    side: THREE.BackSide
  });
  scene.add(new THREE.Mesh(skyGeo, skyMat));

  const starGeo = new THREE.BufferGeometry();
  const starCount = 700;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const r = 150 + Math.random() * 200;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 0.5;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = Math.abs(r * Math.cos(phi)) * 0.6 + 20;
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 60;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.6, transparent: true, opacity: 0.85 });
  scene.add(new THREE.Points(starGeo, starMat));

  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(9, 32, 32),
    new THREE.MeshStandardMaterial({ color: 0xfff3d0, emissive: 0xf3e6b8, emissiveIntensity: 1.4, roughness: 0.6 })
  );
  moon.position.set(-6, 36, -95);
  scene.add(moon);
  const haloCanvas = document.createElement('canvas'); haloCanvas.width = haloCanvas.height = 256;
  const hctx = haloCanvas.getContext('2d');
  const grad = hctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, 'rgba(255,244,210,0.55)'); grad.addColorStop(1, 'rgba(255,244,210,0)');
  hctx.fillStyle = grad; hctx.fillRect(0, 0, 256, 256);
  const haloTex = new THREE.CanvasTexture(haloCanvas);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, transparent: true, depthWrite: false }));
  halo.scale.set(60, 60, 1); halo.position.copy(moon.position);
  scene.add(halo);

  const moonLight = new THREE.DirectionalLight(0xcdd8ff, 0.9);
  moonLight.position.set(-6, 36, -95);
  scene.add(moonLight);
  scene.add(new THREE.AmbientLight(0x1c2444, 0.4));
  scene.add(new THREE.HemisphereLight(0x2a3560, 0x07050c, 0.3));

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(400, 400),
    new THREE.MeshStandardMaterial({ color: 0x0c1118, roughness: 1, metalness: 0 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -2;
  scene.add(ground);

  /* ---------- Castle ---------- */
  const castleGroup = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x2c2636, roughness: 0.92, metalness: 0.03 });
  const stoneMat2 = new THREE.MeshStandardMaterial({ color: 0x322a3c, roughness: 0.9, metalness: 0.03 });
  const stoneDarkMat = new THREE.MeshStandardMaterial({ color: 0x1c1826, roughness: 0.95 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x0c0a14, roughness: 0.65, metalness: 0.15 });
  const windowMat = new THREE.MeshStandardMaterial({ color: 0xffcf6b, emissive: 0xffb84d, emissiveIntensity: 2.4, roughness: 0.4 });
  const cliffMat = new THREE.MeshStandardMaterial({ color: 0x14121c, roughness: 1 });

  function crenellations(radiusOrWidth, y, count, isRound, depth, cx, cz) {
    const g = new THREE.Group();
    const block = new THREE.BoxGeometry(depth || 0.85, 1.0, depth || 0.85);
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(block, stoneDarkMat);
      if (isRound) {
        const a = (i / count) * Math.PI * 2;
        m.position.set((cx || 0) + Math.cos(a) * radiusOrWidth, y, (cz || 0) + Math.sin(a) * radiusOrWidth);
      } else {
        m.position.set((cx || 0) - radiusOrWidth / 2 + (i / (count - 1)) * radiusOrWidth, y, cz || 0);
      }
      g.add(m);
    }
    return g;
  }

  function roundTower(x, z, h, r, roofMult) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.1, h, 10), Math.random() > 0.5 ? stoneMat : stoneMat2);
    body.position.y = h / 2;
    g.add(body);
    g.add(crenellations(r * 1.02, h + 0.45, 8, true, r * 0.32));
    const roof = new THREE.Mesh(new THREE.ConeGeometry(r * 1.15, r * (roofMult || 2.6), 10), roofMat);
    roof.position.y = h + (r * (roofMult || 2.6)) / 2 + 0.25;
    g.add(roof);
    for (let i = 0; i < 3; i++) {
      const w = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.85), windowMat);
      const a = i * 2.1;
      w.position.set(Math.sin(a) * r * 0.99, h * 0.25 + i * h * 0.24, Math.cos(a) * r * 0.99);
      w.lookAt(w.position.x * 2, w.position.y, w.position.z * 2);
      g.add(w);
    }
    g.position.set(x, 0, z);
    return g;
  }

  function squareTower(x, z, h, w, d) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), Math.random() > 0.5 ? stoneMat : stoneMat2);
    body.position.y = h / 2;
    g.add(body);
    g.add(crenellations(w, h + 0.5, 6, false, w * 0.16, 0, d / 2 - 0.1));
    g.add(crenellations(w, h + 0.5, 6, false, w * 0.16, 0, -d / 2 + 0.1));
    for (let i = 0; i < 2; i++) {
      const w2 = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.8), windowMat);
      w2.position.set(0, h * 0.3 + i * h * 0.3, d / 2 + 0.05);
      g.add(w2);
    }
    g.position.set(x, 0, z);
    return g;
  }

  function turretStack(x, z, h, r) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 8), stoneDarkMat);
    body.position.y = h / 2;
    g.add(body);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 1.3, r * 1.8, 8), roofMat);
    cap.position.y = h + r * 0.9;
    g.add(cap);
    g.position.set(x, 0, z);
    return g;
  }

  castleGroup.add(roundTower(1, -1, 27, 3.3, 2.4));
  castleGroup.add(roundTower(-11, -6, 16, 2.1, 3.0));
  castleGroup.add(squareTower(9, -8, 20, 5.5, 5.5));
  castleGroup.add(roundTower(-18, -2, 12, 1.7, 2.2));
  castleGroup.add(squareTower(15, -14, 13, 4, 4));
  castleGroup.add(roundTower(-6, -13, 9, 1.4, 2.8));
  castleGroup.add(turretStack(4, -4, 30, 0.9));
  castleGroup.add(turretStack(-2, -18, 8, 0.6));
  castleGroup.add(turretStack(19, -6, 21, 0.8));

  const mainHall = new THREE.Mesh(new THREE.BoxGeometry(22, 8, 10), stoneMat);
  mainHall.position.set(-2, 4, 3);
  castleGroup.add(mainHall);
  const gableGeo = new THREE.CylinderGeometry(0, 6.5, 4.5, 4, 1);
  const gable = new THREE.Mesh(gableGeo, roofMat);
  gable.rotation.y = Math.PI / 4; gable.rotation.z = Math.PI / 2;
  gable.scale.set(1, 1.55, 1);
  gable.position.set(-2, 10.2, 3);
  castleGroup.add(gable);
  for (let i = 0; i < 6; i++) {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.9), windowMat);
    w.position.set(-11 + i * 3.9, 4, 8.1);
    castleGroup.add(w);
  }
  for (let i = 0; i < 5; i++) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.75, 8, 1.1), stoneDarkMat);
    b.position.set(-11.5 + i * 4.6, 4, 8.5);
    castleGroup.add(b);
  }

  const wing = new THREE.Mesh(new THREE.BoxGeometry(10, 5, 7), stoneMat2);
  wing.position.set(-16, 2.5, -4);
  castleGroup.add(wing);
  castleGroup.add(crenellations(10, 5.4, 6, false, 1.4, -16, -0.5));

  const cliff = new THREE.Mesh(new THREE.ConeGeometry(30, 14, 7), cliffMat);
  cliff.position.set(0, -9, -8);
  cliff.rotation.y = 0.4;
  castleGroup.add(cliff);

  const bridge = new THREE.Mesh(new THREE.BoxGeometry(4, 0.6, 22), stoneDarkMat);
  bridge.position.set(2, -1.6, 16);
  castleGroup.add(bridge);
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 6; i++) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 1.4, 6), stoneDarkMat);
      post.position.set(2 + side * 1.9, -0.9, 6 + i * 3.6);
      castleGroup.add(post);
    }
  }

  castleGroup.position.set(0, -2, -40);
  scene.add(castleGroup);


  [[-8, 2, -30], [8, 2, -30], [0, 3, -24], [-14, 3, -32]].forEach(p => {
    const pl = new THREE.PointLight(0xffb84d, 0.55, 20);
    pl.position.set(...p);
    scene.add(pl);
  });


  //................MOUNTAINS...............................
  const mountainMat = new THREE.MeshStandardMaterial({ color: 0x131728, roughness: 1 });
  const mountainMatFar = new THREE.MeshStandardMaterial({ color: 0x0b0e1a, roughness: 1 });
  for (let i = 0; i < 10; i++) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(18 + Math.random() * 16, 30 + Math.random() * 28, 5 + Math.floor(Math.random() * 3)), i % 2 ? mountainMat : mountainMatFar);
    m.position.set(-115 + i * 26, 4, -128 - Math.random() * 30);
    m.rotation.y = Math.random() * Math.PI;
    scene.add(m);
  }



  const mistTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(200,205,225,0.35)'); g.addColorStop(1, 'rgba(200,205,225,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  })();
  const mistGroup = new THREE.Group();
  const mistPatches = [];
  for (let i = 0; i < 8; i++) {
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: mistTex, transparent: true, depthWrite: false, opacity: 0.28 }));
    spr.scale.set(18 + Math.random() * 14, 6 + Math.random() * 4, 1);
    spr.position.set(-50 + Math.random() * 100, -1.6 + Math.random() * 1.5, -5 + Math.random() * 40);
    mistGroup.add(spr);
    mistPatches.push({ spr, speed: 0.3 + Math.random() * 0.4, offset: Math.random() * 100 });
  }
  scene.add(mistGroup);

  /* ---------- Castle smoke ---------- */
  const smokeTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(128, 128, 16, 128, 128, 128);
    g.addColorStop(0, 'rgba(220,220,235,0.32)');
    g.addColorStop(0.4, 'rgba(190,190,210,0.18)');
    g.addColorStop(1, 'rgba(90,95,115,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  })();
  const smokeGroup = new THREE.Group();
  const smokePatches = [];
  for (let i = 0; i < 10; i++) {
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, transparent: true, depthWrite: false, opacity: 0.32 }));
    spr.scale.set(20 + Math.random() * 12, 8 + Math.random() * 4, 1);
    spr.position.set(-12 + Math.random() * 24, -1 + Math.random() * 5, -28 + Math.random() * 18);
    smokeGroup.add(spr);
    smokePatches.push({ spr, offset: Math.random() * Math.PI * 2, speed: 0.18 + Math.random() * 0.14 });
  }
  scene.add(smokeGroup);

  /* ---------- Owl ---------- */
  const owlGroup = new THREE.Group();
  const featherMat = new THREE.MeshStandardMaterial({ color: 0xf6f1e4, roughness: 0.75 });
  const featherShadeMat = new THREE.MeshStandardMaterial({ color: 0xd9d0bd, roughness: 0.8 });
  const eyeMatOwl = new THREE.MeshStandardMaterial({ color: 0x1a1410, roughness: 0.4 });
  const beakMat = new THREE.MeshStandardMaterial({ color: 0xd6a24a, roughness: 0.5 });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), featherMat);
  body.scale.set(0.85, 0.95, 1.5);
  owlGroup.add(body);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), featherMat);
  head.position.set(0, 0.18, 0.78);
  head.scale.set(1, 0.95, 0.95);
  owlGroup.add(head);

  const face = new THREE.Mesh(new THREE.CircleGeometry(0.32, 12), featherShadeMat);
  face.position.set(0, 0.18, 1.12);
  owlGroup.add(face);

  [-0.15, 0.15].forEach(x => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), eyeMatOwl);
    eye.position.set(x, 0.24, 1.18);
    owlGroup.add(eye);
  });

  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.22, 6), beakMat);
  beak.rotation.x = Math.PI / 2 + 0.3;
  beak.position.set(0, 0.08, 1.24);
  owlGroup.add(beak);

  [-0.18, 0.18].forEach(x => {
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.22, 5), featherMat);
    tuft.position.set(x, 0.58, 0.7);
    tuft.rotation.z = x > 0 ? -0.3 : 0.3;
    owlGroup.add(tuft);
  });

  const tailGroup = new THREE.Group();
  for (let i = -1; i <= 1; i++) {
    const feather = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.85), featherShadeMat);
    feather.position.set(i * 0.16, 0, -0.9);
    feather.rotation.y = i * 0.12;
    tailGroup.add(feather);
  }
  owlGroup.add(tailGroup);

  function buildWing(mirror) {
    const wing = new THREE.Group();
    const segments = [
      { w: 0.9, l: 1.0, x: 0.5, y: 0.05, rotZ: 0.05 },
      { w: 0.7, l: 0.9, x: 1.15, y: -0.05, rotZ: 0.18 },
      { w: 0.5, l: 0.75, x: 1.7, y: -0.12, rotZ: 0.34 },
    ];
    segments.forEach(s => {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(s.l, 0.04, s.w), featherMat);
      seg.position.set(s.x * (mirror ? -1 : 1), s.y, 0);
      seg.rotation.z = s.rotZ * (mirror ? -1 : 1);
      wing.add(seg);
    });
    return wing;
  }
  const wingL = buildWing(true); wingL.position.set(-0.35, 0.05, 0); owlGroup.add(wingL);
  const wingR = buildWing(false); wingR.position.set(0.35, 0.05, 0); owlGroup.add(wingR);

  owlGroup.scale.setScalar(1.15);
  scene.add(owlGroup);

  const owlCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-30, 22, 10),
    new THREE.Vector3(-10, 27, -20),
    new THREE.Vector3(10, 25, -50),
    new THREE.Vector3(30, 20, -30),
    new THREE.Vector3(10, 22, -3),
    new THREE.Vector3(-30, 22, 10),
  ], true);

  function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener('resize', resize);

  let t = 0;
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    t += dt;

    const owlT = (t * 0.028) % 1;
    const pos = owlCurve.getPointAt(owlT);
    const nextPos = owlCurve.getPointAt((owlT + 0.001) % 1);
    owlGroup.position.copy(pos);
    owlGroup.lookAt(nextPos);
    const flap = Math.sin(t * 9);
    wingL.rotation.z = flap * 0.55;
    wingR.rotation.z = -flap * 0.55;

    mistPatches.forEach(mp => {
      mp.spr.position.x += Math.sin(t * 0.1 + mp.offset) * 0.01;
      mp.spr.material.opacity = 0.2 + Math.sin(t * 0.3 + mp.offset) * 0.1;
    });

    //...........SMOKE EFFECT............................
    smokePatches.forEach(sp => {
      sp.spr.position.x += Math.sin(t * 0.12 + sp.offset) * 0.02;
      sp.spr.position.z += Math.cos(t * 0.08 + sp.offset * 1.7) * 0.02;
      sp.spr.position.y = -1.2 + Math.sin(t * 0.06 + sp.offset) * 0.16;
      sp.spr.material.opacity = 0.22 + Math.sin(t * 0.2 + sp.offset) * 0.08;
    });
    // ....................................................

    if (!dragging && performance.now() - lastInteraction > 2200) autoRotate = true;
    if (autoRotate) orbit.theta += dt * 0.045;
    updateCameraFromOrbit();

    renderer.render(scene, camera);

    if (t > 7) revealHouses();
  }
  animate();
})();


// const education = [
//   {
//     year: '2024 – 2028',
//     degree: 'Bachelor in Computer Application',
//     institution: 'Swami Vivekananda Institute Of Modern Science',
//     detail: 'Built a strong foundation in computer science with a clear focus on frontend development, working hands-on with modern web technologies and real-world projects. Consistently maintained solid academic performance while actively improving practical skills. CGPA: 8.40/10.',
//   },
//   {
//     year: '2023 – 2024',
//     degree: 'Higher Secondary (XII) — Science',
//     detail: 'Built a strong foundation in computer science with a clear focus on frontend development, working hands-on with modern web technologies and real-world projects. Consistently maintained solid academic performance while actively improving practical skills. CGPA: 8.40/10.',
//   },
//   {
//     year: '2021 – 2022',
//     degree: 'Secondary School (X)',
//     detail: 'Built a strong foundation in computer science with a clear focus on frontend development, working hands-on with modern web technologies and real-world projects. Consistently maintained solid academic performance while actively improving practical skills. CGPA: 8.40/10.',
//   },
// ];
