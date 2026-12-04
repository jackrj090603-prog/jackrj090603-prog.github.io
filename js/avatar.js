import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

// Paleta procedural de fallback (alinhada ao avatar do Jack)
export const COLORS = {
  skin: 0xc28a63,
  nose: 0xb67d57,
  earInner: 0x9c6644,
  mouth: 0x5c2f1e,
  hair: 0x111011,
  hairLight: 0x1e1c1d,
  eye: 0x0b0a0d,
  brow: 0x141212,
  hoodie: 0xcab694,
  trim: 0xe0b45c,
  string: 0x171d1b,
};

const HEAD = { rx: 0.86, ry: 1.05, rz: 0.84, n: 2.5, jaw: 0.1, front: 0.95 };
const X_AXIS = new THREE.Vector3(1, 0, 0);

function deform(v) {
  const n = HEAD.n;
  v.multiplyScalar(1 / (Math.abs(v.x) ** n + Math.abs(v.y) ** n + Math.abs(v.z) ** n) ** (1 / n));
  const t = Math.max(0, -v.y);
  v.x *= HEAD.rx * (1 - HEAD.jaw * t * t);
  v.z *= HEAD.rz * (1 - 0.1 * t) * (v.z > 0 ? HEAD.front : 1);
  v.y *= HEAD.ry;
  return v;
}

export function surfaceZ(x, y) {
  const n = HEAD.n;
  const uy = y / HEAD.ry;
  const t = Math.max(0, -uy);
  const ux = x / (HEAD.rx * (1 - HEAD.jaw * t * t));
  const uz = Math.max(0, 1 - Math.abs(ux) ** n - Math.abs(uy) ** n) ** (1 / n);
  return uz * HEAD.rz * (1 - 0.1 * t) * HEAD.front;
}

function headShell({ scale = 1, thetaLength = Math.PI, tilt = 0 } = {}) {
  let g = new THREE.SphereGeometry(1, 96, 64, 0, Math.PI * 2, 0, thetaLength);
  g.deleteAttribute('uv');
  g.deleteAttribute('normal');
  g = mergeVertices(g);
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).applyAxisAngle(X_AXIS, tilt);
    deform(v).multiplyScalar(scale);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

function mesh(geo, mat, { p = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0] } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(...p);
  m.scale.set(...s);
  m.rotation.set(...r);
  return m;
}

export function taperedTube(curve, radius, mat, taper = () => 1, segs = 48, radial = 12) {
  const g = new THREE.TubeGeometry(curve, segs, radius, radial, false);
  const pos = g.attributes.position;
  const v = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i <= segs; i++) {
    curve.getPointAt(i / segs, c);
    const f = taper(i / segs);
    for (let j = 0; j <= radial; j++) {
      const k = i * (radial + 1) + j;
      v.fromBufferAttribute(pos, k).sub(c).multiplyScalar(f).add(c);
      pos.setXYZ(k, v.x, v.y, v.z);
    }
  }
  g.computeVertexNormals();
  return new THREE.Mesh(g, mat);
}

function faceTube(points, radius, mat, { lift = 0.01, taper } = {}) {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, y]) => new THREE.Vector3(x, y, surfaceZ(x, y) + lift))
  );
  return taperedTube(curve, radius, mat, taper);
}

const roundEnds = (u) => Math.sin(Math.PI * u) ** 0.35;

function makeMaterials() {
  const fabric = (color) => new THREE.MeshPhysicalMaterial({
    color, roughness: 0.8, sheen: 0.35, sheenRoughness: 0.7, sheenColor: color,
  });
  return {
    skin: new THREE.MeshPhysicalMaterial({
      color: COLORS.skin, roughness: 0.54, sheen: 0.35, sheenColor: 0xffcfb3,
      sheenRoughness: 0.5, clearcoat: 0.05, clearcoatRoughness: 0.6,
    }),
    nose: new THREE.MeshPhysicalMaterial({
      color: COLORS.nose, roughness: 0.5, sheen: 0.35, sheenColor: 0xffcfb3, clearcoat: 0.06,
    }),
    earInner: new THREE.MeshStandardMaterial({ color: COLORS.earInner, roughness: 0.7 }),
    mouth: new THREE.MeshStandardMaterial({ color: COLORS.mouth, roughness: 0.6 }),
    hair: new THREE.MeshPhysicalMaterial({ color: COLORS.hair, roughness: 0.6, sheen: 0.35, sheenColor: 0x4b423c }),
    eye: new THREE.MeshPhysicalMaterial({
      color: COLORS.eye, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.03,
    }),
    brow: new THREE.MeshStandardMaterial({ color: COLORS.brow, roughness: 0.5 }),
    hoodie: fabric(COLORS.hoodie),
    trim: fabric(COLORS.trim),
    string: new THREE.MeshStandardMaterial({ color: COLORS.string, roughness: 0.5 }),
  };
}

function buildEye(M, side) {
  const base = new THREE.Vector2(side * 0.3, 0.06);
  const group = new THREE.Group();
  group.add(mesh(new THREE.SphereGeometry(1, 32, 24), M.eye, { s: [0.085, 0.12, 0.055] }));
  return { group, base };
}

function buildHair(M) {
  const group = new THREE.Group();
  group.add(new THREE.Mesh(headShell({ scale: 1.06, thetaLength: 1.85, tilt: -0.75 }), M.hair));
  return group;
}

function buildFace(M, head) {
  head.add(mesh(new THREE.SphereGeometry(1, 32, 24), M.nose, {
    p: [0, -0.17, surfaceZ(0, -0.17) + 0.025], s: [0.15, 0.11, 0.12],
  }));

  head.add(faceTube(
    [[-0.19, -0.43], [-0.09, -0.47], [0.03, -0.48], [0.14, -0.46], [0.22, -0.42]],
    0.01, M.mouth, { lift: 0.003, taper: (u) => 0.4 + 0.6 * Math.sin(Math.PI * u) ** 0.5 }
  ));

  const brows = [];
  for (const s of [-1, 1]) {
    const pts = [[0.13, 0.33], [0.24, 0.37], [0.4, 0.375], [0.52, 0.34]].map(([x, y]) => [s * x, y]);
    const brow = faceTube(pts, 0.058, M.brow, { lift: 0.04, taper: roundEnds });
    head.add(brow);
    brows.push(brow);
  }

  for (const s of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(s * 0.9, -0.1, -0.04);
    ear.rotation.set(0, s * 0.45, -s * 0.12);
    ear.add(mesh(new THREE.SphereGeometry(1, 32, 24), M.skin, { s: [0.12, 0.25, 0.2] }));
    ear.add(mesh(new THREE.SphereGeometry(1, 24, 16), M.earInner, { p: [s * 0.05, 0, 0.02], s: [0.05, 0.15, 0.11] }));
    head.add(ear);
  }
  return { brows };
}

export function buildAvatar() {
  const M = makeMaterials();
  const root = new THREE.Group();
  const torso = new THREE.Group();
  root.add(torso);

  const profile = new THREE.SplineCurve([
    [0.001, -0.25], [0.5, -0.28], [1.05, -0.42], [1.42, -0.66],
    [1.66, -1.05], [1.8, -1.7], [1.85, -2.8],
  ].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(60);
  profile.push(new THREE.Vector2(0.001, -2.8));
  const bodyGeo = new THREE.LatheGeometry(profile, 72);
  bodyGeo.scale(1, 1, 0.62);

  const body = new THREE.Mesh(bodyGeo, M.hoodie);
  torso.add(body);

  const hood = new THREE.Group();
  hood.position.set(0, -0.28, -0.1);
  hood.rotation.x = 0.32;
  hood.add(mesh(new THREE.TorusGeometry(0.56, 0.16, 20, 64), M.hoodie, { p: [0, 0.02, -0.08], r: [Math.PI / 2, 0, 0], s: [1.1, 0.85, 1] }));
  hood.add(mesh(new THREE.TorusGeometry(0.45, 0.1, 20, 64), M.trim, { p: [0, 0.08, 0.02], r: [Math.PI / 2, 0, 0], s: [1.1, 0.85, 1.2] }));
  torso.add(hood);

  body.updateMatrixWorld();
  const ray = new THREE.Raycaster();
  const frontZ = (x, y) => {
    ray.set(new THREE.Vector3(x, y, 5), new THREE.Vector3(0, 0, -1));
    const hit = ray.intersectObject(body)[0];
    return hit ? hit.point.z : 0.6;
  };
  for (const s of [-1, 1]) {
    const pts = [[0.2, -0.42], [0.17, -0.7], [0.2, -1.0], [0.17, -1.3]].map(([x, y]) =>
      new THREE.Vector3(s * x, y, frontZ(s * x, y) + 0.04));
    pts[0].z += 0.08;
    const curve = new THREE.CatmullRomCurve3(pts);
    torso.add(taperedTube(curve, 0.028, M.string));
    const end = pts[pts.length - 1];
    torso.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.1, 16), M.trim, { p: [end.x, end.y - 0.04, end.z] }));
  }

  const neckPivot = new THREE.Group();
  neckPivot.position.set(0, -0.3, -0.05);
  torso.add(neckPivot);
  neckPivot.add(mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.9, 32), M.skin, { p: [0, 0.35, 0] }));

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.55, 0);
  neckPivot.add(headPivot);
  const head = new THREE.Group();
  head.position.set(0, 0.8, 0.05);
  headPivot.add(head);
  head.add(new THREE.Mesh(headShell(), M.skin));

  const { brows } = buildFace(M, head);
  const eyes = [-1, 1].map((s) => buildEye(M, s));
  eyes.forEach((e) => head.add(e.group));
  head.add(buildHair(M));

  return { root, torso, neckPivot, headPivot, head, eyes, brows };
}
