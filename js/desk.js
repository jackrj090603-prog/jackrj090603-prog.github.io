import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { loadGlbAvatar } from './glbAvatar.js';
import { makeRenderer, frameGate } from './perf.js';

// Cena "O que eu faço": avatar atrás de uma mesa em nogueira com terminal financeiro azul B3, candlesticks e BI
const ACCENT = 0x5aa8ff;

// Tela do monitor: terminal financeiro (candlesticks, KPIs azul/esmeralda e automação)
function makeScreen() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 320;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const colors = ['#5aa8ff', '#38d9a9', '#eef4ff', '#9cc8ff', '#ffd479'];
  const lines = Array.from({ length: 24 }, () => ({
    indent: Math.floor(Math.random() * 3),
    tokens: Array.from({ length: 1 + Math.floor(Math.random() * 3) }, () => ({
      w: 18 + Math.random() * 68, c: colors[Math.floor(Math.random() * colors.length)],
    })),
  }));
  const candles = [
    { o: 0.35, c: 0.56, hi: 0.64, lo: 0.30 },
    { o: 0.56, c: 0.48, hi: 0.62, lo: 0.42 },
    { o: 0.48, c: 0.72, hi: 0.78, lo: 0.44 },
    { o: 0.72, c: 0.65, hi: 0.80, lo: 0.58 },
    { o: 0.65, c: 0.84, hi: 0.90, lo: 0.60 },
    { o: 0.84, c: 0.76, hi: 0.92, lo: 0.70 },
    { o: 0.76, c: 0.93, hi: 0.98, lo: 0.72 },
    { o: 0.93, c: 0.88, hi: 0.97, lo: 0.82 },
  ];
  let offset = 0;

  return {
    tex,
    draw(t) {
      ctx.fillStyle = '#071226';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = '#0d1d3a';
      ctx.fillRect(0, 0, c.width, 24);
      ['#ff6b6b', '#ffd479', '#38d9a9'].forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(14 + i * 14, 12, 4, 0, 7);
        ctx.fill();
      });

      ctx.fillStyle = '#0c1b36';
      ctx.fillRect(14, 36, 236, 134);
      candles.forEach((cd, i) => {
        const wave = Math.sin(t * 1.9 + i * 0.8) * 0.04;
        const x = 32 + i * 26;
        const up = cd.c >= cd.o;
        const col = up ? '#38d9a9' : '#5aa8ff';
        const yHi = 158 - (cd.hi + wave) * 108;
        const yLo = 158 - (cd.lo + wave) * 108;
        const yTop = 158 - (Math.max(cd.o, cd.c) + wave) * 108;
        const yBot = 158 - (Math.min(cd.o, cd.c) + wave) * 108;
        ctx.strokeStyle = col;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 6, yHi);
        ctx.lineTo(x + 6, yLo);
        ctx.stroke();
        ctx.fillStyle = col;
        ctx.fillRect(x, yTop, 12, Math.max(8, yBot - yTop));
      });

      for (let k = 0; k < 2; k++) {
        const x = 264 + k * 120;
        ctx.fillStyle = '#0c1b36';
        ctx.fillRect(x, 36, 110, 60);
        ctx.fillStyle = k ? '#38d9a9' : '#5aa8ff';
        ctx.fillRect(x + 12, 50, 44, 7);
        ctx.fillStyle = '#eef4ff';
        ctx.fillRect(x + 12, 66, 78, 12);
      }
      ctx.fillStyle = '#0c1b36';
      ctx.fillRect(264, 106, 230, 64);
      ctx.strokeStyle = '#5aa8ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(298, 138);
      ctx.lineTo(460, 138);
      ctx.stroke();
      [298, 378, 460].forEach((nx, i) => {
        const active = Math.floor(t * 2) % 3 === i;
        ctx.fillStyle = active ? '#38d9a9' : '#5aa8ff';
        ctx.beginPath();
        ctx.arc(nx, 138, active ? 11 : 9, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = '#0a1730';
      ctx.fillRect(14, 182, 480, 124);
      offset = (t * 16) % (lines.length * 16);
      for (let i = 0; i < 7; i++) {
        const idx = (Math.floor(offset / 16) + i) % lines.length;
        const y = 194 + i * 16 - (offset % 16) * 0.4;
        if (y < 186 || y > 294) continue;
        ctx.fillStyle = '#253d66';
        ctx.fillRect(24, y, 14, 7);
        let x = 48 + lines[idx].indent * 20;
        for (const tk of lines[idx].tokens) {
          ctx.fillStyle = tk.c;
          ctx.globalAlpha = 0.9;
          ctx.fillRect(x, y, tk.w, 7);
          x += tk.w + 9;
        }
        ctx.globalAlpha = 1;
      }
      if (Math.floor(t * 2) % 2) {
        ctx.fillStyle = '#5aa8ff';
        ctx.fillRect(48, 286, 8, 12);
      }
      tex.needsUpdate = true;
    },
  };
}

function floorGlow() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(180,218,255,0.65)');
  g.addColorStop(0.4, 'rgba(90,168,255,0.28)');
  g.addColorStop(1, 'rgba(90,168,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 7),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(0.2, 0.01, 1);
  return mesh;
}

function buildDesk() {
  const g = new THREE.Group();
  const walnut = new THREE.MeshPhysicalMaterial({ color: 0x6b472f, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3 });
  const frontPanel = new THREE.MeshPhysicalMaterial({ color: 0x0f2144, roughness: 0.55, clearcoat: 0.2 });
  const metal = new THREE.MeshStandardMaterial({ color: 0x162033, roughness: 0.38, metalness: 0.65 });
  const black = new THREE.MeshStandardMaterial({ color: 0x0b0f18, roughness: 0.45 });
  const box = (w, h, d, mat, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    g.add(m);
    return m;
  };

  const topY = 2.05;
  box(4.4, 0.14, 1.9, walnut, 0.2, topY, 1.35);
  box(4.1, 1.55, 0.06, frontPanel, 0.2, topY - 0.85, 2.22);
  for (const x of [-1.85, 2.25]) for (const z of [0.55, 2.15]) box(0.1, topY, 0.1, metal, x, topY / 2, z);

  const screen = makeScreen();
  const mon = new THREE.Group();
  mon.position.set(1.2, topY + 0.06, 1.55);
  mon.rotation.y = -2.55;
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.04, 32), metal);
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.6, 0.06), metal);
  neck.position.y = 0.3;
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.08, 0.07), black);
  frame.position.y = 0.95;
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.64, 0.97), new THREE.MeshBasicMaterial({ map: screen.tex, toneMapped: false }));
  panel.position.set(0, 0.95, 0.036);
  [base, neck, frame].forEach((m) => { m.castShadow = true; });
  mon.add(base, neck, frame, panel);
  const glow = new THREE.PointLight(ACCENT, 6, 4, 1.6);
  glow.position.set(0, 0.95, 0.5);
  mon.add(glow);
  g.add(mon);

  const kb = box(1.3, 0.05, 0.42, black, 0.05, topY + 0.085, 0.95);
  kb.rotation.y = -0.25;
  const keyGeo = new THREE.BoxGeometry(0.075, 0.025, 0.075);
  const keys = new THREE.InstancedMesh(keyGeo, new THREE.MeshStandardMaterial({ color: 0x26324d, roughness: 0.5 }), 14 * 4);
  const tmp = new THREE.Object3D();
  let k = 0;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 14; c++) {
    tmp.position.set(-0.56 + c * 0.086, 0.035, -0.14 + r * 0.092);
    tmp.updateMatrix();
    keys.setMatrixAt(k++, tmp.matrix);
  }
  kb.add(keys);
  const mouse = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.09, 6, 12), black);
  mouse.rotation.x = Math.PI / 2;
  mouse.scale.set(1, 1, 0.55);
  mouse.position.set(0.95, topY + 0.1, 0.95);
  g.add(mouse);
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.12, 0.28, 32), new THREE.MeshPhysicalMaterial({ color: ACCENT, roughness: 0.3, clearcoat: 0.6 }));
  mug.position.set(-1.25, topY + 0.2, 1.25);
  mug.castShadow = true;
  g.add(mug);

  return { group: g, screen };
}

export async function initDesk(canvas) {
  const renderer = makeRenderer(canvas, { shadows: true });
  const gate = frameGate();

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.35;
  renderer.toneMappingExposure = 1.05;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const look = new THREE.Vector3(0.35, 2.05, 0.9);

  const key = new THREE.DirectionalLight(0xfff1e6, 2.35);
  key.position.set(3, 4, 6);
  const rimR = new THREE.DirectionalLight(0xffffff, 1.2);
  rimR.position.set(4, 3, -3);
  scene.add(key, rimR);

  const spot = new THREE.SpotLight(0xffffff, 70, 14, 0.55, 0.6, 1.5);
  spot.position.set(0.4, 8.5, 2.2);
  spot.target.position.set(0.2, 0, 1);
  spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024);
  spot.shadow.bias = -0.0005;
  scene.add(spot, spot.target);
  const fill = new THREE.DirectionalLight(0xcfe0ff, 0.72);
  fill.position.set(-5, 1, 3);
  const rim = new THREE.DirectionalLight(0x5aa8ff, 1.5);
  rim.position.set(-4, 3, -4);
  scene.add(fill, rim, new THREE.HemisphereLight(0xeaf2ff, 0x081734, 0.58));

  const shadowFloor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: 0.45 }));
  shadowFloor.rotation.x = -Math.PI / 2;
  shadowFloor.receiveShadow = true;
  const glowFloor = floorGlow();
  scene.add(shadowFloor, glowFloor);

  const { group: desk, screen } = buildDesk();
  scene.add(desk);

  const SEAT_Y = 0;
  const rig = await loadGlbAvatar();
  rig.root.rotation.y = 0.35;
  rig.root.position.set(-0.15, SEAT_Y, -0.1);
  rig.root.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  scene.add(rig.root);

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const dist = 11 / Math.min(1, camera.aspect * 1.05);
    const dir = new THREE.Vector3(-0.52, 0.36, 0.78).normalize();
    camera.position.copy(look).addScaledVector(dir, dist);
    camera.lookAt(look);
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  const pointer = { x: 0, y: 0, inside: false };
  window.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = (e.clientX - (r.left + r.width * 0.36)) / (window.innerWidth / 2);
    pointer.y = -(e.clientY - (r.top + r.height * 0.3)) / (window.innerHeight / 2);
    pointer.inside = true;
  });
  document.documentElement.addEventListener('pointerleave', () => { pointer.inside = false; });

  let visible = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);

  const cur = { torso: 0, neckX: 0, neckY: 0, headX: 0, headY: 0, roll: 0 };
  const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
  const ease = (x) => x * x * (3 - 2 * x);
  const smooth = (a, b, x) => ease(THREE.MathUtils.clamp((x - a) / (b - a), 0, 1));
  const clock = new THREE.Clock();
  let lastScreen = 0;

  function tick() {
    requestAnimationFrame(tick);
    if (!visible || !gate()) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    const top = canvas.parentElement.getBoundingClientRect().top;
    const trans = THREE.MathUtils.clamp(1 - (top - window.innerHeight * 0.12) / (window.innerHeight * 0.95), 0, 1);
    const d = smooth(0.1, 0.55, trans);
    desk.position.y = -(1 - d) * 2.6;
    glowFloor.material.opacity = d;
    const a = smooth(0.45, 0.8, trans);
    rig.root.visible = a > 0.01;
    rig.root.position.y = SEAT_Y + (1 - a) * 1.3;

    let yaw = 0.62 + Math.sin(t * 0.9) * 0.06 + Math.sin(t * 2.3) * 0.02;
    let pitch = 0.22 + Math.sin(t * 1.3) * 0.03;
    if (pointer.inside) {
      yaw = THREE.MathUtils.clamp(pointer.x * 0.85 + 0.35, -0.6, 1.1);
      pitch = THREE.MathUtils.clamp(-pointer.y * 0.55 + 0.05, -0.45, 0.45);
    }
    yaw -= rig.root.rotation.y;
    cur.neckY = damp(cur.neckY, yaw * 0.35, 4, dt);
    cur.headY = damp(cur.headY, yaw * 0.65, 6, dt);
    cur.neckX = damp(cur.neckX, pitch * 0.3, 4, dt);
    cur.headX = damp(cur.headX, pitch * 0.7 + Math.abs(Math.sin(t * 7)) * 0.012, 6, dt);
    cur.roll = damp(cur.roll, -yaw * 0.06, 4, dt);
    rig.update(cur, t);

    if (t - lastScreen > 0.08) { screen.draw(t); lastScreen = t; }
    renderer.render(scene, camera);
  }
  tick();
}
