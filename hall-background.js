/* Enchanted Hall background: floating candles + magic embers (Education through last section) */
(function () {
  const canvas = document.getElementById('hall');
  if (!canvas || typeof THREE === 'undefined') return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const speed = reduce ? 0.25 : 1;
  const rand = (a, b) => a + Math.random() * (b - a);
  const ADD = THREE.AdditiveBlending;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050a1c, 0.014);
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 300);
  camera.position.set(0, 0, 30);

  function canvasTex(w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    draw(c.getContext('2d'), w, h);
    return new THREE.CanvasTexture(c);
  }
  const radial = (stops) => canvasTex(128, 128, (g) => {
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    stops.forEach((s) => r.addColorStop(s[0], s[1]));
    g.fillStyle = r;
    g.fillRect(0, 0, 128, 128);
  });
  const texHalo = radial([[0, 'rgba(255,214,140,.9)'], [0.25, 'rgba(255,160,60,.35)'], [1, 'rgba(255,120,20,0)']]);
  const texMist = radial([[0, 'rgba(150,175,255,.55)'], [1, 'rgba(150,175,255,0)']]);
  const texSpark = radial([[0, 'rgba(255,240,190,1)'], [0.4, 'rgba(255,200,90,.5)'], [1, 'rgba(255,190,60,0)']]);

  const texFlame = canvasTex(64, 128, (g) => {
    g.shadowColor = 'rgba(255,170,60,1)';
    g.shadowBlur = 14;
    const lg = g.createLinearGradient(0, 10, 0, 118);
    lg.addColorStop(0, 'rgba(255,150,40,.0)');
    lg.addColorStop(0.25, 'rgba(255,160,50,.9)');
    lg.addColorStop(0.62, 'rgba(255,232,160,1)');
    lg.addColorStop(0.9, 'rgba(110,160,255,.9)');
    lg.addColorStop(1, 'rgba(90,130,255,0)');
    g.fillStyle = lg;
    g.beginPath();
    g.moveTo(32, 8);
    g.bezierCurveTo(48, 42, 52, 76, 32, 116);
    g.bezierCurveTo(12, 76, 16, 42, 32, 8);
    g.fill();
    g.shadowBlur = 0;
    g.fillStyle = 'rgba(255,255,240,.85)';
    g.beginPath();
    g.ellipse(32, 84, 5, 16, 0, 0, 6.28);
    g.fill();
  });

  function waxTex() {
    return canvasTex(128, 256, (g, w, h) => {
      const lg = g.createLinearGradient(0, 0, 0, h);
      lg.addColorStop(0, '#fff6dc');
      lg.addColorStop(0.2, '#f4e1b2');
      lg.addColorStop(1, '#a58b5a');
      g.fillStyle = lg;
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 5; i++) {
        const x = rand(8, w - 8), len = rand(50, 150);
        g.strokeStyle = 'rgba(255,250,228,.85)';
        g.lineWidth = rand(4, 7);
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, len);
        g.stroke();
        g.fillStyle = 'rgba(255,250,228,.9)';
        g.beginPath();
        g.arc(x, len, 4, 0, 6.28);
        g.fill();
      }
    });
  }

  const SN = 1800, sp = new Float32Array(SN * 3), ss = new Float32Array(SN), sph = new Float32Array(SN);
  for (let i = 0; i < SN; i++) {
    sp[i * 3] = rand(-160, 160);
    sp[i * 3 + 1] = rand(-90, 90);
    sp[i * 3 + 2] = rand(-130, -60);
    ss[i] = rand(1.5, 5);
    sph[i] = rand(0, 6.28);
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  sg.setAttribute('aSize', new THREE.BufferAttribute(ss, 1));
  sg.setAttribute('aPhase', new THREE.BufferAttribute(sph, 1));
  const starMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPR: { value: renderer.getPixelRatio() } },
    transparent: true, depthWrite: false, blending: ADD,
    vertexShader: 'attribute float aSize;attribute float aPhase;uniform float uTime;uniform float uPR;varying float vA;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;vA=.4+.6*sin(uTime*1.3+aPhase);gl_PointSize=aSize*uPR*(100./-mv.z);}',
    fragmentShader: 'varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d)*vA;gl_FragColor=vec4(1.,.78,.36,a*1.15);}'
  });
  const stars = new THREE.Points(sg, starMat);
  scene.add(stars);

  const mists = [];
  for (let i = 0; i < 5; i++) {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: texMist, transparent: true, opacity: 0.12, depthWrite: false, fog: false }));
    m.scale.set(110, 60, 1);
    m.position.set(rand(-40, 40), rand(-14, 14), rand(-70, -30));
    scene.add(m);
    mists.push({ m, ph: rand(0, 6.28), sp: rand(0.03, 0.08) });
  }

  const candles = [];
  const mob = window.innerWidth < 700, cols = mob ? 2 : 5, rows = mob ? 4 : 3, cells = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (Math.random() < 0.3) continue;
    const ux = ((c + rand(0.15, 0.85)) / cols) * 1.9 - 0.95, uy = ((r + rand(0.15, 0.85)) / rows) * 1.9 - 0.95;
    const mid = Math.abs(ux) < 0.3 && Math.abs(uy) < 0.35;
    cells.push({ ux, uy, z: mid ? rand(-38, -28) : rand(-34, 10) });
  }
  const CN = cells.length;
  const bodyGeo = new THREE.CylinderGeometry(0.27, 0.3, 1, 20, 1, true);
  const topGeo = new THREE.CircleGeometry(0.27, 20); topGeo.rotateX(-Math.PI / 2);
  const wickGeo = new THREE.CylinderGeometry(0.02, 0.025, 0.32, 6);
  const topMat = new THREE.MeshBasicMaterial({ color: 0xffe2a0 });
  const wickMat = new THREE.MeshBasicMaterial({ color: 0x17120d });
  const spr = (map, o) => new THREE.Sprite(new THREE.SpriteMaterial({ map, blending: ADD, transparent: true, depthWrite: false, fog: false, opacity: o }));
  for (let i = 0; i < CN; i++) {
    const { ux, uy, z } = cells[i], h = rand(2.2, 3.6), g = new THREE.Group();
    const body = new THREE.Mesh(bodyGeo, new THREE.MeshBasicMaterial({ map: waxTex() })); body.scale.y = h; g.add(body);
    const top = new THREE.Mesh(topGeo, topMat); top.position.y = h / 2 + 0.01; g.add(top);
    const wick = new THREE.Mesh(wickGeo, wickMat); wick.position.y = h / 2 + 0.16; g.add(wick);
    const halo = spr(texHalo, 0.6); halo.position.y = h / 2 + 0.7; halo.scale.set(8, 8, 1); g.add(halo);
    const flame = spr(texFlame, 1); flame.position.y = h / 2 + 0.95; flame.scale.set(0.75, 1.5, 1); g.add(flame);
    scene.add(g);
    candles.push({ g, halo, flame, ux, uy, z, h, ph: rand(0, 6.28), s: rand(0.8, 1.25), bx: 0, by: 0, tilt: rand(-0.12, 0.12) });
  }
  function layout() {
    candles.forEach((c) => {
      const hh = (30 - c.z) * 0.577;
      c.bx = c.ux * hh * camera.aspect * 1.05;
      c.by = c.uy * hh;
    });
  }

  const EN = CN * 10, ep = new Float32Array(EN * 3), ec = new Float32Array(EN * 3), em = [];
  for (let i = 0; i < EN; i++) em.push({ c: i % CN, life: Math.random(), sp: rand(0.12, 0.28), ox: rand(-0.3, 0.3), ph: rand(0, 6.28) });
  const eg = new THREE.BufferGeometry();
  eg.setAttribute('position', new THREE.BufferAttribute(ep, 3));
  eg.setAttribute('color', new THREE.BufferAttribute(ec, 3));
  const embers = new THREE.Points(eg, new THREE.PointsMaterial({ size: 0.5, map: texSpark, vertexColors: true, transparent: true, blending: ADD, depthWrite: false, fog: false }));
  embers.frustumCulled = false;
  scene.add(embers);

  const LETTER = { line1: 'To the Curious Visitor', line2: 'The Great Portfolio Hall' };
  const letterTex = canvasTex(512, 352, (g, w, h) => {
    const lg = g.createLinearGradient(0, 0, w, h);
    lg.addColorStop(0, '#f6ead0');
    lg.addColorStop(1, '#d9c28c');
    g.fillStyle = lg;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(120,90,40,.55)';
    g.lineWidth = 3;
    g.strokeRect(10, 10, w - 20, h - 20);
    g.beginPath();
    g.moveTo(10, 10);
    g.lineTo(w / 2, 170);
    g.lineTo(w - 10, 10);
    g.stroke();
    const r = g.createRadialGradient(244, 156, 4, 256, 170, 46);
    r.addColorStop(0, '#c8403a');
    r.addColorStop(1, '#701515');
    g.fillStyle = r;
    g.beginPath();
    g.arc(256, 170, 44, 0, 6.28);
    g.fill();
    g.strokeStyle = 'rgba(255,215,190,.5)';
    g.lineWidth = 3;
    g.beginPath();
    g.arc(256, 170, 35, 0, 6.28);
    g.stroke();
    g.strokeStyle = 'rgba(255,225,200,.85)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(237, 150);
    g.lineTo(275, 150);
    g.lineTo(275, 175);
    g.quadraticCurveTo(275, 193, 256, 202);
    g.quadraticCurveTo(237, 193, 237, 175);
    g.closePath();
    g.stroke();
    g.fillStyle = 'rgba(255,230,205,.95)';
    g.font = 'bold 28px Georgia, serif';
    g.textAlign = 'center';
    g.fillText('H', 256, 184);
    g.fillStyle = '#1f4a36';
    g.font = 'italic 32px Georgia, serif';
    g.fillText(LETTER.line1, 256, 262);
    g.fillText(LETTER.line2, 256, 310);
  });
  const mail = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), new THREE.MeshBasicMaterial({ map: letterTex, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
  mail.scale.setScalar(3);
  mail.visible = false;
  const mailGlow = spr(texHalo, 0.45);
  mailGlow.scale.set(2.4, 2.4, 1);
  mailGlow.position.z = -0.2;
  mail.add(mailGlow);
  scene.add(mail);
  const L = { state: 'wait', w: 0.8, t: 0, dur: 4, z: 4, ph: 0, a: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Vector3() };
  function edge(s, hw, hh) {
    return s === 0 ? new THREE.Vector3(-hw * 1.3, rand(-hh, hh), 0)
      : s === 1 ? new THREE.Vector3(hw * 1.3, rand(-hh, hh), 0)
        : s === 2 ? new THREE.Vector3(rand(-hw, hw), hh * 1.3, 0)
          : new THREE.Vector3(rand(-hw, hw), -hh * 1.3, 0);
  }
  function launch() {
    const z = rand(-2, 6), hh = (30 - z) * 0.577, hw = hh * camera.aspect, s = (Math.random() * 4) | 0, e = (s + 1 + ((Math.random() * 3) | 0)) % 4;
    L.z = z;
    L.a.copy(edge(s, hw, hh));
    L.b.copy(edge(e, hw, hh));
    L.c.set(rand(-hw, hw) * 0.6, rand(-hh, hh) * 0.6, 0);
    L.t = 0;
    L.dur = rand(3, 4.2);
    L.ph = rand(0, 6.28);
  }
  const bz = new THREE.Vector3(), bd = new THREE.Vector3();

  let tx = 0, ty = 0, mx = 0, my = 0;
  addEventListener('pointermove', (e) => {
    tx = e.clientX / innerWidth * 2 - 1;
    ty = -(e.clientY / innerHeight * 2 - 1);
  }, { passive: true });

  function size() {
    const w = canvas.clientWidth || innerWidth;
    const h = canvas.clientHeight || innerHeight;
    return { w, h };
  }
  function resize() {
    const { w, h } = size();
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
    layout();
  }
  addEventListener('resize', resize);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(resize).observe(canvas.parentElement || canvas);
  }
  resize();

  const v = new THREE.Vector3();
  let raf = 0, t = 0, last = performance.now();
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05) * speed;
    last = now;
    t += dt;
    mx += (tx - mx) * 0.05;
    my += (ty - my) * 0.05;
    starMat.uniforms.uTime.value = t;
    camera.position.x += (mx * 2.5 - camera.position.x) * 0.04;
    camera.position.y += (my * 1.5 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    mists.forEach((o) => {
      o.m.position.x += Math.sin(t * o.sp + o.ph) * 0.03;
      o.m.material.opacity = 0.1 + 0.06 * Math.sin(t * 0.2 + o.ph);
    });

    candles.forEach((c) => {
      c.g.position.set(c.bx + Math.sin(t * 0.2 * c.s + c.ph) * 0.7, c.by + Math.sin(t * 0.5 * c.s + c.ph) * 0.6, c.z);
      c.g.rotation.z = c.tilt + Math.sin(t * 0.4 + c.ph) * 0.05;
      const f = 1 + 0.1 * Math.sin(t * 9 + c.ph) + 0.07 * Math.sin(t * 17 + c.ph * 2);
      v.copy(c.g.position).project(camera);
      const d = Math.hypot(v.x - tx, v.y - ty), b = Math.exp(-d * d * 7);
      c.flame.scale.set(0.75 * f * (1 + 0.25 * b), 1.5 * f * (1 + 0.35 * b), 1);
      c.flame.material.rotation = Math.sin(t * 3 + c.ph) * 0.06 - c.g.rotation.z;
      const hs = 8 * (1 + 0.35 * b);
      c.halo.scale.set(hs, hs, 1);
      c.halo.material.opacity = 0.55 + 0.4 * b + 0.05 * Math.sin(t * 9 + c.ph);
    });

    em.forEach((e, i) => {
      e.life += dt * e.sp;
      if (e.life > 1) {
        e.life = 0;
        e.c = (Math.random() * CN) | 0;
        e.ox = rand(-0.3, 0.3);
      }
      const c = candles[e.c], p = c.g.position, k = e.life;
      ep[i * 3] = p.x + e.ox + Math.sin(t * 1.2 + e.ph) * 0.6 * k;
      ep[i * 3 + 1] = p.y + c.h / 2 + 1 + k * 6;
      ep[i * 3 + 2] = p.z;
      const a = Math.sin(Math.PI * k) * 0.9;
      ec[i * 3] = a;
      ec[i * 3 + 1] = 0.78 * a;
      ec[i * 3 + 2] = 0.35 * a;
    });
    eg.attributes.position.needsUpdate = true;
    eg.attributes.color.needsUpdate = true;

    if (L.state === 'wait') {
      L.w -= dt;
      if (L.w <= 0) {
        launch();
        L.state = 'fly';
        mail.visible = true;
      }
    } else {
      L.t += dt;
      const u = L.t / L.dur;
      if (u >= 1) {
        L.state = 'wait';
        L.w = rand(1.2, 3);
        mail.visible = false;
      } else {
        const q = 1 - u;
        bz.set(0, 0, 0).addScaledVector(L.a, q * q).addScaledVector(L.c, 2 * q * u).addScaledVector(L.b, u * u);
        bd.set(0, 0, 0).addScaledVector(L.c.clone().sub(L.a), 2 * q).addScaledVector(L.b.clone().sub(L.c), 2 * u);
        mail.position.set(bz.x, bz.y, L.z);
        mail.rotation.set(Math.sin(L.t * 7 + L.ph) * 0.25, Math.sin(L.t * 5 + L.ph) * 0.4, Math.atan2(bd.y, bd.x) * 0.3 + Math.sin(L.t * 9) * 0.08);
      }
    }

    renderer.render(scene, camera);
  }
  window.HallBackground = {
    start() {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    },
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  HallBackground.start();
})();
