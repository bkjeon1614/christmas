import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { heightAt, seeded, canvasTexture, labelSprite, signTexture, dotTexture, shade } from './util.js';

const TAU = Math.PI * 2;
const DEG = Math.PI / 180;
const polar = (deg, r) => new THREE.Vector3(Math.cos(deg * DEG) * r, 0, Math.sin(deg * DEG) * r);
const h3 = (x, y, z) => {
  const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
  return s - Math.floor(s);
};

/* ---------------------------------------------------------------- 재질 */
const matCache = new Map();
function mat(color, o = {}) {
  const key = color + JSON.stringify(o, (k, v) => (v && v.isTexture ? v.uuid : v));
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...o }));
  return matCache.get(key);
}

const TEX = {};
function makeTextures() {
  TEX.plank = canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = '#e8e2d8';
    g.fillRect(0, 0, w, h);
    const r = seeded(3);
    for (let i = 0; i < 8; i++) {
      const l = 200 + Math.floor(r() * 40);
      g.fillStyle = `rgb(${l},${l - 6},${l - 14})`;
      g.fillRect(i * 32 + 1, 0, 30, h);
      g.strokeStyle = 'rgba(80,50,30,0.18)';
      for (let k = 0; k < 4; k++) {
        g.beginPath();
        const x = i * 32 + 5 + r() * 22;
        g.moveTo(x, 0);
        g.bezierCurveTo(x + 4, h * 0.3, x - 4, h * 0.6, x + 2, h);
        g.stroke();
      }
      g.fillStyle = 'rgba(40,25,10,0.55)';
      g.fillRect(i * 32, 0, 2, h);
    }
  });
  TEX.brick = canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = '#d8d0c8';
    g.fillRect(0, 0, w, h);
    const r = seeded(11);
    for (let row = 0; row < 8; row++) {
      for (let col = -1; col < 5; col++) {
        const x = col * 64 + (row % 2) * 32;
        const l = 150 + Math.floor(r() * 70);
        g.fillStyle = `rgb(${l},${l - 8},${l - 12})`;
        g.beginPath();
        g.roundRect(x + 3, row * 32 + 3, 58, 26, 6);
        g.fill();
      }
    }
  });
  TEX.cobble = canvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = '#3d4152';
    g.fillRect(0, 0, w, h);
    const r = seeded(5);
    for (let row = 0; row < 12; row++) {
      let x = -r() * 30;
      while (x < w) {
        const sw = 30 + r() * 26;
        const l = 105 + Math.floor(r() * 50);
        g.fillStyle = `rgb(${l - 10},${l - 4},${l + 12})`;
        g.beginPath();
        g.roundRect(x + 3, row * 42.6 + 3, sw - 6, 36, 12);
        g.fill();
        x += sw;
      }
    }
    // 군데군데 쌓인 눈
    for (let i = 0; i < 160; i++) {
      const x = r() * w;
      const y = r() * h;
      const rad = 10 + r() * 46;
      const grd = g.createRadialGradient(x, y, 0, x, y, rad);
      grd.addColorStop(0, `rgba(235,242,255,${0.55 + r() * 0.4})`);
      grd.addColorStop(1, 'rgba(235,242,255,0)');
      g.fillStyle = grd;
      g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
  }, { repeat: 9 });
  TEX.snowBump = canvasTexture(256, 256, (g, w, h) => {
    const img = g.createImageData(w, h);
    const r = seeded(9);
    const grid = [];
    for (let i = 0; i < 17 * 17; i++) grid.push(r());
    const at = (x, y) => grid[(y % 16) * 17 + (x % 16)];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const fx = (x / w) * 16, fy = (y / h) * 16;
        const ix = Math.floor(fx), iy = Math.floor(fy);
        const tx = fx - ix, ty = fy - iy;
        const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
        const v = (at(ix, iy) * (1 - sx) + at(ix + 1, iy) * sx) * (1 - sy) + (at(ix, iy + 1) * (1 - sx) + at(ix + 1, iy + 1) * sx) * sy;
        const n = Math.floor((v * 0.8 + r() * 0.2) * 255);
        const o = (y * w + x) * 4;
        img.data[o] = img.data[o + 1] = img.data[o + 2] = n;
        img.data[o + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
  }, { repeat: 70, srgb: false });
}

/* ---------------------------------------------------------------- 전구 */
class BulbSet {
  constructor(size = 0.09) {
    this.size = size;
    this.pos = [];
    this.base = [];
    this.phase = [];
    this.tmp = new THREE.Color();
  }
  add(p, color) {
    this.pos.push(p.clone());
    this.base.push(new THREE.Color(color));
    this.phase.push(Math.random() * TAU);
  }
  build(parent, intensity = 5) {
    if (!this.pos.length) return null;
    const geo = new THREE.SphereGeometry(this.size, 10, 8);
    const m = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: 0xffffff }), this.pos.length);
    const d = new THREE.Object3D();
    this.pos.forEach((p, i) => {
      d.position.copy(p);
      d.updateMatrix();
      m.setMatrixAt(i, d.matrix);
      m.setColorAt(i, this.base[i].clone().multiplyScalar(intensity));
    });
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
    this.mesh = m;
    this.intensity = intensity;
    parent.add(m);
    return m;
  }
  update(fn) {
    if (!this.mesh) return;
    for (let i = 0; i < this.pos.length; i++) {
      fn(i, this.tmp, this.base[i], this.phase[i]);
      this.tmp.multiplyScalar(this.intensity);
      this.mesh.setColorAt(i, this.tmp);
    }
    this.mesh.instanceColor.needsUpdate = true;
  }
}

const BULB_WARM = ['#ffc46b', '#ff5a4f', '#ffd36b', '#5bd38a', '#6fa8ff', '#ff9bd2'];

/* ---------------------------------------------------------------- 기본 도형 */
function box(w, h, d, m, x = 0, y = 0, z = 0, parent) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x, y, z);
  parent?.add(o);
  return o;
}
function cyl(rt, rb, h, seg, m, x = 0, y = 0, z = 0, parent) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  o.position.set(x, y, z);
  parent?.add(o);
  return o;
}
function sphere(r, m, x = 0, y = 0, z = 0, parent, seg = 16) {
  const o = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg * 0.75)), m);
  o.position.set(x, y, z);
  parent?.add(o);
  return o;
}

/* ---------------------------------------------------------------- 하늘 */
function makeSky() {
  const uniforms = { uTime: { value: 0 }, uDemon: { value: 0 } };
  const m = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uDemon;
      varying vec3 vDir;
      float hash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x), f.y);
      }
      float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
      void main() {
        vec3 d = normalize(vDir);
        float y = d.y;
        vec3 col = mix(vec3(0.075, 0.09, 0.20), vec3(0.008, 0.012, 0.045), smoothstep(-0.02, 0.55, y));
        col += vec3(0.16, 0.10, 0.20) * exp(-max(y, 0.0) * 9.0) * 0.8;
        // 별
        vec3 sd = d * 260.0;
        vec3 cell = floor(sd);
        float s = hash3(cell);
        float star = step(0.9965, s) * smoothstep(0.02, 0.2, y);
        star *= smoothstep(0.42, 0.0, length(fract(sd) - 0.5));
        star *= 0.55 + 0.45 * sin(uTime * (1.5 + s * 3.0) + s * 80.0);
        col += vec3(0.95, 0.95, 1.1) * star * 2.2;
        // 은하수 띠
        float band = exp(-pow(dot(d, normalize(vec3(0.4, 0.5, 0.75))) * 3.2, 2.0));
        col += vec3(0.10, 0.10, 0.18) * band * fbm(d.xz * 6.0 + d.y * 3.0) * smoothstep(0.0, 0.3, y);
        // 오로라
        if (y > 0.02) {
          vec2 uv = d.xz / (y + 0.25);
          float a = 0.0;
          vec3 ac = vec3(0.0);
          for (int i = 0; i < 3; i++) {
            float fi = float(i);
            vec2 q = uv * (0.55 + fi * 0.12) + vec2(fi * 4.3, uTime * 0.015 * (fi + 1.0));
            float n = fbm(q * vec2(0.6, 1.8) + vec2(0.0, uTime * 0.02));
            float ridge = 1.0 - abs(sin(q.x * 1.3 + n * 5.0 + uTime * 0.05));
            ridge = pow(ridge, 5.0);
            float curtain = ridge * smoothstep(0.08, 0.3, y) * smoothstep(0.85, 0.35, y);
            a += curtain;
            ac += curtain * mix(vec3(0.15, 1.0, 0.65), vec3(0.55, 0.3, 1.0), smoothstep(0.25, 0.7, y + fi * 0.08));
          }
          col += mix(ac, vec3(dot(ac, vec3(0.5))) * vec3(1.4, 0.12, 0.04), uDemon) * 0.55;
        }
        // 마왕이 깨어나면 하늘이 핏빛으로
        col = mix(col, vec3(col.r * 1.5 + 0.07 * (1.0 - y), col.g * 0.25, col.b * 0.3), uDemon);
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), m);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return { mesh, uniforms };
}

/* ---------------------------------------------------------------- 땅 */
function makeGround(sparkleUniform) {
  const geo = new THREE.PlaneGeometry(700, 700, 220, 220);
  geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, heightAt(p.getX(i), p.getZ(i)));
  geo.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({
    color: '#dfe7f6',
    roughness: 0.92,
    bumpMap: TEX.snowBump,
    bumpScale: 1.2,
  });
  m.onBeforeCompile = (s) => {
    s.uniforms.uTime = sparkleUniform;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWPos;
        uniform float uTime;
        float gh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`)
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
        {
          vec2 cell = floor(vWPos.xz * 14.0);
          float rnd = gh(cell);
          vec3 vd = normalize(cameraPosition - vWPos);
          float tw = gh(cell + floor(vd.xz * 9.0 + uTime * 0.2));
          float sp = step(0.982, rnd) * step(0.55, tw);
          sp *= smoothstep(0.22, 0.0, length(fract(vWPos.xz * 14.0) - 0.5));
          sp *= smoothstep(38.0, 4.0, length(cameraPosition - vWPos));
          gl_FragColor.rgb += vec3(0.85, 0.92, 1.0) * sp * 2.2;
        }`);
  };
  const mesh = new THREE.Mesh(geo, m);
  mesh.receiveShadow = true;
  return mesh;
}

function makePlaza() {
  const alpha = canvasTexture(256, 256, (g) => {
    const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    r.addColorStop(0, '#fff');
    r.addColorStop(0.82, '#fff');
    r.addColorStop(1, '#000');
    g.fillStyle = r;
    g.fillRect(0, 0, 256, 256);
  }, { srgb: false });
  const m = new THREE.MeshStandardMaterial({
    map: TEX.cobble,
    alphaMap: alpha,
    transparent: true,
    roughness: 0.75,
    metalness: 0.05,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(31, 96), m);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.02;
  mesh.receiveShadow = true;
  return mesh;
}

/* ---------------------------------------------------------------- 나무 */
function tierGeometry(R, H, seed, rnd, snowAmount = 0.28, palette = ['#123f24', '#18532f', '#1f663a', '#2a7444'], snowColor = '#e4ecf8') {
  const g = new THREE.ConeGeometry(R, H, 30, 4);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (Math.hypot(x, z) < 1e-4) continue;
    const n = h3(Math.round(x * 100) / 100 + seed, Math.round(y * 100) / 100, Math.round(z * 100) / 100);
    let k = 1 + (n - 0.5) * 0.2;
    if (y < -H / 2 + 1e-3) {
      k += 0.1;
      y -= n * H * 0.16;
    }
    p.setXYZ(i, x * k, y, z * k);
  }
  const ng = g.toNonIndexed();
  const cnt = ng.attributes.position.count;
  const col = new Float32Array(cnt * 3);
  const greens = palette.map((c) => new THREE.Color(c));
  const snow = new THREE.Color(snowColor);
  const py = ng.attributes.position;
  for (let f = 0; f < cnt / 3; f++) {
    const yy = (py.getY(f * 3) + py.getY(f * 3 + 1) + py.getY(f * 3 + 2)) / 3;
    const up = (yy + H / 2) / H;
    const c = rnd() < snowAmount * (0.5 + up) ? snow : greens[Math.floor(rnd() * greens.length)];
    for (let v = 0; v < 3; v++) col.set([c.r, c.g, c.b], (f * 3 + v) * 3);
  }
  ng.setAttribute('color', new THREE.BufferAttribute(col, 3));
  ng.computeVertexNormals();
  return ng;
}

function colorGeo(geo, color) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(color);
  const arr = new Float32Array(g.attributes.position.count * 3);
  for (let i = 0; i < arr.length; i += 3) arr.set([c.r, c.g, c.b], i);
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}

function makeChristmasTree(bulbs) {
  const g = new THREE.Group();
  const rnd = seeded(7);
  const foliage = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.8 });
  cyl(0.7, 1.0, 3, 14, mat('#4a2f1d', { map: TEX.plank }), 0, 1.5, 0, g);
  // 나무 받침 화분
  cyl(2.2, 2.5, 1.2, 24, mat('#8a1c24', { roughness: 0.5 }), 0, 0.6, 0, g);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.12, 8, 40), mat('#e8b64a', { metalness: 0.9, roughness: 0.3 }));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 1.2;
  g.add(rim);

  const tiers = [];
  for (let i = 0; i < 7; i++) {
    const R = 6.6 - i * 0.84;
    const H = 4.4 - i * 0.24;
    const yb = 2.2 + i * 2.25;
    const mesh = new THREE.Mesh(tierGeometry(R, H, i * 3.1, rnd), foliage);
    mesh.position.y = yb + H / 2;
    g.add(mesh);
    tiers.push({ R, H, yb });
  }
  const top = tiers[6].yb + tiers[6].H;

  // 오너먼트
  const ornGeo = new THREE.SphereGeometry(0.3, 20, 14);
  const ornMat = new THREE.MeshStandardMaterial({ metalness: 0.85, roughness: 0.16 });
  const palette = ['#c8102e', '#e8b64a', '#d9dde8', '#2559c9', '#b3166b', '#c8102e'];
  const orn = new THREE.InstancedMesh(ornGeo, ornMat, 150);
  const d = new THREE.Object3D();
  for (let i = 0; i < orn.count; i++) {
    const t = tiers[Math.floor(rnd() * tiers.length)];
    const f = 0.06 + rnd() * 0.6;
    const a = rnd() * TAU;
    const r = t.R * (1 - f) * 1.05 + 0.12;
    d.position.set(Math.cos(a) * r, t.yb + f * t.H - 0.15, Math.sin(a) * r);
    d.scale.setScalar(0.75 + rnd() * 0.6);
    d.updateMatrix();
    orn.setMatrixAt(i, d.matrix);
    orn.setColorAt(i, new THREE.Color(palette[i % palette.length]));
  }
  orn.castShadow = true;
  g.add(orn);

  // 나선형 전구
  const N = 360;
  for (let k = 0; k < N; k++) {
    const t = k / N;
    const y = 2.6 + t * (top - 3.2);
    const tier = tiers.reduce((acc, tt) => (y >= tt.yb ? tt : acc), tiers[0]);
    const f = Math.min(0.95, (y - tier.yb) / tier.H);
    const r = tier.R * (1 - f) * 1.06 + 0.2;
    const a = t * TAU * 8.5;
    bulbs.add(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), BULB_WARM[k % BULB_WARM.length]);
  }

  // 별
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.55 : 1.35;
    const a = (i / 10) * TAU + Math.PI / 2;
    i ? shape.lineTo(Math.cos(a) * r, Math.sin(a) * r) : shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const sg = new THREE.ExtrudeGeometry(shape, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.08, bevelSegments: 2 });
  sg.center();
  const star = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({
    color: '#ffd36b', emissive: '#ffb21e', emissiveIntensity: 2.2, metalness: 0.4, roughness: 0.3,
  }));
  star.position.y = top + 0.9;
  star.userData.dynamic = true;
  g.add(star);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: dotTexture(), color: new THREE.Color(0.9, 0.65, 0.3), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
  }));
  halo.scale.setScalar(4.5);
  halo.position.y = top + 0.9;
  g.add(halo);

  // 선물 상자
  const gifts = ['#c8102e', '#2d7d46', '#2559c9', '#e8b64a', '#f2f2f2', '#9b2fae'];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU + rnd() * 0.3;
    const r = 3.0 + rnd() * 1.6;
    const s = 0.55 + rnd() * 0.55;
    const gift = new THREE.Group();
    const c = gifts[i % gifts.length];
    box(s, s * 0.85, s, mat(c, { roughness: 0.55 }), 0, s * 0.425, 0, gift);
    const rib = mat(c === '#e8b64a' ? '#c8102e' : '#ffd36b', { metalness: 0.5, roughness: 0.35 });
    box(s + 0.02, s * 0.86, 0.1, rib, 0, s * 0.425, 0, gift);
    box(0.1, s * 0.86, s + 0.02, rib, 0, s * 0.425, 0, gift);
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.05, 6, 12), rib);
    bow.position.y = s * 0.85 + 0.08;
    gift.add(bow);
    gift.position.set(Math.cos(a) * r, 1.2, Math.sin(a) * r);
    if (r > 4.0) gift.position.y = 0;
    gift.rotation.y = rnd() * TAU;
    g.add(gift);
  }

  const light = new THREE.PointLight('#ffb867', 90, 34, 2);
  light.position.set(0, 7, 0);
  g.add(light);
  return { group: g, star, top, light };
}

/* ---------------------------------------------------------------- 지붕 */
// 용마루가 x축 방향, 앞(+z)·뒤(-z)로 경사
function makeRoof({ len, half, pitch, eaveY, roofMat, gableMat, wallHalf, wallLen }) {
  const g = new THREE.Group();
  const tan = Math.tan(pitch);
  const L = half / Math.cos(pitch);
  // eaveY 는 벽 윗면 높이. 처마는 벽 바깥으로 내밀린 만큼 낮아진다
  const wallTop = eaveY;
  eaveY = wallHalf ? wallTop - (half - wallHalf) * tan : wallTop;
  const snow = mat('#eef3fb', { roughness: 1 });
  for (const side of [1, -1]) {
    const panel = new THREE.Group();
    panel.position.set(0, eaveY + (half / 2) * tan, (side * half) / 2);
    panel.rotation.x = side * pitch;
    box(len, 0.14, L + 0.05, roofMat, 0, 0, 0, panel);
    box(len + 0.06, 0.2, L + 0.1, snow, 0, 0.16, 0, panel);
    // 처마 끝 눈 덩이
    const lip = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, len + 0.06, 10), snow);
    lip.rotation.z = Math.PI / 2;
    lip.position.set(0, 0.1, (side * L) / 2);
    panel.add(lip);
    g.add(panel);
  }
  if (gableMat) {
    const s = new THREE.Shape();
    s.moveTo(-wallHalf, 0);
    s.lineTo(wallHalf, 0);
    s.lineTo(0, wallHalf * tan);
    s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: false });
    for (const sx of [1, -1]) {
      const tri = new THREE.Mesh(geo, gableMat);
      tri.rotation.y = Math.PI / 2;
      tri.position.set(sx > 0 ? wallLen / 2 - 0.14 : -wallLen / 2, wallTop, 0);
      g.add(tri);
    }
  }
  return { group: g, ridgeY: eaveY + half * tan, eave: eaveY };
}

/* ---------------------------------------------------------------- 마켓 노점 */
const STALLS = [
  ['눈꽃 베이커리', '#b8432f'], ['루돌프 핫초코', '#7a3b26'], ['별빛 오너먼트', '#2b4a8b'],
  ['털실 뜨개 공방', '#7d2f6b'], ['캔디케인 상점', '#c42036'], ['호두까기 장난감', '#2f6b4a'],
  ['은방울 종 가게', '#8a6a1f'], ['촛불 공방', '#a0522d'], ['진저 쿠키', '#9c5a2c'],
  ['겨울 모자점', '#3b5f8a'], ['리본 포장소', '#b3245a'], ['군밤 군고구마', '#6b4423'],
];

function stripeTexture(color) {
  return canvasTexture(512, 96, (g, w, h) => {
    const n = 10;
    const sw = w / n;
    for (let i = 0; i < n; i++) {
      g.fillStyle = i % 2 ? '#f6efe2' : color;
      g.fillRect(i * sw, 0, sw, h * 0.6);
      g.beginPath();
      g.arc(i * sw + sw / 2, h * 0.6, sw / 2, 0, Math.PI);
      g.fill();
    }
  });
}

function makeStall(name, color, rnd) {
  const g = new THREE.Group();
  const w = 4.6, d = 3, wallH = 2.8;
  const wood = mat('#6b4428', { map: TEX.plank });
  const wall = mat(shade(color, 0.05), { map: TEX.plank });
  const dark = mat('#3b2616', { map: TEX.plank });
  box(w, 0.2, d, dark, 0, 0.1, 0, g);
  box(w, wallH, 0.15, wall, 0, wallH / 2, -d / 2 + 0.075, g);
  for (const s of [1, -1]) box(0.15, wallH, d, wall, s * (w / 2 - 0.075), wallH / 2, 0, g);
  box(w - 0.3, 1.05, 0.7, wood, 0, 0.525, d / 2 - 0.35, g);
  box(w - 0.1, 0.08, 0.86, dark, 0, 1.09, d / 2 - 0.35, g);
  // 진열대
  for (const y of [1.5, 2.1]) box(w - 0.6, 0.06, 0.35, dark, 0, y, -d / 2 + 0.3, g);
  const goodsCols = ['#c8102e', '#ffd36b', '#2d7d46', '#f2f2f2', '#2559c9', '#e86a92', '#8b5a2b'];
  for (let i = 0; i < 18; i++) {
    const c = mat(goodsCols[Math.floor(rnd() * goodsCols.length)], { roughness: 0.5, metalness: rnd() < 0.3 ? 0.6 : 0 });
    const onShelf = i >= 7;
    const x = -w / 2 + 0.6 + rnd() * (w - 1.2);
    const y = onShelf ? (i % 2 ? 1.53 : 2.13) : 1.13;
    const z = onShelf ? -d / 2 + 0.3 : d / 2 - 0.35 + (rnd() - 0.5) * 0.4;
    const k = rnd();
    const s = 0.12 + rnd() * 0.12;
    if (k < 0.4) box(s * 1.4, s * 1.4, s * 1.4, c, x, y + s * 0.7, z, g);
    else if (k < 0.75) sphere(s, c, x, y + s, z, g, 12);
    else cyl(s * 0.7, s * 0.7, s * 2, 10, c, x, y + s, z, g);
  }
  // 따뜻한 실내 조명
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.5, 1.4), mat('#ffb26b', { emissive: '#ff9a3c', emissiveIntensity: 0.9 }));
  glow.position.set(0, 1.8, -d / 2 + 0.16);
  g.add(glow);
  sphere(0.14, mat('#fff2c4', { emissive: '#ffcf7a', emissiveIntensity: 8 }), 0, 2.55, 0.2, g, 10);

  const half = d / 2 + 0.45;
  const pitch = 28 * DEG;
  const roof = makeRoof({
    len: w + 0.7, half, pitch, eaveY: wallH,
    roofMat: mat(shade(color, -0.25), { map: TEX.plank }),
    gableMat: wall, wallHalf: d / 2, wallLen: w,
  });
  g.add(roof.group);

  // 줄무늬 차양
  const val = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.6, 0.55), new THREE.MeshStandardMaterial({
    map: stripeTexture(color), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8,
  }));
  const eaveY = roof.eave;
  val.position.set(0, eaveY - 0.3, half - 0.02);
  g.add(val);

  // 간판
  const signMats = Array(6).fill(dark);
  const signTex = signTexture(name);
  signMats[4] = new THREE.MeshStandardMaterial({ map: signTex, emissive: '#ffffff', emissiveMap: signTex, emissiveIntensity: 0.35, roughness: 0.7 });
  const sign = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.75, 0.1), signMats);
  sign.position.set(0, roof.ridgeY + 0.45, 0.15);
  g.add(sign);
  for (const s of [1, -1]) box(0.08, 0.5, 0.08, dark, s * 1.2, roof.ridgeY + 0.05, 0.15, g);

  const bulbs = [];
  const icicles = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const x = -(w / 2 + 0.3) + t * (w + 0.6);
    bulbs.push({ p: new THREE.Vector3(x, eaveY - 0.08 - Math.sin(t * Math.PI * 3) ** 2 * 0.14, half + 0.06), c: BULB_WARM[i % 3 === 0 ? 0 : i % BULB_WARM.length] });
  }
  for (let i = 0; i < 22; i++) {
    const x = -(w / 2 + 0.3) + rnd() * (w + 0.6);
    icicles.push({ p: new THREE.Vector3(x, eaveY + 0.02, -half - 0.05), s: 0.15 + rnd() * 0.4 });
  }
  return { group: g, bulbs, icicles, lamp: new THREE.Vector3(0, 2.3, 0.6) };
}

/* ---------------------------------------------------------------- 집 */
const HOUSE_COLORS = ['#b8574a', '#d7c19c', '#6f86b0', '#4f7d63', '#c99a3e', '#8d5a7a', '#a8b8c8', '#c4744c'];

function windowMesh(w, h, parent, x, y, z, ry = 0) {
  const g = new THREE.Group();
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat('#ffcf8a', { emissive: '#ffb04a', emissiveIntensity: 2.4, roughness: 0.4 }));
  g.add(glass);
  const fr = mat('#f1ead9', { roughness: 0.7 });
  box(w + 0.16, 0.08, 0.1, fr, 0, h / 2 + 0.04, 0.02, g);
  box(w + 0.3, 0.1, 0.22, mat('#eef3fb', { roughness: 1 }), 0, -h / 2 - 0.02, 0.07, g);
  box(0.08, h, 0.1, fr, -w / 2 - 0.04, 0, 0.02, g);
  box(0.08, h, 0.1, fr, w / 2 + 0.04, 0, 0.02, g);
  box(0.05, h, 0.06, fr, 0, 0, 0.02, g);
  box(w, 0.05, 0.06, fr, 0, 0, 0.02, g);
  g.position.set(x, y, z);
  g.rotation.y = ry;
  parent.add(g);
}

function makeHouse(rnd, idx) {
  const g = new THREE.Group();
  const w = 4.2 + rnd() * 2.4;
  const d = 4.2 + rnd() * 2;
  const h = 3.4 + rnd() * 1.8;
  const color = HOUSE_COLORS[idx % HOUSE_COLORS.length];
  const wall = mat(color, { map: TEX.plank });
  box(w, h, d, wall, 0, h / 2, 0, g);
  box(w + 0.3, 0.5, d + 0.3, mat('#5d5f6e', { map: TEX.brick }), 0, 0.25, 0, g);
  // 반목조 장식
  if (rnd() < 0.5) {
    const beam = mat('#3b2616');
    box(w + 0.04, 0.16, 0.06, beam, 0, h * 0.55, d / 2 + 0.03, g);
    for (const s of [1, -1]) box(0.16, h, 0.06, beam, s * (w / 2 - 0.08), h / 2, d / 2 + 0.03, g);
  }
  const roofColor = ['#7a2a2a', '#3b4a5e', '#5b3b2b', '#2f4a3a'][Math.floor(rnd() * 4)];
  const pitch = (34 + rnd() * 10) * DEG;
  const half = w / 2 + 0.4;
  const roof = makeRoof({
    len: d + 0.6, half, pitch, eaveY: h,
    roofMat: mat(roofColor, { map: TEX.plank, roughness: 0.7 }),
    gableMat: wall, wallHalf: w / 2, wallLen: d,
  });
  roof.group.rotation.y = Math.PI / 2;
  g.add(roof.group);

  // 문과 리스
  const doorCol = ['#7a1e24', '#2a4f3a', '#2b3d66', '#5b3418'][Math.floor(rnd() * 4)];
  box(1.0, 1.9, 0.12, mat(doorCol, { map: TEX.plank, roughness: 0.6 }), 0, 0.95 + 0.5, d / 2 + 0.04, g);
  sphere(0.06, mat('#e8b64a', { metalness: 1, roughness: 0.3 }), 0.35, 1.4, d / 2 + 0.13, g, 8);
  const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.09, 8, 20), mat('#1d5e33', { roughness: 0.9 }));
  wreath.position.set(0, 2.05, d / 2 + 0.14);
  g.add(wreath);
  box(0.16, 0.12, 0.06, mat('#c8102e'), 0, 1.8, d / 2 + 0.2, g);
  // 차양 등
  sphere(0.11, mat('#fff0c0', { emissive: '#ffc670', emissiveIntensity: 6 }), 0, 2.55, d / 2 + 0.3, g, 10);

  const wy = Math.min(h - 1.0, 2.0);
  if (w > 4.6) {
    windowMesh(0.85, 1.0, g, -w / 2 + 0.95, wy, d / 2 + 0.01);
    windowMesh(0.85, 1.0, g, w / 2 - 0.95, wy, d / 2 + 0.01);
  } else {
    windowMesh(0.7, 0.9, g, -w / 2 + 0.75, wy, d / 2 + 0.01);
  }
  if (h > 4.2) windowMesh(0.7, 0.8, g, 0, h + 0.5, d / 2 + 0.01);
  for (const s of [1, -1]) {
    windowMesh(0.8, 1.0, g, s * (w / 2 + 0.01), wy, 0, (s * Math.PI) / 2);
  }
  // 굴뚝
  const cx = (rnd() - 0.5) * w * 0.4;
  const cz = -d / 4;
  const chH = roof.ridgeY + 0.6;
  box(0.6, chH - h + 0.5, 0.6, mat('#7a4a3a', { map: TEX.brick }), cx, h - 0.5 + (chH - h + 0.5) / 2, cz, g);
  box(0.72, 0.18, 0.72, mat('#eef3fb', { roughness: 1 }), cx, chH + 0.1, cz, g);

  // 지붕선 전구, 고드름
  const bulbs = [];
  const icicles = [];
  const fz = d / 2 + 0.3 + 0.02;
  const ridge = roof.ridgeY;
  const mono = rnd() < 0.5;
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const x = -half + t * half * 2;
    const y = roof.eave + (half - Math.abs(x)) * Math.tan(pitch) + 0.22;
    bulbs.push({ p: new THREE.Vector3(x, y, fz), c: mono ? '#ffc46b' : BULB_WARM[i % BULB_WARM.length] });
  }
  for (const s of [1, -1]) {
    for (let i = 0; i < 16; i++) {
      icicles.push({ p: new THREE.Vector3(s * (half + 0.02), roof.eave - 0.02, -d / 2 - 0.3 + rnd() * (d + 0.6)), s: 0.15 + rnd() * 0.5 });
    }
  }
  return { group: g, bulbs, icicles, w, d, ridge };
}

/* ---------------------------------------------------------------- 소품 */
function makeLamppost() {
  const g = new THREE.Group();
  const iron = mat('#1e2230', { metalness: 0.6, roughness: 0.45 });
  cyl(0.28, 0.34, 0.4, 12, iron, 0, 0.2, 0, g);
  cyl(0.07, 0.11, 3.6, 10, iron, 0, 2.0, 0, g);
  box(0.42, 0.06, 0.42, iron, 0, 3.8, 0, g);
  box(0.36, 0.55, 0.36, mat('#ffe2a8', { emissive: '#ffbf5e', emissiveIntensity: 4, roughness: 0.3 }), 0, 4.1, 0, g);
  for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) box(0.04, 0.56, 0.04, iron, x * 0.19, 4.1, z * 0.19, g);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.35, 4), iron);
  cap.rotation.y = Math.PI / 4;
  cap.position.y = 4.55;
  g.add(cap);
  sphere(0.07, iron, 0, 4.78, 0, g, 8);
  // 리본
  box(0.3, 0.18, 0.06, mat('#c8102e', { roughness: 0.5 }), 0, 3.0, 0.1, g);
  const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.07, 6, 16), mat('#1d5e33'));
  wreath.position.set(0, 3.25, 0.12);
  g.add(wreath);
  return g;
}

function makeSnowman(rnd) {
  const g = new THREE.Group();
  const snow = mat('#f2f6fc', { roughness: 0.95 });
  sphere(0.95, snow, 0, 0.8, 0, g, 24);
  sphere(0.68, snow, 0, 2.0, 0, g, 24);
  sphere(0.48, snow, 0, 2.95, 0, g, 24);
  const coal = mat('#141414', { roughness: 0.4 });
  for (const s of [1, -1]) sphere(0.06, coal, s * 0.16, 3.05, 0.42, g, 8);
  for (let i = 0; i < 3; i++) sphere(0.07, coal, 0, 1.75 + i * 0.28, 0.66 - Math.abs(i - 1) * 0.04, g, 8);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.45, 10), mat('#ff7a1a', { roughness: 0.6 }));
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 2.95, 0.65);
  g.add(nose);
  const hat = mat('#1b1b22', { roughness: 0.5 });
  cyl(0.5, 0.5, 0.06, 20, hat, 0, 3.36, 0, g);
  cyl(0.32, 0.34, 0.55, 20, hat, 0, 3.65, 0, g);
  cyl(0.345, 0.345, 0.1, 20, mat('#c8102e'), 0, 3.45, 0, g);
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.12, 8, 24), mat(rnd() < 0.5 ? '#c8102e' : '#2d7d46', { roughness: 0.9 }));
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 2.5;
  g.add(scarf);
  for (const s of [1, -1]) {
    const arm = cyl(0.03, 0.04, 1.1, 6, mat('#4a2f1d'), s * 0.9, 2.2, 0, g);
    arm.rotation.z = s * -1.0;
  }
  return g;
}

function makeMailbox() {
  const g = new THREE.Group();
  const red = mat('#c41e2e', { roughness: 0.35, metalness: 0.2 });
  cyl(0.08, 0.1, 1.0, 10, mat('#222630', { metalness: 0.6, roughness: 0.4 }), 0, 0.5, 0, g);
  box(0.9, 1.0, 0.7, red, 0, 1.5, 0, g);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.7, 20, 1, false, 0, Math.PI), red);
  top.rotation.z = Math.PI / 2;
  top.rotation.y = Math.PI / 2;
  top.position.y = 2.0;
  g.add(top);
  box(0.5, 0.06, 0.04, mat('#e8b64a', { metalness: 1, roughness: 0.25 }), 0, 1.75, 0.36, g);
  box(0.92, 0.12, 0.72, mat('#eef3fb', { roughness: 1 }), 0, 2.42, 0, g).scale.set(0.7, 1, 0.9);
  // 편지 모양 장식
  box(0.42, 0.28, 0.03, mat('#fff6e4'), 0, 1.35, 0.36, g);
  return g;
}

function makeDesk() {
  const g = new THREE.Group();
  const wood = mat('#5a361f', { map: TEX.plank, roughness: 0.6 });
  box(2.4, 0.12, 1.1, wood, 0, 1.0, 0, g);
  for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) box(0.1, 1.0, 0.1, wood, x * 1.1, 0.5, z * 0.45, g);
  box(2.3, 0.5, 0.06, wood, 0, 0.7, -0.5, g);
  // 편지 더미
  for (let i = 0; i < 8; i++) {
    const l = box(0.4, 0.03, 0.28, mat(i % 3 ? '#fff6e4' : '#f3d9b0'), -0.7 + (i % 3) * 0.06, 1.08 + i * 0.03, -0.1 + (i % 2) * 0.05, g);
    l.rotation.y = (i * 0.37) % 0.6 - 0.3;
  }
  // 깃펜, 잉크병
  cyl(0.08, 0.1, 0.16, 10, mat('#1a2a5a', { roughness: 0.2, metalness: 0.3 }), 0.55, 1.14, 0.1, g);
  const quill = cyl(0.01, 0.05, 0.6, 6, mat('#f7f2e6'), 0.55, 1.4, 0.1, g);
  quill.rotation.z = -0.35;
  // 램프
  cyl(0.12, 0.16, 0.05, 12, mat('#e8b64a', { metalness: 1, roughness: 0.3 }), 0.9, 1.08, -0.25, g);
  cyl(0.02, 0.02, 0.45, 6, mat('#e8b64a', { metalness: 1, roughness: 0.3 }), 0.9, 1.3, -0.25, g);
  const shadeM = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.22, 16, 1, true), mat('#2d7d46', { side: THREE.DoubleSide, emissive: '#ffcf7a', emissiveIntensity: 0.5 }));
  shadeM.position.set(0.9, 1.55, -0.25);
  g.add(shadeM);
  sphere(0.07, mat('#fff2c4', { emissive: '#ffcf7a', emissiveIntensity: 8 }), 0.9, 1.47, -0.25, g, 8);
  // 의자
  box(0.7, 0.08, 0.7, wood, 0, 0.6, -1.0, g);
  box(0.7, 0.9, 0.08, wood, 0, 1.05, -1.32, g);
  for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) box(0.06, 0.6, 0.06, wood, x * 0.3, 0.3, -1.0 + z * 0.3, g);
  // 북극 이정표
  cyl(0.08, 0.1, 3.2, 8, mat('#f2f2f2'), 1.6, 1.6, -0.6, g);
  for (let i = 0; i < 6; i++) {
    const stripe = cyl(0.105, 0.105, 0.2, 8, mat('#c8102e'), 1.6, 0.3 + i * 0.5, -0.6, g);
    stripe.rotation.y = i;
  }
  sphere(0.16, mat('#e8b64a', { metalness: 1, roughness: 0.25 }), 1.6, 3.3, -0.6, g, 12);
  const arrow = box(1.3, 0.32, 0.06, mat('#7a2a2a', { map: TEX.plank }), 2.1, 2.7, -0.6, g);
  arrow.rotation.y = 0.2;
  return g;
}

function makeWell() {
  const g = new THREE.Group();
  const stone = mat('#8a8fa0', { map: TEX.brick, roughness: 0.9, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.5, 1.0, 28, 1, true), stone);
  ring.position.y = 0.5;
  g.add(ring);
  const top = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.16, 8, 32), mat('#eef3fb', { roughness: 1 }));
  top.rotation.x = Math.PI / 2;
  top.position.y = 1.02;
  g.add(top);
  const water = new THREE.Mesh(new THREE.CircleGeometry(1.35, 32), mat('#2e6fb0', { emissive: '#2a6dd8', emissiveIntensity: 1.6, roughness: 0.1, metalness: 0.3 }));
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0.7;
  g.add(water);
  const wood = mat('#5a361f', { map: TEX.plank });
  for (const s of [1, -1]) box(0.16, 2.6, 0.16, wood, s * 1.3, 1.3, 0, g);
  box(2.9, 0.12, 0.12, wood, 0, 2.3, 0, g);
  const roof = makeRoof({ len: 3.3, half: 1.3, pitch: 35 * DEG, eaveY: 2.5, roofMat: mat('#7a2a2a', { map: TEX.plank }) });
  g.add(roof.group);
  cyl(0.25, 0.2, 0.35, 12, mat('#6b4428', { map: TEX.plank }), 0.4, 1.6, 0, g);
  return g;
}

function makeBellPost() {
  const g = new THREE.Group();
  const wood = mat('#5a361f', { map: TEX.plank });
  for (const s of [1, -1]) box(0.22, 3.6, 0.22, wood, s * 1.0, 1.8, 0, g);
  box(2.5, 0.25, 0.3, wood, 0, 3.6, 0, g);
  const pts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    pts.push(new THREE.Vector2(0.12 + Math.pow(t, 2.2) * 0.62 + (t > 0.92 ? 0.06 : 0), 0.9 - t * 0.9));
  }
  const bell = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), mat('#e8b64a', { metalness: 1, roughness: 0.22, side: THREE.DoubleSide }));
  bell.position.y = 2.45;
  g.add(bell);
  sphere(0.12, mat('#c9952e', { metalness: 1, roughness: 0.3 }), 0, 2.4, 0, g, 10);
  box(0.6, 0.2, 0.08, mat('#c8102e', { roughness: 0.5 }), 0, 3.35, 0.15, g);
  // 순록 모형
  const deer = makeReindeer(false);
  deer.position.set(1.9, 0, 0.6);
  deer.rotation.y = -0.6;
  deer.scale.setScalar(1.25);
  g.add(deer);
  return { group: g, bell };
}

export function makeReindeer(rudolph) {
  const g = new THREE.Group();
  const fur = mat('#8a5a36', { roughness: 0.9 });
  const light = mat('#d9bf9a', { roughness: 0.9 });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.9, 6, 12), fur);
  body.rotation.z = Math.PI / 2;
  body.position.y = 1.1;
  g.add(body);
  for (const [x, z] of [[0.45, 0.18], [0.45, -0.18], [-0.45, 0.18], [-0.45, -0.18]]) cyl(0.06, 0.05, 0.85, 8, fur, x, 0.45, z, g);
  const neck = cyl(0.14, 0.18, 0.6, 10, fur, 0.68, 1.45, 0, g);
  neck.rotation.z = -0.6;
  sphere(0.24, fur, 0.92, 1.75, 0, g, 14);
  const snout = sphere(0.15, light, 1.12, 1.7, 0, g, 12);
  snout.scale.set(1.3, 0.9, 0.9);
  sphere(0.07, rudolph ? mat('#ff2a2a', { emissive: '#ff1a1a', emissiveIntensity: 9 }) : mat('#222'), 1.3, 1.72, 0, g, 10);
  const antler = mat('#d9c7a6', { roughness: 0.7 });
  for (const s of [1, -1]) {
    const a = cyl(0.03, 0.04, 0.55, 6, antler, 0.85, 2.15, s * 0.14, g);
    a.rotation.x = s * 0.4;
    const b = cyl(0.025, 0.03, 0.3, 6, antler, 0.95, 2.3, s * 0.24, g);
    b.rotation.z = -0.8;
  }
  sphere(0.09, light, -0.75, 1.25, 0, g, 8);
  return g;
}

function makeFireworkCrate() {
  const g = new THREE.Group();
  box(1.5, 0.8, 1.1, mat('#6b4428', { map: TEX.plank }), 0, 0.4, 0, g);
  box(1.56, 0.12, 1.16, mat('#eef3fb', { roughness: 1 }), 0, 0.82, 0, g);
  const cols = ['#c8102e', '#2559c9', '#e8b64a', '#2d7d46', '#9b2fae'];
  for (let i = 0; i < 5; i++) {
    const x = -0.5 + i * 0.25;
    const tube = cyl(0.09, 0.09, 1.0, 10, mat(cols[i], { roughness: 0.4 }), x, 1.3, (i % 2) * 0.2 - 0.1, g);
    tube.rotation.z = (i - 2) * 0.08;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.25, 10), mat('#f2f2f2'));
    tip.position.set(x + (i - 2) * -0.07, 1.92, (i % 2) * 0.2 - 0.1);
    g.add(tip);
  }
  return g;
}

function makeGiftSack() {
  const g = new THREE.Group();
  const sack = new THREE.Mesh(new THREE.SphereGeometry(0.85, 20, 16), mat('#8a1c24', { roughness: 0.9 }));
  sack.scale.set(1, 1.15, 1);
  sack.position.y = 0.9;
  g.add(sack);
  const neck = cyl(0.25, 0.45, 0.4, 14, mat('#8a1c24', { roughness: 0.9 }), 0, 1.95, 0, g);
  neck.rotation.z = 0.1;
  const tie = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.06, 8, 16), mat('#e8b64a', { metalness: 0.8, roughness: 0.3 }));
  tie.rotation.x = Math.PI / 2;
  tie.position.y = 1.85;
  g.add(tie);
  const cols = ['#2d7d46', '#2559c9', '#e8b64a', '#f2f2f2'];
  for (let i = 0; i < 4; i++) {
    const s = 0.35 + (i % 2) * 0.15;
    const b = box(s, s, s, mat(cols[i], { roughness: 0.5 }), Math.cos(i * 1.7) * 1.1, s / 2, Math.sin(i * 1.7) * 1.1, g);
    b.rotation.y = i;
    box(s + 0.02, s + 0.02, 0.06, mat('#c8102e'), b.position.x, s / 2, b.position.z, g).rotation.y = i;
  }
  return g;
}

function makeSnowPile() {
  const g = new THREE.Group();
  const snow = mat('#f2f6fc', { roughness: 0.95 });
  const mound = new THREE.Mesh(new THREE.SphereGeometry(1.0, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), snow);
  mound.scale.set(1.2, 0.45, 1);
  g.add(mound);
  for (let i = 0; i < 9; i++) {
    const layer = i < 5 ? 0 : i < 8 ? 1 : 2;
    const a = (i / (layer === 0 ? 5 : 3)) * Math.PI * 2;
    const r = layer === 0 ? 0.42 : layer === 1 ? 0.22 : 0;
    sphere(0.2, snow, Math.cos(a) * r, 0.5 + layer * 0.3, Math.sin(a) * r, g, 12);
  }
  const bucket = cyl(0.3, 0.24, 0.5, 14, mat('#2559c9', { roughness: 0.4, metalness: 0.3 }), 1.1, 0.25, 0.3, g);
  bucket.rotation.z = 0.15;
  // 과녁 표지판
  cyl(0.06, 0.08, 2.2, 8, mat('#5a361f'), -1.0, 1.1, 0, g);
  const sign = new THREE.Mesh(new THREE.CircleGeometry(0.45, 28), new THREE.MeshStandardMaterial({
    map: canvasTexture(128, 128, (c) => {
      ['#c8102e', '#f6efe2', '#c8102e', '#ffd36b'].forEach((col, i) => {
        c.fillStyle = col;
        c.beginPath();
        c.arc(64, 64, 62 - i * 16, 0, Math.PI * 2);
        c.fill();
      });
    }),
    side: THREE.DoubleSide,
  }));
  sign.position.set(-1.0, 2.2, 0.08);
  g.add(sign);
  return g;
}

function makeSnowFort() {
  const g = new THREE.Group();
  const snow = mat('#eef3fb', { roughness: 0.95 });
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 4 - row; i++) {
      const b = box(0.55, 0.4, 0.45, snow, (i - (3 - row) / 2) * 0.58, 0.2 + row * 0.4, 0, g);
      b.rotation.y = (i % 2 ? 0.05 : -0.05);
    }
  }
  cyl(0.03, 0.03, 2.4, 6, mat('#5a361f'), 0.9, 1.2, -0.1, g);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.38), mat('#c8102e', { side: THREE.DoubleSide }));
  flag.position.set(1.2, 2.2, -0.1);
  g.add(flag);
  for (let i = 0; i < 5; i++) sphere(0.16, snow, -0.6 + i * 0.3, 0.16, 0.45 + (i % 2) * 0.12, g, 10);
  return g;
}

/* ---------------------------------------------------------------- 어둠의 트리 마왕 (오리지널) */
function makeTreeDemon(rnd) {
  const g = new THREE.Group();
  g.userData.dynamic = true;
  const body = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.75, emissive: '#ff3010', emissiveIntensity: 0 });
  const core = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 0.5, 0.08) });
  const bone = new THREE.MeshStandardMaterial({ color: '#e3d6b8', roughness: 0.45 });
  const boneTip = new THREE.MeshStandardMaterial({ color: '#2a1a14', roughness: 0.4 });
  const bark = new THREE.MeshStandardMaterial({ color: '#1e130c', roughness: 0.9, flatShading: true });
  const eyeM = new THREE.MeshBasicMaterial({ color: new THREE.Color(7, 0.6, 0.1) });
  const fire = new THREE.MeshBasicMaterial({ color: new THREE.Color(4.5, 1.4, 0.2) });

  cyl(1.2, 1.7, 3, 12, bark, 0, 1.5, 0, g);
  const tiers = [];
  for (let i = 0; i < 7; i++) {
    const R = 6.6 - i * 0.84, H = 4.4 - i * 0.24, yb = 2.2 + i * 2.25;
    const mesh = new THREE.Mesh(tierGeometry(R, H, i * 5.7 + 40, rnd, 0.3, ['#0b100c', '#121a10', '#1a120c', '#20100a'], '#5a1206'), body);
    mesh.position.y = yb + H / 2;
    mesh.castShadow = true;
    g.add(mesh);
    // 갈라진 틈 사이로 보이는 불씨
    const c = new THREE.Mesh(new THREE.ConeGeometry(R * 0.86, H * 0.92, 14), core);
    c.position.y = yb + H / 2 - 0.1;
    g.add(c);
    tiers.push({ R, H, yb });
  }
  const top = tiers[6].yb + tiers[6].H;
  const radiusAt = (y) => tiers.reduce((m, t) => (y >= t.yb && y <= t.yb + t.H ? Math.max(m, t.R * (1 - (y - t.yb) / t.H)) : m), 0.5);
  const surfZ = (x, y, off = 0.15) => Math.sqrt(Math.max(0.05, radiusAt(y) ** 2 - x * x)) + off;

  // 얼굴
  const face = new THREE.Group();
  g.add(face);
  const eyes = [];
  for (const s of [1, -1]) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), eyeM);
    e.scale.set(1.25, 0.55, 0.5);
    e.position.set(s * 0.95, 12.3, surfZ(s * 0.95, 12.3, 0.05));
    e.rotation.z = s * -0.25;
    face.add(e);
    eyes.push(e);
    const brow = box(1.5, 0.28, 0.5, bark, s * 1.0, 12.95, surfZ(s * 1.0, 12.95, 0.1), face);
    brow.rotation.z = s * 0.5;
  }
  const mouth = new THREE.Group();
  mouth.position.set(0, 9.9, surfZ(0, 9.9, 0.1));
  face.add(mouth);
  const maw = new THREE.Mesh(new THREE.CircleGeometry(1.15, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 0.12, 0.02) }));
  maw.scale.y = 0.55;
  mouth.add(maw);
  for (let i = 0; i < 7; i++) {
    const x = -0.9 + i * 0.3;
    const up = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.4, 6), bone);
    up.rotation.x = Math.PI;
    up.position.set(x, 0.45 - Math.abs(x) * 0.15, 0.05);
    mouth.add(up);
    if (i % 2 === 0) {
      const dn = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.32, 6), bone);
      dn.position.set(x + 0.15, -0.45 + Math.abs(x) * 0.15, 0.05);
      mouth.add(dn);
    }
  }

  // 휘감긴 뿔
  const up = new THREE.Vector3(0, 1, 0);
  for (const s of [1, -1]) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 1.1, 15.2, 0), new THREE.Vector3(s * 2.5, 16.3, 0.1), new THREE.Vector3(s * 3.6, 18.1, -0.3),
      new THREE.Vector3(s * 3.7, 20.1, -1.0), new THREE.Vector3(s * 2.9, 21.4, -1.7), new THREE.Vector3(s * 2.0, 21.8, -2.2),
    ]);
    const pts = curve.getPoints(18);
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const r0 = 0.5 * (1 - i / pts.length) + 0.06;
      const r1 = 0.5 * (1 - (i + 1) / pts.length) + 0.06;
      const len = a.distanceTo(b);
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, len * 1.05, 10), i > pts.length - 5 ? boneTip : bone);
      seg.position.copy(a).lerp(b, 0.5);
      seg.quaternion.setFromUnitVectors(up, b.clone().sub(a).normalize());
      seg.castShadow = true;
      g.add(seg);
    }
  }

  // 불타는 왕관
  const flames = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.1, 8), fire);
    f.position.set(Math.cos(a) * 0.75, top + 0.5, Math.sin(a) * 0.75);
    f.rotation.set(Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35);
    f.userData.phase = i * 1.7;
    g.add(f);
    flames.push(f);
  }
  const crown = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.12, 8, 24), new THREE.MeshStandardMaterial({ color: '#3a2a1a', metalness: 0.9, roughness: 0.35 }));
  crown.rotation.x = Math.PI / 2;
  crown.position.y = top;
  g.add(crown);

  // 가지 팔과 발톱
  const arms = [];
  for (const s of [1, -1]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(s * 4.1, 7.6, 0.3);
    g.add(shoulder);
    const upper = cyl(0.32, 0.5, 3.6, 8, bark, s * 1.6, -0.6, 0, shoulder);
    upper.rotation.z = s * 1.2;
    const elbow = new THREE.Group();
    elbow.position.set(s * 3.2, -1.3, 0);
    shoulder.add(elbow);
    const fore = cyl(0.22, 0.32, 3.0, 8, bark, 0, 1.2, 0.6, elbow);
    fore.rotation.x = 0.5;
    sphere(0.42, bark, 0, 0, 0, elbow, 10);
    const hand = new THREE.Group();
    hand.position.set(0, 2.5, 1.4);
    elbow.add(hand);
    for (let k = 0; k < 4; k++) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.1, 1.0, 6), bone);
      claw.position.set((k - 1.5) * 0.22, 0.45, 0);
      claw.rotation.set(-0.3, 0, (k - 1.5) * -0.25);
      hand.add(claw);
    }
    shoulder.userData.side = s;
    arms.push({ shoulder, elbow });
  }

  // 몸을 감은 사슬
  const links = 70;
  const chain = new THREE.InstancedMesh(new THREE.TorusGeometry(0.2, 0.06, 6, 12), new THREE.MeshStandardMaterial({ color: '#2a2c34', metalness: 0.9, roughness: 0.35 }), links);
  const d = new THREE.Object3D();
  for (let i = 0; i < links; i++) {
    const u = i / links;
    const y = 3.5 + u * 10;
    const a = u * TAU * 2.2;
    const r = radiusAt(y) * 0.98 + 0.2;
    d.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
    d.rotation.set(i % 2 ? Math.PI / 2 : 0, -a, 0.4);
    d.updateMatrix();
    chain.setMatrixAt(i, d.matrix);
  }
  chain.castShadow = true;
  g.add(chain);

  const state = { mouth: 0, attack: 0, hurt: 0 };
  const mouthWorld = new THREE.Vector3();
  return {
    group: g,
    top,
    state,
    radiusAt,
    mouthPosition() {
      return mouth.getWorldPosition(mouthWorld);
    },
    faceTo(x, z) {
      const want = Math.atan2(x - g.position.x, z - g.position.z);
      let dy = want - g.rotation.y;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      g.rotation.y += dy * 0.08;
    },
    hurt() {
      state.hurt = 1;
    },
    update(t, dt) {
      state.hurt = Math.max(0, state.hurt - dt * 4);
      state.attack = Math.max(0, state.attack - dt * 1.5);
      body.emissiveIntensity = state.hurt * 1.8;
      const breathe = 1 + Math.sin(t * 1.8) * 0.015;
      for (const c of g.children) if (c.geometry?.type === 'ConeGeometry' && c.material === core) c.scale.set(breathe, 1, breathe);
      mouth.scale.y = 0.6 + state.mouth * 1.3 + Math.sin(t * 3) * 0.08;
      state.mouth = Math.max(0, state.mouth - dt * 2);
      for (const e of eyes) e.scale.y = 0.55 * (Math.sin(t * 0.7) > 0.985 ? 0.1 : 1);
      for (const f of flames) {
        const k = 0.8 + Math.sin(t * 12 + f.userData.phase) * 0.25 + Math.sin(t * 7.3 + f.userData.phase * 2) * 0.15;
        f.scale.set(1, k, 1);
      }
      for (const a of arms) {
        const s = a.shoulder.userData.side;
        a.shoulder.rotation.z = s * (Math.sin(t * 1.2 + s) * 0.08 + state.attack * 0.9);
        a.shoulder.rotation.x = -state.attack * 0.6 + Math.sin(t * 0.9 + s) * 0.05;
        a.elbow.rotation.x = Math.sin(t * 1.5 + s) * 0.1 - state.attack * 0.5;
      }
    },
  };
}

function makeDarkOrb() {
  const g = new THREE.Group();
  const stone = mat('#3a3640', { roughness: 0.9, map: TEX.brick });
  cyl(0.55, 0.7, 0.9, 8, stone, 0, 0.45, 0, g);
  cyl(0.7, 0.7, 0.12, 8, stone, 0, 0.96, 0, g);
  const holder = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 6, 16), mat('#2a2c34', { metalness: 0.9, roughness: 0.35 }));
  holder.rotation.x = Math.PI / 2;
  holder.position.y = 1.15;
  g.add(holder);
  const orbMat = new THREE.MeshStandardMaterial({ color: '#3a0505', emissive: '#ff2a10', emissiveIntensity: 2.2, roughness: 0.15, metalness: 0.2 });
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.45, 24, 18), orbMat);
  orb.position.y = 1.55;
  orb.userData.dynamic = true;
  g.add(orb);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.025, 6, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.5, 0.3, 0.1) }));
  ring.userData.dynamic = true;
  ring.position.y = 1.55;
  g.add(ring);
  return {
    group: g,
    update(t) {
      orbMat.emissiveIntensity = 1.6 + Math.sin(t * 2.4) * 0.8;
      orb.position.y = 1.55 + Math.sin(t * 1.5) * 0.06;
      ring.rotation.set(Math.sin(t * 0.7) * 0.6 + 1.2, t * 0.8, 0);
    },
  };
}

function makeMirror() {
  const g = new THREE.Group();
  const gold = mat('#e8b64a', { metalness: 1, roughness: 0.25 });
  const frame = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.09, 10, 40), gold);
  frame.scale.set(0.75, 1.2, 1);
  frame.position.y = 1.9;
  g.add(frame);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.8, 40), new THREE.MeshStandardMaterial({ color: '#cfe2ff', metalness: 1, roughness: 0.04 }));
  glass.scale.set(0.75, 1.2, 1);
  glass.position.set(0, 1.9, 0.01);
  g.add(glass);
  for (const s of [1, -1]) {
    const leg = box(0.08, 1.0, 0.08, gold, s * 0.45, 0.5, -0.15, g);
    leg.rotation.x = 0.2;
  }
  sphere(0.12, gold, 0, 3.0, 0, g, 12);
  return g;
}

/* ---------------------------------------------------------------- 회전목마 */
function makeCarousel(rnd) {
  const g = new THREE.Group();
  const bulbs = new BulbSet(0.08);
  const gold = mat('#e8b64a', { metalness: 1, roughness: 0.25 });
  cyl(5.3, 5.5, 0.5, 40, mat('#8a8fa0', { map: TEX.brick }), 0, 0.25, 0, g);
  const rot = new THREE.Group();
  rot.userData.dynamic = true;
  g.add(rot);
  cyl(5.0, 5.0, 0.22, 40, mat('#7a1e24', { map: TEX.plank, roughness: 0.5 }), 0, 0.6, 0, rot);
  cyl(0.55, 0.55, 4.0, 20, mat('#f1ead9', { roughness: 0.4 }), 0, 2.6, 0, rot);
  const canopyTex = canvasTexture(512, 64, (c, w, h) => {
    for (let i = 0; i < 16; i++) {
      c.fillStyle = i % 2 ? '#f6efe2' : '#c42036';
      c.fillRect((i * w) / 16, 0, w / 16, h);
    }
  });
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(5.8, 2.4, 32, 1, true), new THREE.MeshStandardMaterial({ map: canopyTex, side: THREE.DoubleSide, roughness: 0.7 }));
  canopy.position.y = 5.75;
  rot.add(canopy);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 5.8, 0.6, 40, 1, true), mat('#e8b64a', { metalness: 0.8, roughness: 0.35, side: THREE.DoubleSide }));
  band.position.y = 4.55;
  rot.add(band);
  sphere(0.35, gold, 0, 7.1, 0, rot, 16);
  const horses = [];
  const horseCols = ['#f4efe6', '#e9c6d8', '#d8c9a8', '#cfdcf0'];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU;
    const r = 3.7;
    cyl(0.05, 0.05, 4.0, 8, gold, Math.cos(a) * r, 2.6, Math.sin(a) * r, rot);
    const h = new THREE.Group();
    const hc = mat(horseCols[i % horseCols.length], { roughness: 0.45 });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.8, 6, 12), hc);
    body.rotation.z = Math.PI / 2;
    h.add(body);
    const neck = cyl(0.13, 0.17, 0.6, 10, hc, 0.55, 0.35, 0, h);
    neck.rotation.z = -0.5;
    const head = box(0.5, 0.25, 0.24, hc, 0.85, 0.62, 0, h);
    head.rotation.z = -0.4;
    box(0.4, 0.08, 0.3, mat('#c42036'), 0, 0.3, 0, h);
    for (const [x, z] of [[0.35, 0.12], [0.35, -0.12], [-0.35, 0.12], [-0.35, -0.12]]) {
      const leg = cyl(0.05, 0.04, 0.6, 6, hc, x, -0.4, z, h);
      leg.rotation.z = x > 0 ? 0.5 : -0.5;
    }
    const tail = cyl(0.03, 0.08, 0.5, 6, mat('#e8b64a', { metalness: 0.6, roughness: 0.4 }), -0.6, 0.1, 0, h);
    tail.rotation.z = 0.9;
    h.position.set(Math.cos(a) * r, 1.8, Math.sin(a) * r);
    h.rotation.y = -a - Math.PI;
    h.userData.phase = rnd() * TAU;
    rot.add(h);
    horses.push(h);
  }
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * TAU;
    bulbs.add(new THREE.Vector3(Math.cos(a) * 5.86, 4.3, Math.sin(a) * 5.86), i % 2 ? '#ffd36b' : '#fff1d6');
    bulbs.add(new THREE.Vector3(Math.cos(a) * 5.86, 4.8, Math.sin(a) * 5.86), i % 2 ? '#fff1d6' : '#ff5a4f');
  }
  bulbs.build(rot, 5);
  const light = new THREE.PointLight('#ffcf8a', 40, 16, 2);
  light.position.y = 3.5;
  g.add(light);
  return {
    group: g,
    update(t) {
      rot.rotation.y = t * 0.35;
      for (const h of horses) h.position.y = 1.8 + Math.sin(t * 2.2 + h.userData.phase) * 0.35;
      bulbs.update((i, out, base) => out.copy(base).multiplyScalar(((Math.floor(t * 4) + i) % 4 < 2) ? 1 : 0.35));
    },
  };
}

/* ---------------------------------------------------------------- 대관람차 */
function makeFerrisWheel() {
  const g = new THREE.Group();
  const H = 15, R = 12;
  const steel = mat('#d9dde8', { metalness: 0.8, roughness: 0.35 });
  for (const z of [1.8, -1.8]) {
    for (const s of [1, -1]) {
      const len = Math.hypot(6, H);
      const leg = box(0.4, len, 0.4, steel, s * 3, H / 2, z, g);
      leg.rotation.z = s * Math.atan2(6, H);
    }
  }
  box(8, 0.4, 0.4, steel, 0, 2.5, 1.8, g);
  box(8, 0.4, 0.4, steel, 0, 2.5, -1.8, g);
  box(9, 0.4, 5, mat('#5d5f6e', { map: TEX.brick }), 0, 0.2, 0, g);

  const wheel = new THREE.Group();
  wheel.userData.dynamic = true;
  wheel.position.y = H;
  g.add(wheel);
  const axle = cyl(0.5, 0.5, 4, 16, steel, 0, 0, 0, wheel);
  axle.rotation.x = Math.PI / 2;
  const bulbs = new BulbSet(0.1);
  const N = 16;
  for (const z of [1, -1]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.14, 8, 120), steel);
    rim.position.z = z;
    wheel.add(rim);
    const rim2 = new THREE.Mesh(new THREE.TorusGeometry(R * 0.62, 0.08, 6, 80), steel);
    rim2.position.z = z;
    wheel.add(rim2);
    for (let i = 0; i < N; i++) {
      const a = (i / N) * TAU;
      const sp = cyl(0.06, 0.06, R, 6, steel, Math.cos(a) * R / 2, Math.sin(a) * R / 2, z, wheel);
      sp.rotation.z = a - Math.PI / 2;
      for (let k = 1; k <= 6; k++) {
        const rr = (k / 6.5) * R;
        bulbs.add(new THREE.Vector3(Math.cos(a) * rr, Math.sin(a) * rr, z * 1.08), '#ffffff');
      }
    }
    for (let i = 0; i < 96; i++) {
      const a = (i / 96) * TAU;
      bulbs.add(new THREE.Vector3(Math.cos(a) * R, Math.sin(a) * R, z * 1.12), '#ffffff');
    }
  }
  const cabins = [];
  const cabCols = ['#c42036', '#2559c9', '#e8b64a', '#2d7d46', '#e86a92', '#f2f2f2'];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU;
    const c = new THREE.Group();
    c.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
    const cab = new THREE.Group();
    cab.position.y = -1.0;
    box(1.4, 1.1, 1.3, mat(cabCols[i % cabCols.length], { roughness: 0.4, metalness: 0.2 }), 0, 0, 0, cab);
    box(1.2, 0.5, 1.32, mat('#ffe2a8', { emissive: '#ffbf5e', emissiveIntensity: 1.6 }), 0, 0.15, 0, cab);
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.85, 0.4, 4), mat('#eef3fb', { roughness: 1 }));
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 0.75;
    cab.add(roof);
    cyl(0.04, 0.04, 1.6, 6, steel, 0, 0.9, 0, cab);
    c.add(cab);
    wheel.add(c);
    cabins.push(c);
  }
  bulbs.build(wheel, 4);
  const hues = bulbs.pos.map((p) => Math.atan2(p.y, p.x) / TAU + 0.5);
  const rads = bulbs.pos.map((p) => Math.hypot(p.x, p.y) / R);
  return {
    group: g,
    update(t) {
      wheel.rotation.z = t * 0.06;
      for (const c of cabins) c.rotation.z = -wheel.rotation.z;
      const mode = Math.floor(t / 12) % 2;
      bulbs.update((i, out) => {
        if (mode === 0) out.setHSL((hues[i] + t * 0.08) % 1, 0.9, 0.6);
        else out.setHSL((rads[i] * 0.6 - t * 0.25 + 10) % 1, 0.85, 0.6);
      });
    },
  };
}

/* ---------------------------------------------------------------- 숲 */
function makeForest(count, rnd, extraSpots) {
  const parts = [
    tierGeometry(2.4, 3.2, 1, rnd, 0.35).translate(0, 2.6, 0),
    tierGeometry(1.85, 2.8, 2, rnd, 0.35).translate(0, 4.3, 0),
    tierGeometry(1.25, 2.4, 3, rnd, 0.45).translate(0, 5.8, 0),
    colorGeo(new THREE.CylinderGeometry(0.22, 0.32, 1.4, 8).translate(0, 0.7, 0), '#3b2616'),
  ];
  parts[3].computeVertexNormals();
  const geo = mergeGeometries(parts);
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.85 });
  const spots = [...extraSpots];
  let guard = 0;
  while (spots.length < count + extraSpots.length && guard++ < count * 20) {
    const a = rnd() * TAU;
    const r = 64 + Math.pow(rnd(), 0.7) * 190;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (Math.hypot(x - 49.5, z + 49.5) < 18) continue;
    spots.push({ x, z, s: 0.9 + rnd() * 1.5 });
  }
  const inst = new THREE.InstancedMesh(geo, m, spots.length);
  const d = new THREE.Object3D();
  spots.forEach((s, i) => {
    d.position.set(s.x, heightAt(s.x, s.z) - 0.2, s.z);
    d.rotation.set((rnd() - 0.5) * 0.06, rnd() * TAU, (rnd() - 0.5) * 0.06);
    d.scale.set(s.s * (0.9 + rnd() * 0.2), s.s * (0.85 + rnd() * 0.35), s.s * (0.9 + rnd() * 0.2));
    d.updateMatrix();
    inst.setMatrixAt(i, d.matrix);
  });
  inst.castShadow = true;
  inst.receiveShadow = true;
  inst.computeBoundingSphere();
  return inst;
}

function makeMountains(rnd) {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ color: '#c7d3ea', flatShading: true, roughness: 1, fog: true });
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * TAU + rnd() * 0.2;
    const r = 380 + rnd() * 120;
    const h = 70 + rnd() * 110;
    const geo = new THREE.ConeGeometry(60 + rnd() * 70, h, 7, 3);
    const p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) {
      if (p.getY(k) < h / 2 - 0.1) p.setXYZ(k, p.getX(k) * (0.85 + h3(p.getX(k), p.getY(k), i) * 0.4), p.getY(k), p.getZ(k) * (0.85 + h3(p.getZ(k), i, p.getY(k)) * 0.4));
    }
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set(Math.cos(a) * r, h / 2 - 12, Math.sin(a) * r);
    g.add(mesh);
  }
  return g;
}

/* ---------------------------------------------------------------- 정적 메시 병합 */
function bake(root) {
  root.updateMatrixWorld(true);
  const groups = new Map();
  const remove = [];
  root.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || Array.isArray(o.material)) return;
    for (let p = o; p; p = p.parent) if (p.userData.dynamic) return;
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    g.applyMatrix4(o.matrixWorld);
    const keep = ['position', 'normal', 'uv'];
    if (o.material.vertexColors) keep.push('color');
    for (const name of Object.keys(g.attributes)) if (!keep.includes(name)) g.deleteAttribute(name);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!g.attributes.normal) g.computeVertexNormals();
    g.clearGroups();
    const key = o.material.uuid;
    if (!groups.has(key)) groups.set(key, { mat: o.material, list: [], shadow: o.castShadow !== false });
    groups.get(key).list.push(g);
    remove.push(o);
  });
  const out = new THREE.Group();
  for (const { mat: m, list } of groups.values()) {
    const merged = mergeGeometries(list, false);
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, m);
    mesh.castShadow = !m.emissiveIntensity || m.emissiveIntensity < 1;
    mesh.receiveShadow = true;
    out.add(mesh);
  }
  remove.forEach((o) => o.removeFromParent());
  return out;
}

/* ================================================================ 마을 생성 */
export function createWorld(scene, { lowQuality }) {
  makeTextures();
  const rnd = seeded(2025);
  const sparkle = { value: 0 };
  const colliders = [];
  const hotspots = [];
  const labels = [];
  const updaters = [];

  const sky = makeSky();
  scene.add(sky.mesh);
  scene.add(makeGround(sparkle));
  scene.add(makePlaza());
  scene.add(makeMountains(rnd));

  // 달
  const moonDir = new THREE.Vector3(-0.42, 0.5, -0.76).normalize();
  const moon = new THREE.Mesh(new THREE.SphereGeometry(26, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.35, 2.1), fog: false }));
  moon.position.copy(moonDir).multiplyScalar(820);
  scene.add(moon);
  const moonGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTexture(), color: new THREE.Color(0.5, 0.55, 0.8), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
  moonGlow.position.copy(moon.position);
  moonGlow.scale.setScalar(260);
  scene.add(moonGlow);

  // 조명
  const hemi = new THREE.HemisphereLight('#5468b8', '#1a1c34', 1.1);
  scene.add(hemi);
  const moonLight = new THREE.DirectionalLight('#b4c6ff', 1.4);
  moonLight.position.copy(moonDir).multiplyScalar(90);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.setScalar(lowQuality ? 1024 : 4096);
  const sc = moonLight.shadow.camera;
  sc.left = sc.bottom = -62;
  sc.right = sc.top = 62;
  sc.near = 10;
  sc.far = 220;
  moonLight.shadow.bias = -0.0004;
  moonLight.shadow.normalBias = 0.04;
  scene.add(moonLight);

  const village = new THREE.Group();
  scene.add(village);
  const bulbs = new BulbSet(0.085);
  const treeBulbs = new BulbSet(0.1);
  const iciclesList = [];

  // 크리스마스 트리
  const tree = makeChristmasTree(treeBulbs);
  tree.group.userData.dynamic = true; // 마왕 변신 때 숨기므로 병합하지 않는다
  village.add(tree.group);
  const demon = makeTreeDemon(rnd);
  demon.group.visible = false;
  scene.add(demon.group);
  colliders.push({ x: 0, z: 0, r: 5.2 });

  // 가로등과 전구 줄
  const lampTops = [];
  const wire = [];
  for (let i = 0; i < 12; i++) {
    const a = 15 + i * 30;
    const p = polar(a, 15);
    const lp = makeLamppost();
    lp.position.copy(p);
    village.add(lp);
    colliders.push({ x: p.x, z: p.z, r: 0.35 });
    lampTops.push(new THREE.Vector3(p.x, 3.75, p.z));
  }
  for (let i = 0; i < 12; i++) {
    const A = lampTops[i], B = lampTops[(i + 1) % 12];
    const n = 16;
    let prev = null;
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      const v = A.clone().lerp(B, t);
      v.y -= Math.sin(t * Math.PI) * 1.1;
      if (k > 0 && k < n) bulbs.add(v.clone().setY(v.y - 0.1), BULB_WARM[(i + k) % BULB_WARM.length]);
      if (prev) wire.push(prev, v);
      prev = v;
    }
    // 트리 꼭대기에서 내려오는 줄
    const top = new THREE.Vector3(0, tree.top - 1.5, 0);
    const end = A;
    for (let k = 1; k < 26; k++) {
      const t = k / 26;
      const v = top.clone().lerp(end, t);
      v.y -= Math.sin(t * Math.PI) * 2.2;
      if (Math.hypot(v.x, v.z) > 7.5 && k % 2 === 0) bulbs.add(v, i % 2 ? '#fff1d6' : '#ffd36b');
    }
  }
  const wireLine = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(wire), new THREE.LineBasicMaterial({ color: '#15161d' }));
  scene.add(wireLine);

  // 노점
  const stallAngles = [];
  for (let q = 0; q < 4; q++) for (const o of [22.5, 45, 67.5]) stallAngles.push(q * 90 + o);
  const stallLights = lowQuality ? 4 : 12;
  stallAngles.forEach((a, i) => {
    const [name, color] = STALLS[i];
    const s = makeStall(name, color, rnd);
    const p = polar(a, 25);
    s.group.position.copy(p);
    s.group.lookAt(0, 0, 0);
    village.add(s.group);
    s.group.updateMatrixWorld(true);
    s.bulbs.forEach((b) => bulbs.add(s.group.localToWorld(b.p.clone()), b.c));
    s.icicles.forEach((b) => iciclesList.push({ p: s.group.localToWorld(b.p.clone()), s: b.s }));
    if (i % (12 / stallLights) === 0) {
      const l = new THREE.PointLight('#ffb867', 14, 10, 2);
      l.position.copy(s.group.localToWorld(s.lamp.clone()));
      scene.add(l);
    }
    colliders.push({ x: p.x, z: p.z, r: 2.7 });
  });

  // 집
  const houseSpots = [];
  for (let k = 0; k < 16; k++) {
    const a = 11.25 + k * 22.5;
    const near = (deg) => Math.abs(((a - deg + 540) % 360) - 180) < 13;
    if (near(0) || near(90) || near(180) || near(270) || near(135)) continue;
    houseSpots.push({ a, r: 41 });
  }
  for (let k = 0; k < 18; k++) {
    const a = 10 + k * 20;
    const near = (deg, w) => Math.abs(((a - deg + 540) % 360) - 180) < w;
    if (near(315, 24)) continue;
    houseSpots.push({ a, r: 54 + rnd() * 3 });
  }
  houseSpots.forEach((hs, i) => {
    const h = makeHouse(rnd, i);
    const p = polar(hs.a, hs.r);
    p.y = heightAt(p.x, p.z);
    h.group.position.copy(p);
    h.group.lookAt(0, p.y, 0);
    h.group.rotateY((rnd() - 0.5) * 0.3);
    village.add(h.group);
    h.group.updateMatrixWorld(true);
    h.bulbs.forEach((b) => bulbs.add(h.group.localToWorld(b.p.clone()), b.c));
    h.icicles.forEach((b) => iciclesList.push({ p: h.group.localToWorld(b.p.clone()), s: b.s }));
    colliders.push({ x: p.x, z: p.z, r: Math.max(h.w, h.d) / 2 + 0.6 });
  });

  // 회전목마
  const car = makeCarousel(rnd);
  const cp = polar(135, 37);
  car.group.position.copy(cp);
  village.add(car.group);
  colliders.push({ x: cp.x, z: cp.z, r: 5.6 });
  updaters.push(car.update);

  // 대관람차
  const fw = makeFerrisWheel();
  const fp = polar(315, 70);
  fp.y = heightAt(fp.x, fp.z);
  fw.group.position.copy(fp);
  fw.group.lookAt(0, fp.y, 0);
  village.add(fw.group);
  colliders.push({ x: fp.x, z: fp.z, r: 5 });
  updaters.push(fw.update);

  // 눈사람
  for (const [a, r] of [[160, 11], [300, 32], [40, 33], [205, 47]]) {
    const s = makeSnowman(rnd);
    const p = polar(a, r);
    p.y = heightAt(p.x, p.z);
    s.position.copy(p);
    s.lookAt(0, p.y, 0);
    village.add(s);
    colliders.push({ x: p.x, z: p.z, r: 1.1 });
  }

  // 마을 안 소나무
  const villagePines = [];
  for (let k = 0; k < 24; k++) {
    const a = k * 15 + 7.5;
    const near = (deg, w) => Math.abs(((a - deg + 540) % 360) - 180) < w;
    if (near(0, 9) || near(90, 9) || near(180, 9) || near(270, 9) || near(135, 14)) continue;
    const p = polar(a, 32 + rnd() * 2);
    villagePines.push({ x: p.x, z: p.z, s: 0.55 + rnd() * 0.3 });
    colliders.push({ x: p.x, z: p.z, r: 1.0 });
  }
  scene.add(makeForest(lowQuality ? 380 : 900, rnd, villagePines));

  // 고드름
  const ici = new THREE.InstancedMesh(
    new THREE.ConeGeometry(0.045, 1, 6).rotateX(Math.PI).translate(0, -0.5, 0),
    new THREE.MeshStandardMaterial({ color: '#dff3ff', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.85, emissive: '#7fb6ff', emissiveIntensity: 0.15 }),
    iciclesList.length,
  );
  const d = new THREE.Object3D();
  iciclesList.forEach((c, i) => {
    d.position.copy(c.p);
    d.scale.set(1, c.s, 1);
    d.updateMatrix();
    ici.setMatrixAt(i, d.matrix);
  });
  ici.computeBoundingSphere();
  scene.add(ici);

  /* ----------------------------------------------------- 상호작용 지점 */
  const addHotspot = (id, label, obj, angle, r, radius = 3.2, labelY = 3.2) => {
    const p = polar(angle, r);
    obj.position.copy(p);
    obj.lookAt(0, 0, 0);
    village.add(obj);
    const s = labelSprite(label);
    s.position.set(p.x, labelY, p.z);
    s.userData.baseY = labelY;
    scene.add(s);
    labels.push(s);
    hotspots.push({ id, label, pos: p, radius, sprite: s });
    return p;
  };
  let p = addHotspot('letter', '✉️ 산타에게 편지', makeDesk(), 0, 19.5, 4.0, 3.8);
  colliders.push({ x: p.x, z: p.z, r: 1.4 });
  p = addHotspot('card', '💌 크리스마스 카드', makeMailbox(), 90, 19.5, 3.8, 3.4);
  colliders.push({ x: p.x, z: p.z, r: 0.7 });
  p = addHotspot('wish', '🏮 소원 등 날리기', makeWell(), 180, 19.5, 4.2, 4.2);
  colliders.push({ x: p.x, z: p.z, r: 1.7 });
  const bellPost = makeBellPost();
  p = addHotspot('sleigh', '🛷 산타 썰매 부르기', bellPost.group, 270, 19.5, 4.0, 4.6);
  colliders.push({ x: p.x, z: p.z, r: 1.3 });
  p = addHotspot('fireworks', '🎆 불꽃놀이', makeFireworkCrate(), 45, 10, 3.4, 2.9);
  colliders.push({ x: p.x, z: p.z, r: 0.9 });
  p = addHotspot('mirror', '🧝 요정 꾸미기', makeMirror(), 225, 10, 3.2, 3.7);
  colliders.push({ x: p.x, z: p.z, r: 0.6 });
  p = addHotspot('gifts', '🎁 미니게임: 선물 받기', makeGiftSack(), 315, 10, 3.4, 3.4);
  colliders.push({ x: p.x, z: p.z, r: 1.1 });
  p = addHotspot('snowball', '☃️ 미니게임: 눈덩이 과녁', makeSnowPile(), 135, 10, 3.4, 3.4);
  colliders.push({ x: p.x, z: p.z, r: 1.2 });
  p = addHotspot('duel', '⚔️ 미니게임: 눈싸움 결투', makeSnowFort(), 270, 8.6, 3.2, 3.4);
  colliders.push({ x: p.x, z: p.z, r: 0.9 });
  const orb = makeDarkOrb();
  p = addHotspot('boss', '🔮 마왕의 구슬', orb.group, 90, 8.6, 3.0, 3.2);
  colliders.push({ x: p.x, z: p.z, r: 0.8 });
  updaters.push(orb.update);
  {
    const s = labelSprite('🎄 트리 불빛 바꾸기');
    s.position.set(0, 4.2, 7.3);
    s.userData.baseY = 4.2;
    scene.add(s);
    labels.push(s);
    hotspots.push({ id: 'tree', label: '🎄 트리 불빛 바꾸기', pos: new THREE.Vector3(0, 0, 0), radius: 9, sprite: s, ring: 5.2 });
  }

  // 전구 생성
  bulbs.build(scene, 5);
  treeBulbs.build(tree.group, 5);

  // 정적 메시 병합 (드로우콜 감소)
  village.add(bake(village));

  /* ----------------------------------------------------- 매 프레임 */
  let treeMode = 0;
  let bellSwing = 0;
  let demonK = 0;
  const DEMON_RED = new THREE.Color(1, 0.08, 0.03);
  const base = {
    fog: scene.fog ? scene.fog.color.clone() : null,
    hemiSky: hemi.color.clone(),
    hemiGround: hemi.groundColor.clone(),
    moon: moonLight.color.clone(),
  };
  const RED_FOG = new THREE.Color().setRGB(0.16, 0.015, 0.01, THREE.LinearSRGBColorSpace);
  const RED_SKY = new THREE.Color('#8a2a30');
  const RED_GROUND = new THREE.Color('#2a0806');
  const RED_MOON = new THREE.Color('#ff8a6a');
  const TREE_WARM = new THREE.Color('#ffb867');
  const TREE_RED = new THREE.Color('#ff2a0a');

  // k: 0 = 크리스마스 트리, 1 = 마왕. shake: 흔들림 세기
  function setDemon(k, shake = 0, t = 0) {
    demonK = k;
    sky.uniforms.uDemon.value = k;
    if (base.fog && scene.fog) scene.fog.color.copy(base.fog).lerp(RED_FOG, k);
    hemi.color.copy(base.hemiSky).lerp(RED_SKY, k);
    hemi.groundColor.copy(base.hemiGround).lerp(RED_GROUND, k);
    moonLight.color.copy(base.moon).lerp(RED_MOON, k);
    tree.light.color.copy(TREE_WARM).lerp(TREE_RED, k);
    tree.light.intensity = 90 + 300 * k;
    const treeK = Math.min(1, k * 1.7);
    tree.group.visible = treeK < 0.999;
    tree.group.scale.set(1 - treeK * 0.6, Math.max(0.001, 1 - treeK), 1 - treeK * 0.6);
    const jx = Math.sin(t * 47) * shake * 0.25, jz = Math.cos(t * 39) * shake * 0.25;
    tree.group.position.set(jx, 0, jz);
    const dk = Math.max(0, (k - 0.25) / 0.75);
    demon.group.visible = dk > 0.001;
    demon.group.scale.setScalar(0.35 + 0.65 * dk);
    demon.group.position.set(jx, -7 * (1 - dk), jz);
  }
  const treeY = treeBulbs.pos.map((p) => p.y / tree.top);
  const treeA = treeBulbs.pos.map((p) => Math.atan2(p.z, p.x) / TAU + 0.5);
  const treeModes = [
    (i, out, base, ph, t) => out.copy(base).multiplyScalar(0.55 + 0.45 * Math.sin(t * 2.2 + ph)),
    (i, out, base, ph, t) => out.setRGB(1, 0.78, 0.45).multiplyScalar(0.25 + 0.75 * Math.max(0, Math.sin(treeY[i] * 18 - t * 4)) ** 2),
    (i, out, base, ph, t) => out.setHSL((treeY[i] * 0.8 + t * 0.15) % 1, 0.95, 0.55),
    (i, out, base, ph, t) => out.set(((i + Math.floor(t * 2)) % 2) ? '#ff2a3a' : '#2aff7a').multiplyScalar(0.8),
    (i, out, base, ph, t) => out.setRGB(0.75, 0.85, 1).multiplyScalar(Math.sin(t * 5 + ph * 3) > 0.92 ? 2.0 : 0.25 + 0.2 * Math.sin(treeA[i] * TAU * 3 + t)),
  ];

  function update(t, dt, camera) {
    sky.uniforms.uTime.value = t;
    sparkle.value = t;
    tree.star.rotation.y = t * 0.6;
    const tm = treeModes[treeMode];
    treeBulbs.update((i, out, base, ph) => tm(i, out, base, ph, t));
    bulbs.update((i, out, base, ph) => out.copy(base).lerp(DEMON_RED, demonK).multiplyScalar(0.62 + 0.38 * Math.sin(t * (1.6 + demonK * 6) + ph)));
    if (demonK > 0) demon.update(t, dt);
    for (const u of updaters) u(t);
    for (const l of labels) l.position.y = l.userData.baseY + Math.sin(t * 2 + l.position.x) * 0.08;
    if (bellSwing > 0) {
      bellSwing = Math.max(0, bellSwing - dt * 0.5);
      bellPost.bell.rotation.z = Math.sin(t * 9) * 0.35 * bellSwing;
    }
    // 그림자 카메라를 플레이어 주변으로
    if (camera) {
      const target = moonLight.target.position;
      target.set(camera.position.x * 0.5, 0, camera.position.z * 0.5);
      target.x = Math.max(-40, Math.min(40, target.x));
      target.z = Math.max(-40, Math.min(40, target.z));
      moonLight.position.copy(target).addScaledVector(moonDir, 90);
      moonLight.target.updateMatrixWorld();
    }
  }

  return {
    update,
    colliders,
    hotspots,
    moonDir,
    treeTop: tree.top,
    cycleTree() {
      treeMode = (treeMode + 1) % treeModes.length;
      return treeMode;
    },
    ringBell() {
      bellSwing = 1;
    },
    setDemon,
    demon,
    landmarks: { carousel: cp.clone(), ferris: fp.clone() },
    panic: false,
    setShadowQuality(low) {
      moonLight.shadow.mapSize.setScalar(low ? 1024 : 4096);
      moonLight.shadow.map?.dispose();
      moonLight.shadow.map = null;
    },
  };
}
