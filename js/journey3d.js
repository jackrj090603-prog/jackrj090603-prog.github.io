import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { feature } from 'https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/+esm';
import { loadGlbAvatar } from './glbAvatar.js';
import { makeRenderer, frameGate } from './perf.js';

// Cena 3D autoral de Jack Rodriguez:
// Globo 3D estilo fintech com fronteiras reais (Natural Earth), destacando
// Peru (rubi-dourado) e Brasil (esmeralda), com arcos orbitais Lima → São Paulo → Fortaleza,
// acompanhado do avatar 3D do Jack e um gráfico financeiro 3D em vidro e ouro.
const WORLD_TOPO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

const ease = (x) => x * x * (3 - 2 * x);
const range = (a, b, x) => THREE.MathUtils.clamp((x - a) / (b - a), 0, 1);
const smooth = (a, b, x) => ease(range(a, b, x));

// Converte (lat, lon) em vetor 3D exatamente alinhado ao mapeamento UV do THREE.SphereGeometry
function latLonToVec3(lat, lon, r) {
  const latR = THREE.MathUtils.degToRad(lat);
  const lonR = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(
    r * Math.cos(latR) * Math.cos(lonR),
    r * Math.sin(latR),
    -r * Math.cos(latR) * Math.sin(lonR),
  );
}

// Coordenadas reais das 3 cidades da história do Jack
const CITIES = {
  lima: { lat: -12.05, lon: -77.04 },
  sp:   { lat: -23.55, lon: -46.63 },
  for:  { lat: -3.73,  lon: -38.52 },
};

// Desenha textura equiretangular 2048×1024 do Globo com mapas reais do Natural Earth
function makeGlobeTexture() {
  const W = 2048, H = 1024;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const project = (lon, lat) => [((lon + 180) / 360) * W, ((90 - lat) / 180) * H];

  function drawBase() {
    // Oceano azul-marinho profundo (paleta B3)
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#07152e');
    bg.addColorStop(0.5, '#0b1e40');
    bg.addColorStop(1, '#050e21');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Grade sutil de latitude e longitude em azul celeste
    ctx.strokeStyle = 'rgba(90, 168, 255, 0.12)';
    ctx.lineWidth = 1;
    for (let lon = -165; lon <= 180; lon += 15) {
      const [x] = project(lon, 0);
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let lat = -75; lat <= 75; lat += 15) {
      const [, y] = project(0, lat);
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(90, 168, 255, 0.25)';
    const [, eqY] = project(0, 0);
    ctx.beginPath(); ctx.moveTo(0, eqY); ctx.lineTo(W, eqY); ctx.stroke();
  }

  function tracePolygon(ring) {
    let prevLon = null;
    for (let i = 0; i < ring.length; i++) {
      const [lon, lat] = ring[i];
      const [x, y] = project(lon, lat);
      // Evita linhas atravessando o mapa inteiro no antimeridiano (±180°)
      if (i === 0 || (prevLon !== null && Math.abs(lon - prevLon) > 180)) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      prevLon = lon;
    }
    ctx.closePath();
  }

  function drawFeature(geo, fill, stroke, lineWidth = 1.2) {
    ctx.beginPath();
    if (geo.type === 'Polygon') {
      geo.coordinates.forEach(tracePolygon);
    } else if (geo.type === 'MultiPolygon') {
      geo.coordinates.forEach((poly) => poly.forEach(tracePolygon));
    }
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lineWidth; ctx.stroke(); }
  }

  drawBase();
  tex.needsUpdate = true;

  // Carrega fronteiras reais (110m Natural Earth) e destaca Peru (604) e Brasil (076)
  fetch(WORLD_TOPO_URL)
    .then((r) => r.json())
    .then((topo) => {
      const countries = feature(topo, topo.objects.countries).features;
      drawBase();

      // 1) Todos os países do mundo em azul-noite com contorno azul sutil
      for (const f of countries) {
        const id = String(f.id).padStart(3, '0');
        if (id === '604' || id === '076') continue;
        drawFeature(f.geometry, '#12284d', 'rgba(90, 168, 255, 0.24)', 1.1);
      }

      // 2) Brasil (076) em verde esmeralda rico com borda luminosa
      const brazil = countries.find((f) => String(f.id).padStart(3, '0') === '076');
      if (brazil) {
        ctx.save();
        ctx.shadowColor = 'rgba(52, 211, 153, 0.55)';
        ctx.shadowBlur = 18;
        drawFeature(brazil.geometry, '#138259', '#5ee3a1', 2.4);
        ctx.restore();
        drawFeature(brazil.geometry, '#148c60', '#8ef0c0', 1.8);
      }

      // 3) Peru (604) em rubi peruano elegante com borda dourada
      const peru = countries.find((f) => String(f.id).padStart(3, '0') === '604');
      if (peru) {
        ctx.save();
        ctx.shadowColor = 'rgba(224, 180, 92, 0.55)';
        ctx.shadowBlur = 16;
        drawFeature(peru.geometry, '#c82337', '#e0b45c', 2.4);
        ctx.restore();
        drawFeature(peru.geometry, '#cf293d', '#f3cf7a', 1.8);
      }

      tex.needsUpdate = true;
    })
    .catch((err) => {
      console.info('Mapa vetorial do globo indisponível:', err?.message ?? err);
    });

  return tex;
}

// Halo atmosférico suave rente à superfície do globo (efeito Fresnel realista)
function makeAtmosphere(radius) {
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColorA: { value: new THREE.Color(0x5aa8ff) },
      uColorB: { value: new THREE.Color(0x38d9a9) },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPos;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vPos = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying vec3 vNormal;
      varying vec3 vPos;
      void main() {
        float ndotv = max(0.0, dot(normalize(vNormal), normalize(vPos)));
        float rim = pow(1.0 - ndotv, 3.2);
        vec3 col = mix(uColorA, uColorB, 0.35);
        gl_FragColor = vec4(col, rim * 0.65);
      }
    `,
  });
  return new THREE.Mesh(new THREE.SphereGeometry(radius * 1.012, 64, 48), mat);
}

// Pino luminoso pousado na superfície exata do globo
function makeGlobePin(lat, lon, radius, color) {
  const pos = latLonToVec3(lat, lon, radius);
  const normal = pos.clone().normalize();
  const g = new THREE.Group();
  g.position.copy(pos);
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);

  const dot = new THREE.Mesh(
    new THREE.SphereGeometry(0.068, 18, 14),
    new THREE.MeshBasicMaterial({ color }),
  );
  dot.position.z = 0.03;

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.085, 0.135, 32),
    new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }),
  );
  ring.position.z = 0.02;

  g.add(dot, ring);
  return { group: g, ring, pos };
}

// Arco orbital 3D suave curvando sobre a superfície do globo
function makeOrbitalArc(cityA, cityB, radius, lift, color) {
  const a = latLonToVec3(cityA.lat, cityA.lon, radius + 0.02);
  const b = latLonToVec3(cityB.lat, cityB.lon, radius + 0.02);
  const mid = a.clone().add(b).normalize().multiplyScalar(radius + lift);
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);

  const geo = new THREE.TubeGeometry(curve, 48, 0.028, 8, false);
  const totalIdx = geo.index.count;
  geo.setDrawRange(0, 0);

  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.96 }));
  const spark = new THREE.Mesh(
    new THREE.SphereGeometry(0.068, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xfff5d6 }),
  );
  spark.visible = false;

  return {
    mesh,
    spark,
    setProgress(u) {
      const k = THREE.MathUtils.clamp(u, 0, 1);
      geo.setDrawRange(0, Math.floor((totalIdx * k) / 3) * 3);
      spark.visible = k > 0.02 && k < 0.99;
      if (spark.visible) curve.getPointAt(k, spark.position);
    },
  };
}

// Gráfico financeiro 3D elegante (5 barras crescentes + linha de tendência dourada)
function buildFinancialChart3D() {
  const g = new THREE.Group();

  // Base em azul-marinho profundo com friso azul elétrico
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.14, 1.45),
    new THREE.MeshPhysicalMaterial({ color: 0x0a1936, roughness: 0.25, metalness: 0.35, clearcoat: 0.7 }),
  );
  base.receiveShadow = true;
  const trim = new THREE.Mesh(
    new THREE.BoxGeometry(3.44, 0.03, 1.49),
    new THREE.MeshStandardMaterial({ color: 0x5aa8ff, roughness: 0.32, metalness: 0.65 }),
  );
  trim.position.y = 0.07;
  g.add(base, trim);

  const gridLineMat = new THREE.LineBasicMaterial({ color: 0x5aa8ff, transparent: true, opacity: 0.2 });
  for (let h = 0.7; h <= 2.8; h += 0.7) {
    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-1.55, h, -0.52),
      new THREE.Vector3(1.55, h, -0.52),
    ]);
    g.add(new THREE.Line(lineGeo, gridLineMat));
  }

  const specs = [
    { x: -1.16, h: 0.82, col: 0xd92638, wick: 1.08 },
    { x: -0.58, h: 1.32, col: 0x2a6fdb, wick: 1.60 },
    { x:  0.00, h: 1.98, col: 0x5aa8ff, wick: 2.28 },
    { x:  0.58, h: 2.48, col: 0x38d9a9, wick: 2.78 },
    { x:  1.16, h: 3.05, col: 0xffd479, wick: 3.32 },
  ];

  const bars = specs.map((s) => {
    const holder = new THREE.Group();
    holder.position.set(s.x, 0.09, 0);

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, s.h, 0.34),
      new THREE.MeshPhysicalMaterial({
        color: s.col,
        emissive: s.col,
        emissiveIntensity: 0.16,
        roughness: 0.3,
        metalness: 0.18,
        clearcoat: 0.65,
      }),
    );
    body.position.y = s.h / 2;
    body.castShadow = true;

    const wick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, s.wick, 10),
      new THREE.MeshStandardMaterial({ color: 0xf4e3b8, metalness: 0.65, roughness: 0.25 }),
    );
    wick.position.y = s.wick / 2;

    holder.add(body, wick);
    holder.scale.y = 0.001;
    g.add(holder);
    return { holder };
  });

  const trendPts = specs.map((s) => new THREE.Vector3(s.x, s.h + 0.34, 0.24));
  const trendCurve = new THREE.CatmullRomCurve3(trendPts);
  const trendGeo = new THREE.TubeGeometry(trendCurve, 40, 0.036, 8, false);
  const trendTotal = trendGeo.index.count;
  trendGeo.setDrawRange(0, 0);
  g.add(new THREE.Mesh(trendGeo, new THREE.MeshBasicMaterial({ color: 0xe0b45c })));

  const nodes = trendPts.map((pt) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.078, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0xfff5d6 }),
    );
    m.position.copy(pt);
    m.scale.setScalar(0.001);
    g.add(m);
    return m;
  });

  return {
    group: g,
    update(p, t) {
      bars.forEach((b, idx) => {
        const start = 0.08 + idx * 0.09;
        const grow = smooth(start, start + 0.22, p);
        const pulse = grow > 0.95 ? 1 + Math.sin(t * 2.2 + idx * 0.8) * 0.022 : 1;
        b.holder.scale.y = Math.max(0.001, grow * pulse);
        nodes[idx].scale.setScalar(Math.max(0.001, smooth(start + 0.12, start + 0.24, p)));
      });
      const tp = smooth(0.22, 0.72, p);
      trendGeo.setDrawRange(0, Math.floor((trendTotal * tp) / 3) * 3);
    },
  };
}

function floorGlow() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(130,190,255,0.48)');
  g.addColorStop(0.5, 'rgba(56,217,169,0.16)');
  g.addColorStop(1, 'rgba(90,168,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 11),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.01;
  return m;
}

export async function initJourney3D(section) {
  if (!section) return;
  const canvas = section.querySelector('#duel');
  const sticky = section.querySelector('.duel-sticky');
  const renderer = makeRenderer(canvas, { shadows: true });
  const gate = frameGate();

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.36;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const key = new THREE.DirectionalLight(0xfff4e0, 2.25);
  key.position.set(4, 9, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -12, right: 12, top: 8, bottom: -5 });
  const rim = new THREE.DirectionalLight(0x5aa8ff, 1.55);
  rim.position.set(-6, 5, -5);
  const fill = new THREE.DirectionalLight(0xcfe0ff, 0.72);
  fill.position.set(-4, 2, 5);
  scene.add(key, rim, fill, new THREE.HemisphereLight(0xeaf2ff, 0x081734, 0.55));

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.ShadowMaterial({ opacity: 0.38 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor, floorGlow());

  // 1) Globo 3D focado na América do Sul (Peru rubi + Brasil esmeralda + arcos orbitais)
  const R = 1.72;
  const globeGroup = new THREE.Group();
  globeGroup.position.set(-3.1, 2.05, -0.35);

  const globeSpin = new THREE.Group();
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(R, 64, 48),
    new THREE.MeshPhysicalMaterial({
      map: makeGlobeTexture(),
      roughness: 0.52,
      metalness: 0.08,
      clearcoat: 0.25,
      clearcoatRoughness: 0.35,
    }),
  );
  sphere.castShadow = true;
  globeSpin.add(sphere);

  // Anel orbital azul-celeste delicado em volta do globo
  const orbitRing = new THREE.Mesh(
    new THREE.TorusGeometry(R * 1.18, 0.012, 12, 96),
    new THREE.MeshBasicMaterial({ color: 0x5aa8ff, transparent: true, opacity: 0.42 }),
  );
  orbitRing.rotation.set(Math.PI / 2.2, 0.25, 0);
  globeGroup.add(orbitRing, makeAtmosphere(R));

  // Pinos e arcos orbitais exatos sobre o globo: Lima → São Paulo → Fortaleza
  const pinLima = makeGlobePin(CITIES.lima.lat, CITIES.lima.lon, R, 0xff5a5f);
  const pinSP   = makeGlobePin(CITIES.sp.lat,   CITIES.sp.lon,   R, 0xe0b45c);
  const pinFor  = makeGlobePin(CITIES.for.lat,  CITIES.for.lon,  R, 0x34d399);
  globeSpin.add(pinLima.group, pinSP.group, pinFor.group);

  const arcLimaSP = makeOrbitalArc(CITIES.lima, CITIES.sp,  R, 0.42, 0xe0b45c);
  const arcSPFor  = makeOrbitalArc(CITIES.sp,   CITIES.for, R, 0.36, 0x34d399);
  globeSpin.add(arcLimaSP.mesh, arcLimaSP.spark, arcSPFor.mesh, arcSPFor.spark);

  // Orienta a América do Sul (lon ≈ -58°, lat ≈ -14°) diretamente para a câmera
  globeSpin.rotation.x = THREE.MathUtils.degToRad(-13);
  globeSpin.rotation.y = THREE.MathUtils.degToRad(-32);
  globeGroup.add(globeSpin);
  scene.add(globeGroup);

  // 2) Gráfico financeiro 3D à direita
  const chart = buildFinancialChart3D();
  chart.group.position.set(3.45, 0.48, -0.3);
  chart.group.rotation.y = -0.22;
  scene.add(chart.group);

  // 3) Avatar 3D do Jack ao centro
  const holder = new THREE.Group();
  const rig = await loadGlbAvatar();
  rig.root.scale.setScalar(0.58);
  rig.root.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  holder.add(rig.root);
  holder.position.set(0.25, 0.0, 0.65);
  scene.add(holder);

  const cards = [...section.querySelectorAll('.journey-card')];
  const counters = [...section.querySelectorAll('[data-count]')];
  const fmt = new Intl.NumberFormat('pt-BR');

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  let visible = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(sticky);

  const cur = { torso: 0, neckX: 0, neckY: 0, headX: 0, headY: 0, roll: 0 };
  const damp = (x, y, k, dt) => x + (y - x) * (1 - Math.exp(-k * dt));
  const clock = new THREE.Clock();

  function tick() {
    requestAnimationFrame(tick);
    if (!visible || !gate()) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    const r = section.getBoundingClientRect();
    const p = THREE.MathUtils.clamp(-r.top / (r.height - window.innerHeight), 0, 1);

    const narrow = camera.aspect < 1;
    const tanH = Math.tan(THREE.MathUtils.degToRad(15));
    const dist = Math.max(15.5, (narrow ? 6.2 : 5.9) / (tanH * camera.aspect));
    const camX = THREE.MathUtils.lerp(-0.7, 0.5, smooth(0.1, 0.85, p));
    camera.position.set(camX, 2.7 + 0.85 * (dist / 16), dist);
    camera.lookAt(0.1, 1.85, -0.1);

    // Globo gira suavemente acompanhando a viagem de Lima (-77°) até Fortaleza (-38°)
    const targetLon = THREE.MathUtils.lerp(-70, -48, smooth(0.08, 0.78, p));
    const targetLat = THREE.MathUtils.lerp(-14, -12, smooth(0.08, 0.78, p));
    globeSpin.rotation.y = THREE.MathUtils.degToRad(-(90 + targetLon)) + Math.sin(t * 0.5) * 0.05;
    globeSpin.rotation.x = THREE.MathUtils.degToRad(targetLat);
    globeGroup.position.y = 2.05 + Math.sin(t * 1.2) * 0.06;
    orbitRing.rotation.z = t * 0.18;

    // Pinos e arcos orbitais
    const pLima = smooth(0.02, 0.16, p);
    const pArc1 = smooth(0.12, 0.42, p);
    const pSP   = smooth(0.36, 0.50, p);
    const pArc2 = smooth(0.44, 0.72, p);
    const pFor  = smooth(0.64, 0.78, p);

    [
      [pinLima, pLima, 0],
      [pinSP,   pSP,   1.6],
      [pinFor,  pFor,  3.2],
    ].forEach(([pin, vis, ph]) => {
      pin.group.scale.setScalar(Math.max(0.001, vis));
      const pulse = 1 + ((t * 1.2 + ph) % 1) * 0.9;
      pin.ring.scale.setScalar(pulse);
      pin.ring.material.opacity = vis * (1 - ((t * 1.2 + ph) % 1)) * 0.9;
    });

    arcLimaSP.setProgress(pArc1);
    arcSPFor.setProgress(pArc2);

    // Gráfico financeiro 3D
    chart.update(p, t);
    chart.group.position.y = 0.48 + Math.sin(t * 1.1 + 1) * 0.035;

    // Avatar acompanha o globo e depois o gráfico
    const targetYaw = p < 0.45 ? -0.42 : p < 0.76 ? 0.4 : Math.sin(t * 0.7) * 0.12;
    const targetPitch = p > 0.76 ? -0.06 : 0.04;
    cur.torso = damp(cur.torso, targetYaw * 0.35, 3, dt);
    cur.headY = damp(cur.headY, targetYaw * 0.65, 5, dt);
    cur.headX = damp(cur.headX, targetPitch, 5, dt);
    rig.update(cur, t);

    // Camada HTML
    section.style.setProperty('--head-in', smooth(0, 0.1, p).toFixed(3));
    section.style.setProperty('--verdict-in', smooth(0.68, 0.85, p).toFixed(3));

    const thresholds = [0.06, 0.34, 0.62];
    cards.forEach((card, i) => {
      const lit = smooth(thresholds[i], thresholds[i] + 0.16, p);
      card.style.setProperty('--c-in', lit.toFixed(3));
      card.classList.toggle('lit', lit > 0.5);
    });

    const statIn = smooth(0.34, 0.64, p);
    counters.forEach((el) => {
      const val = Math.round(Number(el.dataset.count) * ease(statIn));
      const suffix = el.dataset.suffix || '';
      el.textContent = `${fmt.format(val)}${val > 0 ? suffix : ''}`;
    });

    renderer.render(scene, camera);
  }
  tick();
}
