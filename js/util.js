import * as THREE from 'three';

export const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// 마을 중심(반경 48m)은 평지, 바깥으로 갈수록 언덕
export function heightAt(x, z) {
  const r = Math.hypot(x, z);
  const t = smoothstep(48, 95, r);
  if (t === 0) return 0;
  const hill =
    Math.sin(x * 0.035) * Math.cos(z * 0.03) * 4 +
    Math.sin(x * 0.012 + 1.3) * Math.sin(z * 0.017 + 0.4) * 8 +
    Math.sin((x + z) * 0.08) * 0.7 + 6;
  return hill * t;
}

// 배치가 매번 같도록 고정 시드 난수
export function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function canvasTexture(w, h, draw, { repeat, srgb = true } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const tex = new THREE.CanvasTexture(c);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat, repeat);
  }
  return tex;
}

const FONT = "'Jua', 'Gowun Dodum', sans-serif";

// 머리 위에 떠 있는 안내 라벨
export function labelSprite(text, { color = '#fff', bg = 'rgba(10,14,40,0.78)', accent = '#ffd36b', scale = 1 } = {}) {
  const pad = 36;
  const measure = document.createElement('canvas').getContext('2d');
  measure.font = `64px ${FONT}`;
  const tw = Math.ceil(measure.measureText(text).width);
  const w = tw + pad * 2;
  const h = 112;
  const tex = canvasTexture(w, h, (g) => {
    g.fillStyle = bg;
    g.strokeStyle = accent;
    g.lineWidth = 5;
    g.beginPath();
    g.roundRect(4, 4, w - 8, h - 8, (h - 8) / 2);
    g.fill();
    g.stroke();
    g.font = `64px ${FONT}`;
    g.fillStyle = color;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2 + 4);
  });
  // 블룸 임계값보다 어둡게 해서 글자가 번지지 않도록
  const mat = new THREE.SpriteMaterial({ map: tex, color: new THREE.Color(0.78, 0.78, 0.78), transparent: true, depthWrite: false, toneMapped: false });
  const s = new THREE.Sprite(mat);
  const k = 0.0078 * scale;
  s.scale.set(w * k, h * k, 1);
  s.renderOrder = 10;
  return s;
}

// 가게 간판용 나무 판자 텍스처
export function signTexture(text, bg = '#5b3a22', fg = '#ffe7b0') {
  return canvasTexture(512, 128, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, bg);
    grad.addColorStop(1, shade(bg, -0.35));
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(0,0,0,0.25)';
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      g.moveTo(0, 20 + i * 18);
      g.bezierCurveTo(w * 0.3, 14 + i * 18, w * 0.6, 28 + i * 18, w, 18 + i * 18);
      g.stroke();
    }
    g.strokeStyle = '#e8c27a';
    g.lineWidth = 6;
    g.strokeRect(6, 6, w - 12, h - 12);
    g.font = `58px ${FONT}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = fg;
    g.shadowColor = 'rgba(255,200,100,0.8)';
    g.shadowBlur = 14;
    g.fillText(text, w / 2, h / 2 + 4, w - 40);
  });
}

export function shade(hex, amt) {
  const c = new THREE.Color(hex);
  c.offsetHSL(0, 0, amt * 0.5);
  return '#' + c.getHexString();
}

// 부드러운 원형 파티클 스프라이트
let _dot;
export function dotTexture() {
  if (_dot) return _dot;
  _dot = canvasTexture(64, 64, (g) => {
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,255,255,1)');
    r.addColorStop(0.35, 'rgba(255,255,255,0.8)');
    r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r;
    g.fillRect(0, 0, 64, 64);
  }, { srgb: false });
  return _dot;
}
