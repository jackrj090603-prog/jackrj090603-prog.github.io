import * as THREE from 'three';
import { taperedTube } from './avatar.js';
import { LOW } from './perf.js';

// Personaliza o modelo "BONECO" (DAPENHA, CC BY 4.0) — models/avatar.glb
// Visual autoral inspirado na foto real do Jack na B3:
// jaqueta/overshirt bege-areia aberta sobre camiseta preta, gola estruturada,
// bolsos frontais, pin redondo Peru · Brasil na lapela, óculos escuros finos,
// sorriso simpático e cabelo preto liso cheio com franja natural.
const C = {
  skin: 0xc28a63,
  jacket: 0xcab694,      // jaqueta bege-areia (como na foto da B3)
  jacketShade: 0xb09a75, // detalhes de gola, punhos, bolsos e barra
  tee: 0x171d1b,         // camiseta preta-esmeralda por baixo
  button: 0x4b3f30,      // botões escuros da jaqueta
  pants: 0x151b1a,       // calça/bermuda escura
  belt: 0x26201a,
  shoes: 0xf0ece2,       // tênis off-white
  brow: 0x141212,
  eye: 0x0b0a0d,
  hair: 0x111011,
  hairLight: 0x1e1c1d,
  frame: 0x14171a,
  smile: 0x5c2f1e,
};

const skinMat = (extra = {}) => new THREE.MeshPhysicalMaterial({
  color: C.skin, roughness: 0.56, sheen: 0.32, sheenColor: 0xffc69e, sheenRoughness: 0.55,
  clearcoat: 0.04, clearcoatRoughness: 0.65, ...extra,
});
const twill = (color) => new THREE.MeshPhysicalMaterial({
  color, roughness: 0.82, sheen: 0.28, sheenRoughness: 0.65, sheenColor: 0xf2e4c9,
});
const cotton = (color) => new THREE.MeshPhysicalMaterial({
  color, roughness: 0.9, sheen: 0.2, sheenRoughness: 0.75, sheenColor: 0x455852,
});

function paint(mesh, H, colorOf, material) {
  const pos = mesh.geometry.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const col = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    col.set(colorOf(pos.getX(i), pos.getY(i) / H, pos.getZ(i)));
    colors.set([col.r, col.g, col.b], i * 3);
  }
  mesh.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  material.color.set(0xffffff);
  material.vertexColors = true;
  mesh.material = material;
}

function inflate(mesh, H, amount) {
  const pos = mesh.geometry.attributes.position, nor = mesh.geometry.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    const a = amount(pos.getX(i), pos.getY(i) / H);
    if (!a) continue;
    pos.setXYZ(i, pos.getX(i) + nor.getX(i) * a, pos.getY(i) + nor.getY(i) * a, pos.getZ(i) + nor.getZ(i) * a);
  }
  pos.needsUpdate = true;
  mesh.geometry.computeBoundingBox();
  mesh.geometry.computeBoundingSphere();
}

export function customizeBoneco({ meshes, H, addToHead, addToBody }) {
  const [features, boots, hemFront, eyes, hemBack, body, shorts, headArms] = meshes;
  const w = (x) => x / H;
  const NECK = 0.735;

  eyes.material = new THREE.MeshPhysicalMaterial({ color: C.eye, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.03 });
  boots.material = new THREE.MeshPhysicalMaterial({ color: C.shoes, roughness: 0.55 });
  for (const m of [hemFront, hemBack, shorts]) m.material = cotton(C.pants);
  paint(features, H, (x, yf) => {
    if (yf < 0.6) return C.belt;
    if (yf > 0.912) return C.brow;
    return C.skin;
  }, skinMat());

  const p = new THREE.Vector3();
  const hp = headArms.geometry.attributes.position, bp = body.geometry.attributes.position;
  let wristY = Infinity, shoulderY = 0;
  const neck = new THREE.Vector3(); let nNeck = 0, neckR = 0;
  const headBox = new THREE.Box3(), torso = new THREE.Box3();
  for (let i = 0; i < hp.count; i++) {
    p.fromBufferAttribute(hp, i);
    if (p.y < NECK * H) wristY = Math.min(wristY, p.y);
    if (p.y > 0.745 * H) headBox.expandByPoint(p);
    if (p.y > 0.725 * H && p.y < 0.742 * H && Math.abs(p.x) < 0.1 * H) { neck.add(p); nNeck++; }
  }
  neck.divideScalar(nNeck || 1);
  for (let i = 0; i < hp.count; i++) {
    p.fromBufferAttribute(hp, i);
    if (p.y > 0.725 * H && p.y < 0.742 * H && Math.abs(p.x) < 0.1 * H) neckR = Math.max(neckR, Math.hypot(p.x - neck.x, p.z - neck.z));
  }
  for (let i = 0; i < bp.count; i++) {
    p.fromBufferAttribute(bp, i);
    if (p.y < 0.745 * H) shoulderY = Math.max(shoulderY, p.y);
    if (p.y > 0.5 * H && p.y < 0.73 * H && Math.abs(w(p.x)) <= 0.17) torso.expandByPoint(p);
  }

  eyes.geometry.computeBoundingBox();
  const eyeBox = eyes.geometry.boundingBox.clone();

  // Jaqueta bege-areia aberta no centro revelando a camiseta preta por baixo!
  const isTop = (x, yf) => yf >= 0.28 && Math.abs(w(x)) <= 0.17;
  const isCenterTee = (x, yf, z) => z > 0 && yf >= 0.50 && yf <= 0.74 && Math.abs(w(x)) < 0.056;
  const isPlacketEdge = (x, yf, z) => z > 0 && yf >= 0.50 && yf <= 0.74 && Math.abs(w(x)) >= 0.056 && Math.abs(w(x)) < 0.068;

  paint(body, H, (x, yf, z) => {
    if (!isTop(x, yf)) return C.skin;
    if (isCenterTee(x, yf, z)) return C.tee;
    if (isPlacketEdge(x, yf, z)) return C.jacketShade;
    if (yf < 0.53) return C.jacketShade;
    return C.jacket;
  }, twill(C.jacket));

  // Dá leve volume de jaqueta nas laterais e costas, mantendo a camiseta central levemente recuada
  inflate(body, H, (x, yf) => {
    if (!isTop(x, yf)) return 0;
    const base = 0.019 * H * THREE.MathUtils.smoothstep(yf, 0.5, 0.52);
    const jacketSide = THREE.MathUtils.smoothstep(Math.abs(w(x)), 0.05, 0.075);
    return base * (0.45 + 0.75 * jacketSide);
  });

  // Mangas da jaqueta bege-areia com punho dobrado/canelado
  const cuffY = wristY / H + 0.036;
  paint(headArms, H, (x, yf) => {
    if (yf >= NECK) return C.skin;
    if (yf < cuffY) return C.jacketShade;
    return C.jacket;
  }, skinMat({ roughness: 0.68 }));
  inflate(headArms, H, (x, yf) => (yf < NECK ? 0.015 * H * (1 - THREE.MathUtils.smoothstep(yf, NECK - 0.02, NECK)) : 0));

  addToBody(buildOvershirtDetails(neck, neckR, shoulderY, torso, body, H));
  addToBody(buildLapelPin(body, torso, H));
  addToHead(buildStraightHair(headArms, headBox, H));
  addToHead(buildGlasses(eyeBox, headBox, H));
  addToHead(buildSmile(headArms, eyeBox, headBox, H));
}

// Gola estruturada da jaqueta bege, gola redonda da camiseta preta, lapelas, bolsos frontais e botões
function buildOvershirtDetails(neck, neckR, shoulderY, torso, body, H) {
  const g = new THREE.Group();
  const jacketMat = twill(C.jacket);
  const shadeMat = twill(C.jacketShade);
  const teeMat = cotton(C.tee);
  const btnMat = new THREE.MeshStandardMaterial({ color: C.button, roughness: 0.45, metalness: 0.25 });

  const R = Math.min(neckR * 1.38, (torso.max.x - torso.min.x) * 0.29);
  const cx = (torso.min.x + torso.max.x) / 2;

  // Gola redonda da camiseta preta rente ao pescoço
  const teeCollar = new THREE.Mesh(new THREE.TorusGeometry(R * 0.88, R * 0.13, 16, 48), teeMat);
  teeCollar.position.set(neck.x, shoulderY + R * 0.02, neck.z + R * 0.04);
  teeCollar.rotation.set(Math.PI / 2 + 0.22, 0, 0);
  teeCollar.scale.set(1.06, 0.92, 1);
  g.add(teeCollar);

  // Gola estruturada aberta da jaqueta bege (envolve nuca e laterais, aberta na frente sobre a camiseta)
  const collarArc = new THREE.Mesh(
    new THREE.TorusGeometry(R * 1.15, R * 0.21, 18, 48, Math.PI * 1.28),
    jacketMat,
  );
  collarArc.position.set(neck.x, shoulderY + R * 0.08, neck.z - R * 0.06);
  collarArc.rotation.set(Math.PI / 2 + 0.2, 0, Math.PI * 0.86);
  collarArc.scale.set(1.12, 0.98, 0.78);
  g.add(collarArc);

  const ray = new THREE.Raycaster();
  const frontZ = (x, y) => {
    ray.set(new THREE.Vector3(x, y, torso.max.z + H), new THREE.Vector3(0, 0, -1));
    const hit = ray.intersectObject(body)[0];
    return hit ? hit.point.z : torso.max.z;
  };

  // Bordas finas da jaqueta aberta + bolsos limpos nos painéis laterais
  for (const side of [-1, 1]) {
    const xEdge = cx + side * 0.060 * H;
    const pts = [0.712, 0.652, 0.592, 0.532].map((yf) => {
      const y = yf * H;
      return new THREE.Vector3(xEdge, y, frontZ(xEdge, y) + 0.004 * H);
    });
    g.add(taperedTube(new THREE.CatmullRomCurve3(pts), 0.0052 * H, shadeMat, () => 1, 20, 8));

    // Bolso quadrado com aba bem posicionado no peito (afastado da borda)
    const pw = (torso.max.x - torso.min.x) * 0.165;
    const ph = 0.046 * H;
    const px = cx + side * (torso.max.x - torso.min.x) * 0.31;
    const py = 0.625 * H;
    const pocketGeo = new THREE.PlaneGeometry(1, 1, 8, 6);
    const pp = pocketGeo.attributes.position;
    for (let i = 0; i < pp.count; i++) {
      const x = px + pp.getX(i) * pw;
      const y = py + pp.getY(i) * ph;
      pp.setXYZ(i, x, y, frontZ(x, y) + 0.005 * H);
    }
    pocketGeo.computeVertexNormals();
    g.add(new THREE.Mesh(pocketGeo, shadeMat));

    // Aba superior do bolso
    const flapGeo = new THREE.PlaneGeometry(1, 1, 8, 2);
    const fp = flapGeo.attributes.position;
    for (let i = 0; i < fp.count; i++) {
      const x = px + fp.getX(i) * (pw * 1.04);
      const y = py + ph * 0.42 + fp.getY(i) * (ph * 0.3);
      fp.setXYZ(i, x, y, frontZ(x, y) + 0.0085 * H);
    }
    flapGeo.computeVertexNormals();
    g.add(new THREE.Mesh(flapGeo, jacketMat));
  }

  // Botões limpos sobre a borda da jaqueta
  for (const yf of [0.68, 0.625, 0.57]) {
    const bx = cx - 0.060 * H;
    const by = yf * H;
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.0062 * H, 0.0062 * H, 0.0045 * H, 16), btnMat);
    btn.rotation.x = Math.PI / 2;
    btn.position.set(bx, by, frontZ(bx, by) + 0.011 * H);
    g.add(btn);
  }

  return g;
}

// Broche redondo discreto na lapela esquerda da jaqueta (como o pin da foto na B3!) com bandeiras Peru · Brasil
function buildLapelPin(body, torso, H) {
  const c = document.createElement('canvas');
  c.width = 160; c.height = 160;
  const ctx = c.getContext('2d');

  ctx.beginPath();
  ctx.arc(80, 80, 74, 0, Math.PI * 2);
  ctx.fillStyle = '#071311';
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#e0b45c';
  ctx.stroke();

  // Metade esquerda: Peru
  ctx.save();
  ctx.beginPath();
  ctx.arc(80, 80, 66, Math.PI / 2, Math.PI * 1.5);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = '#d91023';
  ctx.fillRect(14, 14, 24, 132);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(38, 14, 22, 132);
  ctx.fillStyle = '#d91023';
  ctx.fillRect(60, 14, 20, 132);
  ctx.restore();

  // Metade direita: Brasil
  ctx.save();
  ctx.beginPath();
  ctx.arc(80, 80, 66, -Math.PI / 2, Math.PI / 2);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = '#009c3b';
  ctx.fillRect(80, 14, 70, 132);
  ctx.fillStyle = '#ffdf00';
  ctx.beginPath();
  ctx.moveTo(80, 38);
  ctx.lineTo(138, 80);
  ctx.lineTo(80, 122);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#002776';
  ctx.beginPath();
  ctx.arc(98, 80, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Linha divisória dourada central
  ctx.strokeStyle = '#e0b45c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(80, 14);
  ctx.lineTo(80, 146);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const cx = (torso.min.x + torso.max.x) / 2 + (torso.max.x - torso.min.x) * 0.31;
  const cy = 0.682 * H;
  const ray = new THREE.Raycaster();
  ray.set(new THREE.Vector3(cx, cy, torso.max.z + H), new THREE.Vector3(0, 0, -1));
  const hit = ray.intersectObject(body)[0];
  const cz = (hit ? hit.point.z : torso.max.z) + 0.012 * H;

  const pin = new THREE.Mesh(
    new THREE.CircleGeometry(0.0155 * H, 28),
    new THREE.MeshPhysicalMaterial({ map: tex, transparent: true, roughness: 0.25, clearcoat: 0.9 }),
  );
  pin.position.set(cx, cy, cz);
  return pin;
}

// Óculos modernos escuros finos (inspirados na foto do Jack na B3)
function buildGlasses(eyeBox, headBox, H) {
  const g = new THREE.Group();
  const eyeCenter = eyeBox.getCenter(new THREE.Vector3());
  const eyeSize = eyeBox.getSize(new THREE.Vector3());
  const headCenter = headBox.getCenter(new THREE.Vector3());
  const headHalf = headBox.getSize(new THREE.Vector3()).multiplyScalar(0.5);

  const frameMat = new THREE.MeshPhysicalMaterial({
    color: C.frame, roughness: 0.28, metalness: 0.2, clearcoat: 0.65, clearcoatRoughness: 0.2,
  });
  const lensMat = new THREE.MeshPhysicalMaterial({
    color: 0xf7ecd2, transparent: true, opacity: 0.13, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.04,
    depthWrite: false,
  });

  const sep = eyeSize.x * 0.37;
  const rw = Math.min(sep * 0.76, eyeSize.x * 0.27);
  const rh = eyeSize.y * 0.64;
  const zFront = eyeBox.max.z + 0.014 * H;
  const yMid = eyeCenter.y + 0.002 * H;
  const tubeR = 0.0036 * H;

  function roundedRectCurve(cx, cy, w, h, r, z) {
    const pts = [];
    const corners = [
      [cx + w - r, cy + h - r, 0, Math.PI / 2],
      [cx - w + r, cy + h - r, Math.PI / 2, Math.PI],
      [cx - w + r, cy - h + r, Math.PI, Math.PI * 1.5],
      [cx + w - r, cy - h + r, Math.PI * 1.5, Math.PI * 2],
    ];
    for (const [ox, oy, a0, a1] of corners) {
      for (let s = 0; s <= 5; s++) {
        const a = a0 + (a1 - a0) * (s / 5);
        pts.push(new THREE.Vector3(ox + Math.cos(a) * r, oy + Math.sin(a) * r, z));
      }
    }
    return new THREE.CatmullRomCurve3(pts, true);
  }

  for (const side of [-1, 1]) {
    const lx = eyeCenter.x + side * sep;
    const curve = roundedRectCurve(lx, yMid, rw, rh, rh * 0.34, zFront);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 36, tubeR, 8, true), frameMat));

    const lensShape = new THREE.Shape();
    const w = rw * 0.95, h = rh * 0.95, r = h * 0.32;
    lensShape.moveTo(-w + r, -h);
    lensShape.lineTo(w - r, -h);
    lensShape.quadraticCurveTo(w, -h, w, -h + r);
    lensShape.lineTo(w, h - r);
    lensShape.quadraticCurveTo(w, h, w - r, h);
    lensShape.lineTo(-w + r, h);
    lensShape.quadraticCurveTo(-w, h, -w, h - r);
    lensShape.lineTo(-w, -h + r);
    lensShape.quadraticCurveTo(-w, -h, -w + r, -h);
    const lens = new THREE.Mesh(new THREE.ShapeGeometry(lensShape, 8), lensMat);
    lens.position.set(lx, yMid, zFront - 0.002 * H);
    g.add(lens);

    const templeStart = new THREE.Vector3(lx + side * rw, yMid + rh * 0.25, zFront);
    const templeMid = new THREE.Vector3(headCenter.x + side * (headHalf.x * 0.98), yMid + rh * 0.25, headCenter.z + headHalf.z * 0.12);
    const templeEnd = new THREE.Vector3(headCenter.x + side * (headHalf.x * 0.92), yMid - rh * 0.12, headCenter.z - headHalf.z * 0.24);
    g.add(taperedTube(new THREE.CatmullRomCurve3([templeStart, templeMid, templeEnd]), tubeR * 0.85, frameMat, () => 1, 16, 6));
  }

  const bridge = new THREE.CatmullRomCurve3([
    new THREE.Vector3(eyeCenter.x - (sep - rw), yMid + rh * 0.18, zFront),
    new THREE.Vector3(eyeCenter.x, yMid + rh * 0.28, zFront + 0.006 * H),
    new THREE.Vector3(eyeCenter.x + (sep - rw), yMid + rh * 0.18, zFront),
  ]);
  g.add(taperedTube(bridge, tubeR * 0.9, frameMat, () => 1, 12, 6));

  return g;
}

// Sorriso simpático curvado para cima sobre o rosto
function buildSmile(headMesh, eyeBox, headBox, H) {
  const eyeCenter = eyeBox.getCenter(new THREE.Vector3());
  const headCenter = headBox.getCenter(new THREE.Vector3());
  const headHalf = headBox.getSize(new THREE.Vector3()).multiplyScalar(0.5);
  const ray = new THREE.Raycaster();

  const yBase = eyeBox.min.y - 0.068 * H;
  const span = headHalf.x * 0.34;
  const pts = [-1, -0.5, 0, 0.5, 1].map((t) => {
    const x = eyeCenter.x + t * span;
    const y = yBase + t * t * 0.014 * H;
    ray.set(new THREE.Vector3(x, y, headCenter.z + H), new THREE.Vector3(0, 0, -1));
    const hit = ray.intersectObject(headMesh)[0];
    const z = (hit ? hit.point.z : headBox.max.z) + 0.004 * H;
    return new THREE.Vector3(x, y, z);
  });
  const mat = new THREE.MeshStandardMaterial({ color: C.smile, roughness: 0.55 });
  return taperedTube(
    new THREE.CatmullRomCurve3(pts),
    0.0048 * H,
    mat,
    (u) => 0.35 + 0.65 * Math.sin(Math.PI * u) ** 0.5,
    24,
    8,
  );
}

function softStrandGeometry() {
  const pts = [
    new THREE.Vector3(0, 0.04, -0.02),
    new THREE.Vector3(0, -0.32, 0.11),
    new THREE.Vector3(0, -0.72, 0.12),
    new THREE.Vector3(0, -1.06, 0.02),
  ];
  const taper = (u) => {
    const root = Math.min(1, u * 5.0) ** 0.4;
    const tip = Math.max(0.18, (1 - u) ** 0.52);
    return root * tip;
  };
  const g = taperedTube(new THREE.CatmullRomCurve3(pts), 0.28, null, taper, 16, 10).geometry;
  g.scale(1.45, 1.0, 0.44);
  g.computeVertexNormals();
  return g;
}

function seeded(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildStraightHair(headMesh, headBox, H) {
  const group = new THREE.Group();
  const rand = seeded(20261203);
  const center = headBox.getCenter(new THREE.Vector3());
  const half = headBox.getSize(new THREE.Vector3()).multiplyScalar(0.5);
  const size = Math.min(half.x, half.y, half.z);

  const ray = new THREE.Raycaster();
  const surface = (dir) => {
    ray.set(center.clone().addScaledVector(dir, H), dir.clone().negate());
    return ray.intersectObject(headMesh)[0];
  };

  const capMat = new THREE.MeshPhysicalMaterial({
    color: C.hair, roughness: 0.62, sheen: 0.34, sheenColor: 0x35353d, sheenRoughness: 0.55,
  });
  const capGeo = new THREE.SphereGeometry(1, LOW ? 30 : 48, LOW ? 22 : 34, 0, Math.PI * 2, 0, Math.PI * 0.56);
  const pos = capGeo.attributes.position;
  const X = new THREE.Vector3(1, 0, 0);
  const v = new THREE.Vector3();
  const CAP_TILT = -0.44;
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).applyAxisAngle(X, CAP_TILT).normalize();
    if (v.z > 0.25 && v.y < 0.56) {
      const frontPull = THREE.MathUtils.smoothstep(v.z, 0.25, 0.85);
      v.y = THREE.MathUtils.lerp(v.y, Math.max(v.y, 0.52), frontPull * 0.88);
      v.normalize();
    }
    const hit = surface(v.clone().multiply(half).normalize());
    if (hit) {
      const local = hit.point.clone().sub(center);
      const topBoost = Math.max(0, local.y / half.y);
      const lift = size * (0.042 + 0.085 * topBoost);
      const n = hit.face ? hit.face.normal : v;
      pos.setXYZ(i, hit.point.x + n.x * lift, hit.point.y + n.y * lift, hit.point.z + n.z * lift);
    } else {
      pos.setXYZ(i, center.x + v.x * half.x * 1.04, center.y + v.y * half.y * 1.04, center.z + v.z * half.z * 1.04);
    }
  }
  capGeo.computeVertexNormals();
  group.add(new THREE.Mesh(capGeo, capMat));

  const CROWN = LOW ? 75 : 135;
  const BANGS = LOW ? 18 : 28;
  const strandMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, roughness: 0.6, sheen: 0.36, sheenColor: 0x3a3a44, sheenRoughness: 0.52,
  });
  const strands = new THREE.InstancedMesh(softStrandGeometry(), strandMat, CROWN + BANGS);
  const dark = new THREE.Color(C.hair), light = new THREE.Color(C.hairLight), col = new THREE.Color();

  const tmp = new THREE.Object3D();
  const basis = new THREE.Matrix4();
  const xAxis = new THREE.Vector3(), yAxis = new THREE.Vector3(), zAxis = new THREE.Vector3();
  const down = new THREE.Vector3(0, -1, 0);

  let i = 0, tries = 0;
  const THETA = 1.38;
  const cosMax = Math.cos(THETA);

  while (i < CROWN && tries++ < 15000) {
    const y = cosMax + rand() * (1 - cosMax);
    const phi = rand() * Math.PI * 2;
    const r = Math.sqrt(1 - y * y);
    const dir = new THREE.Vector3(r * Math.cos(phi), y, r * Math.sin(phi)).applyAxisAngle(X, -0.45);
    const hit = surface(dir.multiply(half).normalize());
    if (!hit) continue;
    const local = hit.point.clone().sub(center);
    if (local.z > half.z * 0.45 && local.y < half.y * 0.48) continue;
    if (Math.abs(local.x) > half.x * 0.78 && local.y < half.y * 0.08 && local.z > -half.z * 0.3) continue;

    zAxis.copy(hit.face.normal).normalize();
    yAxis.copy(down).addScaledVector(zAxis, -down.dot(zAxis));
    if (yAxis.lengthSq() < 0.01) yAxis.set(0, 0, 1).addScaledVector(zAxis, -zAxis.z);
    yAxis.normalize().negate();
    xAxis.crossVectors(yAxis, zAxis).normalize();
    yAxis.crossVectors(zAxis, xAxis).normalize();

    basis.makeBasis(xAxis, yAxis, zAxis);
    tmp.quaternion.setFromRotationMatrix(basis);
    tmp.rotateZ((rand() - 0.5) * 0.16);

    const topF = Math.max(0, local.y / half.y);
    tmp.position.copy(hit.point).addScaledVector(zAxis, size * (0.04 + 0.072 * topF));
    const s = size * (0.28 + rand() * 0.11);
    tmp.scale.set(s * (1.05 + rand() * 0.25), s * (0.95 + rand() * 0.25), s * 0.85);
    tmp.updateMatrix();
    strands.setMatrixAt(i, tmp.matrix);
    strands.setColorAt(i, col.copy(dark).lerp(light, rand() ** 2.4));
    i++;
  }

  for (let b = 0; b < BANGS; b++) {
    const t = BANGS > 1 ? b / (BANGS - 1) : 0.5;
    const angle = (t - 0.5) * 1.44;
    const elev = 0.65 + (rand() - 0.5) * 0.07 - Math.abs(t - 0.5) * 0.12;
    const dir = new THREE.Vector3(
      Math.sin(angle) * Math.cos(elev),
      Math.sin(elev),
      Math.cos(angle) * Math.cos(elev),
    );
    const hit = surface(dir.multiply(half).normalize());
    if (!hit) continue;

    zAxis.copy(hit.face.normal).normalize();
    yAxis.copy(down).addScaledVector(zAxis, -down.dot(zAxis)).normalize().negate();
    xAxis.crossVectors(yAxis, zAxis).normalize();
    yAxis.crossVectors(zAxis, xAxis).normalize();

    basis.makeBasis(xAxis, yAxis, zAxis);
    tmp.quaternion.setFromRotationMatrix(basis);
    tmp.rotateZ((t - 0.45) * 0.18 + (rand() - 0.5) * 0.08);
    tmp.rotateX(-0.04);

    tmp.position.copy(hit.point).addScaledVector(zAxis, size * (0.045 + rand() * 0.015));
    const len = size * (0.35 + rand() * 0.09 - Math.abs(t - 0.5) * 0.05);
    const wid = size * (0.29 + rand() * 0.08);
    tmp.scale.set(wid, len, size * 0.24);
    tmp.updateMatrix();
    strands.setMatrixAt(i, tmp.matrix);
    strands.setColorAt(i, col.copy(dark).lerp(light, rand() ** 2.4));
    i++;
  }

  strands.count = i;
  group.add(strands);
  return group;
}
