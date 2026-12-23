import * as THREE from 'three';

export const ELF_OUTFITS = [
  { name: '숲속 초록', body: '#2d8a4e', hat: '#c8102e', legs: '#f2f2f2' },
  { name: '산타 빨강', body: '#c8102e', hat: '#2d8a4e', legs: '#f2f2f2' },
  { name: '눈꽃 파랑', body: '#2f6fd0', hat: '#f2f2f2', legs: '#1b2b55' },
  { name: '라벤더', body: '#8e5bd6', hat: '#ffd36b', legs: '#f2f2f2' },
  { name: '진저 브라운', body: '#a0612d', hat: '#c8102e', legs: '#f6e3c4' },
  { name: '핑크 캔디', body: '#e86a92', hat: '#f2f2f2', legs: '#c8102e' },
  { name: '골드', body: '#d9a433', hat: '#7a1e24', legs: '#f2f2f2' },
  { name: '한밤 네이비', body: '#1d2a55', hat: '#ffd36b', legs: '#c8102e' },
];
export const SKINS = ['#ffd9c0', '#f1c19a', '#d79b6e', '#a56a43', '#7a4a2a'];

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...o });

export function makeElf(outfit = ELF_OUTFITS[0], skin = SKINS[0]) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const m = {
    body: std(outfit.body, { roughness: 0.75 }),
    hat: std(outfit.hat, { roughness: 0.8 }),
    legs: std(outfit.legs, { roughness: 0.7 }),
    skin: std(skin, { roughness: 0.55 }),
    white: std('#f7f7f2', { roughness: 0.95 }),
    dark: std('#1a1414', { roughness: 0.4 }),
    gold: std('#e8b64a', { metalness: 1, roughness: 0.3 }),
    cheek: std('#ff8f9a', { roughness: 0.6, transparent: true, opacity: 0.55 }),
    shoe: std('#5b2f1a', { roughness: 0.5 }),
  };
  const add = (geo, mat, x, y, z, parent = body) => {
    const o = new THREE.Mesh(geo, mat);
    o.position.set(x, y, z);
    o.castShadow = true;
    parent.add(o);
    return o;
  };

  // 다리 (엉덩이 기준 회전)
  const legs = [];
  for (const s of [1, -1]) {
    const hip = new THREE.Group();
    hip.position.set(s * 0.13, 0.62, 0);
    body.add(hip);
    add(new THREE.CapsuleGeometry(0.1, 0.32, 4, 10), m.legs, 0, -0.26, 0, hip);
    const shoe = add(new THREE.CapsuleGeometry(0.09, 0.16, 4, 10), m.shoe, 0, -0.5, 0.06, hip);
    shoe.rotation.x = Math.PI / 2;
    const tip = add(new THREE.ConeGeometry(0.06, 0.18, 8), m.shoe, 0, -0.44, 0.25, hip);
    tip.rotation.x = -0.6;
    legs.push(hip);
  }
  // 몸통 (튜닉)
  const tunic = add(new THREE.LatheGeometry([
    new THREE.Vector2(0.0, 0.0), new THREE.Vector2(0.4, 0.0), new THREE.Vector2(0.36, 0.2),
    new THREE.Vector2(0.3, 0.45), new THREE.Vector2(0.26, 0.62), new THREE.Vector2(0.12, 0.7), new THREE.Vector2(0.0, 0.7),
  ], 20), m.body, 0, 0.6, 0);
  // 지그재그 옷단
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const t = add(new THREE.ConeGeometry(0.09, 0.16, 4), m.body, Math.sin(a) * 0.36, 0.56, Math.cos(a) * 0.36);
    t.rotation.x = Math.PI;
  }
  add(new THREE.CylinderGeometry(0.33, 0.33, 0.08, 20), m.dark, 0, 0.83, 0);
  add(new THREE.BoxGeometry(0.14, 0.11, 0.04), m.gold, 0, 0.83, 0.33);
  for (let i = 0; i < 3; i++) add(new THREE.SphereGeometry(0.03, 8, 6), m.gold, 0, 0.98 + i * 0.1, 0.27 - i * 0.03);
  const collar = add(new THREE.TorusGeometry(0.15, 0.06, 8, 16), m.white, 0, 1.28, 0);
  collar.rotation.x = Math.PI / 2;

  // 팔
  const arms = [];
  for (const s of [1, -1]) {
    const sh = new THREE.Group();
    sh.position.set(s * 0.3, 1.18, 0);
    body.add(sh);
    const arm = add(new THREE.CapsuleGeometry(0.075, 0.3, 4, 10), m.body, s * 0.04, -0.2, 0, sh);
    arm.rotation.z = s * 0.15;
    add(new THREE.SphereGeometry(0.08, 12, 10), m.skin, s * 0.07, -0.44, 0, sh);
    add(new THREE.TorusGeometry(0.07, 0.03, 6, 12), m.white, s * 0.065, -0.37, 0, sh).rotation.x = Math.PI / 2;
    arms.push(sh);
  }

  // 머리
  const head = new THREE.Group();
  head.position.y = 1.62;
  body.add(head);
  add(new THREE.SphereGeometry(0.32, 24, 18), m.skin, 0, 0, 0, head);
  for (const s of [1, -1]) {
    add(new THREE.SphereGeometry(0.045, 10, 8), m.dark, s * 0.11, 0.03, 0.28, head);
    add(new THREE.SphereGeometry(0.015, 6, 4), m.white, s * 0.1 + 0.012, 0.05, 0.32, head);
    const ck = add(new THREE.SphereGeometry(0.06, 10, 8), m.cheek, s * 0.19, -0.07, 0.24, head);
    ck.scale.set(1, 0.6, 0.4);
    ck.castShadow = false;
    const ear = add(new THREE.ConeGeometry(0.08, 0.32, 10), m.skin, s * 0.34, 0.06, -0.02, head);
    ear.rotation.z = s * -1.25;
    ear.rotation.x = -0.25;
  }
  add(new THREE.SphereGeometry(0.05, 10, 8), m.skin, 0, -0.03, 0.31, head);
  const smile = add(new THREE.TorusGeometry(0.07, 0.014, 6, 16, Math.PI), m.dark, 0, -0.1, 0.285, head);
  smile.rotation.z = Math.PI;

  // 모자
  const hat = new THREE.Group();
  hat.position.y = 0.18;
  head.add(hat);
  const brim = add(new THREE.TorusGeometry(0.3, 0.07, 10, 24), m.white, 0, 0, 0, hat);
  brim.rotation.x = Math.PI / 2;
  const hatTip = new THREE.Group();
  hat.add(hatTip);
  add(new THREE.ConeGeometry(0.3, 0.75, 20, 3), m.hat, 0, 0.37, 0, hatTip);
  const pom = add(new THREE.SphereGeometry(0.09, 12, 10), m.white, 0, 0.76, 0, hatTip);
  hatTip.rotation.x = -0.35;
  const bell = add(new THREE.SphereGeometry(0.05, 10, 8), m.gold, 0, 0.82, 0, hatTip);
  bell.visible = false;

  root.userData = { body, legs, arms, head, hat, hatTip, pom, mats: m, phase: Math.random() * 10 };
  return root;
}

export function recolorElf(elf, outfit, skin) {
  const m = elf.userData.mats;
  m.body.color.set(outfit.body);
  m.hat.color.set(outfit.hat);
  m.legs.color.set(outfit.legs);
  if (skin) m.skin.color.set(skin);
}

// speed: 0~1 (걷기 정도), air: 공중 여부, wave: 손 흔들기
export function animateElf(elf, dt, speed, air = false, wave = 0) {
  const u = elf.userData;
  u.phase += dt * (4 + speed * 8) * (speed > 0.02 ? 1 : 0.3);
  const p = u.phase;
  const swing = Math.sin(p) * 0.7 * speed;
  if (air) {
    u.legs[0].rotation.x = -0.5;
    u.legs[1].rotation.x = 0.3;
    u.arms[0].rotation.z = 2.4;
    u.arms[1].rotation.z = -2.4;
  } else {
    u.legs[0].rotation.x = swing;
    u.legs[1].rotation.x = -swing;
    u.arms[0].rotation.x = -swing * 0.8;
    u.arms[1].rotation.x = swing * 0.8;
    u.arms[0].rotation.z = 0.08;
    u.arms[1].rotation.z = wave > 0 ? -2.6 + Math.sin(p * 3) * 0.35 : -0.08;
  }
  u.body.position.y = air ? 0 : Math.abs(Math.sin(p)) * 0.07 * speed + Math.sin(p * 0.5) * 0.01;
  u.body.rotation.z = Math.sin(p) * 0.04 * speed;
  u.head.rotation.y = Math.sin(p * 0.21) * 0.15 * (1 - speed);
  u.hatTip.rotation.z = Math.sin(p) * 0.18 * speed + Math.sin(p * 0.3) * 0.05;
  u.hatTip.rotation.x = -0.35 - speed * 0.25;
  u.extra?.(dt, p, speed);
}

/* ---------------------------------------------------------------- 특별 의상 */
const glow = (color, intensity) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, roughness: 0.3 });

function part(geo, mat, parent, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(geo, mat);
  o.position.set(x, y, z);
  o.castShadow = true;
  parent.add(o);
  return o;
}

// 앞이 트인 반구 (후드, 머리카락)
function openShell(r, open, mat) {
  const g = new THREE.SphereGeometry(r, 24, 18, Math.PI / 2 + open, Math.PI * 2 - open * 2, 0, Math.PI * 0.62);
  const m = mat.clone();
  m.side = THREE.DoubleSide;
  return new THREE.Mesh(g, m);
}

export const COSTUMES = {
  // 봉구리: 루돌프 코스튬
  rudolph: {
    outfit: { body: '#7a4a2a', hat: '#7a4a2a', legs: '#5a3520' },
    dress(elf) {
      const u = elf.userData;
      const fur = new THREE.MeshStandardMaterial({ color: '#7a4a2a', roughness: 0.95 });
      const cream = new THREE.MeshStandardMaterial({ color: '#f3e2c4', roughness: 0.95 });
      const antlerM = new THREE.MeshStandardMaterial({ color: '#d9c09a', roughness: 0.7 });
      u.hat.visible = false;
      const hood = openShell(0.37, 1.05, fur);
      hood.position.set(0, 0.03, -0.02);
      hood.castShadow = true;
      u.head.add(hood);
      // 뿔
      for (const s of [1, -1]) {
        const base = new THREE.Group();
        base.position.set(s * 0.17, 0.3, -0.04);
        base.rotation.z = s * -0.45;
        u.head.add(base);
        part(new THREE.CylinderGeometry(0.03, 0.045, 0.5, 8), antlerM, base, 0, 0.25, 0);
        for (const [y, len, a] of [[0.18, 0.22, 0.9], [0.34, 0.18, 0.8], [0.42, 0.16, -0.7]]) {
          const b = part(new THREE.CylinderGeometry(0.02, 0.028, len, 6), antlerM, base, s * Math.sin(a) * len * 0.5, y + Math.cos(Math.abs(a)) * len * 0.5, 0);
          b.rotation.z = -s * a;
        }
        const ear = part(new THREE.SphereGeometry(0.08, 10, 8), fur, u.head, s * 0.3, 0.2, -0.05);
        ear.scale.set(0.5, 1.2, 0.35);
        ear.rotation.z = s * -0.8;
      }
      // 빛나는 빨간 코
      part(new THREE.SphereGeometry(0.075, 14, 12), glow('#ff2a2a', 7), u.head, 0, -0.03, 0.33);
      // 배 무늬, 꼬리
      const belly = part(new THREE.SphereGeometry(0.2, 16, 12), cream, u.body, 0, 1.0, 0.24);
      belly.scale.set(1, 1.3, 0.35);
      part(new THREE.SphereGeometry(0.09, 10, 8), cream, u.body, 0, 0.72, -0.36);
      // 방울 목줄
      const collar = part(new THREE.TorusGeometry(0.17, 0.035, 8, 20), new THREE.MeshStandardMaterial({ color: '#c8102e', roughness: 0.5 }), u.body, 0, 1.27, 0);
      collar.rotation.x = Math.PI / 2;
      const bell = part(new THREE.SphereGeometry(0.065, 14, 10), new THREE.MeshStandardMaterial({ color: '#f2c14e', metalness: 1, roughness: 0.25 }), u.body, 0, 1.19, 0.18);
      u.extra = (dt, p, speed) => {
        bell.position.x = Math.sin(p * 2) * 0.02 * (0.3 + speed);
      };
    },
  },
  // 라비나: 눈의 여왕
  snowqueen: {
    outfit: { body: '#bfe3ff', hat: '#ffffff', legs: '#8fc1ff' },
    dress(elf) {
      const u = elf.userData;
      const hairM = new THREE.MeshStandardMaterial({ color: '#eef3ff', roughness: 0.55 });
      const ice = glow('#9fdcff', 2.2);
      const silver = new THREE.MeshStandardMaterial({ color: '#e6ecf5', metalness: 1, roughness: 0.18 });
      u.hat.visible = false;
      // 긴 은발
      const hair = openShell(0.345, 0.85, hairM);
      hair.position.set(0, 0.03, -0.01);
      u.head.add(hair);
      const back = part(new THREE.CapsuleGeometry(0.2, 0.55, 6, 14), hairM, u.head, 0, -0.38, -0.16);
      back.scale.set(1.25, 1, 0.6);
      // 얼음 왕관
      const crown = new THREE.Group();
      crown.position.set(0, 0.24, -0.02);
      crown.rotation.x = -0.15;
      u.head.add(crown);
      const ring = part(new THREE.TorusGeometry(0.2, 0.022, 8, 28), silver, crown);
      ring.rotation.x = Math.PI / 2;
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        const h = i === 0 ? 0.32 : 0.14 + (i % 2) * 0.08;
        const spike = part(new THREE.ConeGeometry(0.035, h, 6), ice, crown, Math.sin(a) * 0.2, h / 2, Math.cos(a) * 0.2);
        spike.rotation.set(Math.cos(a) * 0.25, 0, -Math.sin(a) * 0.25);
      }
      // 바닥까지 내려오는 드레스
      const skirt = new THREE.LatheGeometry([
        new THREE.Vector2(0.27, 0.0), new THREE.Vector2(0.33, -0.15), new THREE.Vector2(0.45, -0.45),
        new THREE.Vector2(0.58, -0.75), new THREE.Vector2(0.62, -0.8), new THREE.Vector2(0.0, -0.8),
      ], 28);
      const dressM = new THREE.MeshStandardMaterial({ color: '#cbe9ff', roughness: 0.35, metalness: 0.15, emissive: '#5fb6ff', emissiveIntensity: 0.18 });
      part(skirt, dressM, u.body, 0, 0.85, 0);
      // 반투명 망토
      const capeM = new THREE.MeshStandardMaterial({ color: '#a8d8ff', transparent: true, opacity: 0.55, side: THREE.DoubleSide, roughness: 0.2, emissive: '#5fb6ff', emissiveIntensity: 0.3 });
      const cape = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.7, 1.25, 20, 1, true, Math.PI * 0.62, Math.PI * 0.76), capeM);
      cape.position.set(0, 0.68, -0.04);
      u.body.add(cape);
      // 별 지팡이 (오른손)
      const wand = new THREE.Group();
      wand.position.set(0.07, -0.44, 0.02);
      wand.rotation.x = -1.1;
      u.arms[0].add(wand);
      part(new THREE.CylinderGeometry(0.015, 0.02, 0.6, 8), silver, wand, 0, 0.25, 0);
      const star = part(new THREE.OctahedronGeometry(0.08), glow('#e8f6ff', 6), wand, 0, 0.58, 0);
      // 주위를 도는 얼음 결정
      const orbit = new THREE.Group();
      orbit.position.y = 1.2;
      elf.add(orbit);
      const flakes = [];
      for (let i = 0; i < 6; i++) {
        const f = part(new THREE.OctahedronGeometry(0.045), ice, orbit);
        f.userData.a = (i / 6) * Math.PI * 2;
        flakes.push(f);
      }
      let t = 0;
      u.extra = (dt) => {
        t += dt;
        star.rotation.y += dt * 3;
        star.scale.setScalar(1 + Math.sin(t * 6) * 0.2);
        for (const f of flakes) {
          const a = f.userData.a + t * 1.2;
          f.position.set(Math.cos(a) * 0.75, Math.sin(t * 2 + f.userData.a * 2) * 0.35, Math.sin(a) * 0.75);
          f.rotation.y += dt * 4;
        }
      };
    },
  },
};

// 마중배: 똥 코스튬
COSTUMES.poop = {
  outfit: { body: '#7a4a24', hat: '#7a4a24', legs: '#5a3418' },
  dress(elf) {
    const u = elf.userData;
    const poo = new THREE.MeshStandardMaterial({ color: '#7a4a24', roughness: 0.3, metalness: 0.05 });
    const dark = new THREE.MeshStandardMaterial({ color: '#111111', roughness: 0.5 });
    u.hat.visible = false;
    // 머리 위 똬리
    const swirl = new THREE.Group();
    swirl.position.y = 0.2;
    u.head.add(swirl);
    [[0.3, 0.13, 0.0], [0.22, 0.11, 0.17], [0.13, 0.09, 0.31]].forEach(([r, tube, y]) => {
      const t = part(new THREE.TorusGeometry(r, tube, 12, 28), poo, swirl, 0, y, 0);
      t.rotation.x = Math.PI / 2;
    });
    const tip = part(new THREE.ConeGeometry(0.09, 0.22, 12), poo, swirl, 0.03, 0.47, 0);
    tip.rotation.z = -0.5;
    // 허리 똬리
    const belt = part(new THREE.TorusGeometry(0.34, 0.13, 12, 28), poo, u.body, 0, 0.72, 0);
    belt.rotation.x = Math.PI / 2;
    // 휴지 (오른손)
    const roll = new THREE.Group();
    roll.position.set(0.07, -0.5, 0.06);
    u.arms[0].add(roll);
    part(new THREE.CylinderGeometry(0.09, 0.09, 0.16, 16), new THREE.MeshStandardMaterial({ color: '#fafafa', roughness: 0.9 }), roll);
    const sheet = part(new THREE.PlaneGeometry(0.14, 0.35), new THREE.MeshStandardMaterial({ color: '#fafafa', roughness: 0.9, side: THREE.DoubleSide }), roll, 0.09, -0.17, 0);
    sheet.rotation.y = Math.PI / 2;
    // 냄새 줄기
    const stinkM = new THREE.MeshStandardMaterial({ color: '#9be36a', emissive: '#7bd04a', emissiveIntensity: 0.9, transparent: true, opacity: 0.6 });
    const stinks = [];
    for (let i = 0; i < 3; i++) {
      const pts = [];
      for (let k = 0; k <= 12; k++) pts.push(new THREE.Vector3(Math.sin(k * 0.9) * 0.08, k * 0.05, 0));
      const s = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.018, 6), stinkM);
      s.position.set((i - 1) * 0.22, 2.55, -0.05);
      s.userData.phase = i * 2.1;
      elf.add(s);
      stinks.push(s);
    }
    // 파리
    const flies = [];
    const wingM = new THREE.MeshBasicMaterial({ color: '#dfe8ff', transparent: true, opacity: 0.7, side: THREE.DoubleSide });
    for (let i = 0; i < 4; i++) {
      const f = new THREE.Group();
      part(new THREE.SphereGeometry(0.035, 8, 6), dark, f);
      for (const s of [1, -1]) {
        const w = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.035), wingM);
        w.position.set(s * 0.04, 0.02, 0);
        w.userData.side = s;
        f.add(w);
      }
      f.userData = { a: (i / 4) * Math.PI * 2, r: 0.45 + i * 0.08, h: 1.9 + i * 0.15, sp: 2 + i * 0.7 };
      elf.add(f);
      flies.push(f);
    }
    let t = 0;
    u.extra = (dt) => {
      t += dt;
      for (const s of stinks) {
        const k = (t * 0.5 + s.userData.phase) % 1;
        s.position.y = 2.45 + k * 0.5;
        s.material.opacity = 0.6 * Math.sin(k * Math.PI);
        s.rotation.y = Math.sin(t + s.userData.phase) * 0.6;
      }
      for (const f of flies) {
        const d = f.userData;
        const a = d.a + t * d.sp;
        f.position.set(Math.cos(a) * d.r + Math.sin(t * 7 + d.a) * 0.05, d.h + Math.sin(t * 5 + d.a) * 0.12, Math.sin(a) * d.r);
        f.rotation.y = -a;
        for (const w of f.children) if (w.userData.side) w.rotation.y = w.userData.side * Math.sin(t * 60) * 0.8;
      }
    };
  },
};

// 라온: 산타 할아버지
COSTUMES.santa = {
  outfit: { body: '#c8102e', hat: '#c8102e', legs: '#c8102e' },
  dress(elf) {
    const u = elf.userData;
    const red = new THREE.MeshStandardMaterial({ color: '#c8102e', roughness: 0.7 });
    const fur = new THREE.MeshStandardMaterial({ color: '#f7f7f2', roughness: 1 });
    const black = new THREE.MeshStandardMaterial({ color: '#141414', roughness: 0.35 });
    const gold = new THREE.MeshStandardMaterial({ color: '#f2c14e', metalness: 1, roughness: 0.25 });
    // 수염과 콧수염
    const beard = part(new THREE.SphereGeometry(0.27, 18, 14), fur, u.head, 0, -0.2, 0.15);
    beard.scale.set(1.1, 1.05, 0.7);
    for (const s of [1, -1]) {
      const m = part(new THREE.CapsuleGeometry(0.045, 0.12, 4, 8), fur, u.head, s * 0.08, -0.08, 0.3);
      m.rotation.z = s * 1.2;
    }
    // 금테 안경
    for (const s of [1, -1]) part(new THREE.TorusGeometry(0.065, 0.012, 6, 18), gold, u.head, s * 0.11, 0.03, 0.31);
    part(new THREE.CylinderGeometry(0.008, 0.008, 0.08, 6), gold, u.head, 0, 0.04, 0.32).rotation.z = Math.PI / 2;
    // 둥근 배, 벨트, 털 장식
    part(new THREE.SphereGeometry(0.36, 20, 16), red, u.body, 0, 0.98, 0.08);
    const belt = part(new THREE.TorusGeometry(0.36, 0.06, 8, 28), black, u.body, 0, 0.86, 0.05);
    belt.rotation.x = Math.PI / 2;
    const buckle = part(new THREE.BoxGeometry(0.2, 0.15, 0.04), gold, u.body, 0, 0.86, 0.42);
    part(new THREE.BoxGeometry(0.12, 0.08, 0.05), black, buckle, 0, 0, 0.005);
    const hem = part(new THREE.TorusGeometry(0.4, 0.07, 8, 28), fur, u.body, 0, 0.6, 0);
    hem.rotation.x = Math.PI / 2;
    for (let i = 0; i < 2; i++) part(new THREE.SphereGeometry(0.04, 8, 6), fur, u.body, 0, 1.12 + i * 0.13, 0.4 - i * 0.05);
    // 선물 자루
    const sack = part(new THREE.SphereGeometry(0.38, 16, 12), new THREE.MeshStandardMaterial({ color: '#8b5a2b', roughness: 1 }), u.body, 0, 1.05, -0.48);
    sack.scale.set(1, 1.15, 0.8);
    const cols = ['#2d7d46', '#2559c9', '#f2c14e'];
    cols.forEach((c, i) => {
      const g = part(new THREE.BoxGeometry(0.16, 0.16, 0.16), new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 }), u.body, (i - 1) * 0.14, 1.5, -0.5);
      g.rotation.set(0.3 * i, i, 0.2);
    });
    let t = 0;
    u.extra = (dt, p, speed) => {
      t += dt;
      sack.rotation.z = Math.sin(p) * 0.08 * speed;
    };
  },
};

// 시쟁이: 진저브레드 쿠키
COSTUMES.ginger = {
  outfit: { body: '#b5713a', hat: '#b5713a', legs: '#b5713a' },
  dress(elf) {
    const u = elf.userData;
    u.hat.visible = false;
    u.mats.skin.color.set('#c47f45');
    u.mats.cheek.color.set('#ff5a6e');
    const icing = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.4 });
    const zigzag = (w, h, n, y, z, parent) => {
      const pts = [];
      for (let i = 0; i <= n; i++) pts.push(new THREE.Vector3(-w / 2 + (i / n) * w, i % 2 ? h : -h, 0));
      return part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 8, 0.018, 6), icing, parent, 0, y, z);
    };
    // 머리 아이싱 (이마 물결, 정수리 소용돌이)
    zigzag(0.32, 0.025, 8, 0.2, 0.25, u.head).rotation.x = -0.6;
    const curl = part(new THREE.TorusGeometry(0.06, 0.02, 6, 16, Math.PI * 1.6), icing, u.head, 0, 0.33, 0);
    curl.rotation.x = Math.PI / 2;
    // 몸통 아이싱과 젤리 단추
    zigzag(0.5, 0.03, 10, 0.68, 0.33, u.body);
    zigzag(0.34, 0.025, 8, 1.2, 0.2, u.body);
    ['#e8203a', '#2fbf5a', '#e8203a'].forEach((c, i) => {
      const gum = part(new THREE.SphereGeometry(0.055, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: c, roughness: 0.15, metalness: 0.1 }), u.body, 0, 0.95 + i * 0.12, 0.31 - i * 0.03);
      gum.rotation.x = Math.PI / 2;
    });
    // 리본 넥타이
    for (const s of [1, -1]) {
      const b = part(new THREE.ConeGeometry(0.06, 0.12, 4), new THREE.MeshStandardMaterial({ color: '#e8203a', roughness: 0.5 }), u.body, s * 0.06, 1.28, 0.16);
      b.rotation.z = s * Math.PI / 2;
    }
    // 손목·발목 아이싱
    for (const sh of u.arms) zigzag(0.16, 0.015, 6, -0.32, 0.08, sh);
    for (const hip of u.legs) zigzag(0.18, 0.015, 6, -0.38, 0.11, hip);
    // 사탕 지팡이 (오른손)
    const stripe = canvasStripe();
    const cane = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.25, 0), new THREE.Vector3(0, 0.25, 0), new THREE.Vector3(0, 0.42, 0),
      new THREE.Vector3(0.06, 0.52, 0), new THREE.Vector3(0.15, 0.52, 0), new THREE.Vector3(0.2, 0.42, 0),
    ]);
    const caneG = new THREE.Group();
    caneG.position.set(0.07, -0.44, 0.04);
    caneG.rotation.x = -0.4;
    u.arms[0].add(caneG);
    part(new THREE.TubeGeometry(cane, 40, 0.035, 10), new THREE.MeshStandardMaterial({ map: stripe, roughness: 0.25 }), caneG);
  },
};

// 열매: 딸기 요정
COSTUMES.berry = {
  outfit: { body: '#e8323f', hat: '#e8323f', legs: '#fff4f4' },
  dress(elf) {
    const u = elf.userData;
    const red = new THREE.MeshStandardMaterial({ color: '#e8323f', roughness: 0.45 });
    const seedM = new THREE.MeshStandardMaterial({ color: '#ffe066', roughness: 0.4 });
    const leafM = new THREE.MeshStandardMaterial({ color: '#3cb55a', roughness: 0.6, side: THREE.DoubleSide });
    const seedGeo = new THREE.SphereGeometry(0.018, 6, 4);
    u.hat.visible = false;
    // 딸기 후드
    const hood = openShell(0.37, 1.0, red);
    hood.position.set(0, 0.03, -0.02);
    hood.castShadow = true;
    u.head.add(hood);
    for (let i = 0; i < 26; i++) {
      const th = 0.25 + (i % 5) * 0.2;
      const ph = i * 2.4;
      const x = Math.sin(th) * Math.sin(ph), z = Math.sin(th) * Math.cos(ph), y = Math.cos(th);
      if (z > 0.35 && y < 0.75) continue;
      const s = part(seedGeo, seedM, u.head, x * 0.375, y * 0.375 + 0.03, z * 0.375 - 0.02);
      s.scale.set(1, 1.6, 1);
      s.lookAt(x * 2, y * 2, z * 2);
    }
    // 초록 꼭지와 줄기
    const calyx = new THREE.Group();
    calyx.position.set(0, 0.38, -0.03);
    u.head.add(calyx);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const leaf = part(new THREE.SphereGeometry(0.11, 10, 6), leafM, calyx, Math.sin(a) * 0.1, 0, Math.cos(a) * 0.1);
      leaf.scale.set(0.45, 0.12, 1);
      leaf.rotation.y = a;
      leaf.rotation.x = 0.35;
    }
    const stem = part(new THREE.CylinderGeometry(0.018, 0.025, 0.14, 6), leafM, calyx, 0, 0.07, 0);
    stem.rotation.z = 0.3;
    // 몸통 씨앗
    for (let i = 0; i < 22; i++) {
      const yRel = 0.08 + (i % 6) * 0.085;
      const r = 0.4 - yRel * 0.27 + 0.01;
      const a = i * 2.2;
      const s = part(seedGeo, seedM, u.body, Math.sin(a) * r, 0.6 + yRel, Math.cos(a) * r);
      s.scale.set(1, 1.6, 1);
    }
    // 잎사귀 목도리
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const leaf = part(new THREE.SphereGeometry(0.09, 10, 6), leafM, u.body, Math.sin(a) * 0.17, 1.27, Math.cos(a) * 0.17);
      leaf.scale.set(0.5, 0.15, 1);
      leaf.rotation.y = a;
      leaf.rotation.x = -0.5;
    }
    // 딸기 바구니 (오른손)
    const basket = new THREE.Group();
    basket.position.set(0.08, -0.56, 0.05);
    u.arms[0].add(basket);
    const wicker = new THREE.MeshStandardMaterial({ color: '#c9915a', roughness: 0.9, side: THREE.DoubleSide });
    part(new THREE.CylinderGeometry(0.13, 0.1, 0.12, 16, 1, true), wicker, basket);
    part(new THREE.CircleGeometry(0.1, 16), wicker, basket, 0, -0.06, 0).rotation.x = -Math.PI / 2;
    const handle = part(new THREE.TorusGeometry(0.11, 0.012, 6, 16, Math.PI), wicker, basket, 0, 0.06, 0);
    handle.rotation.y = Math.PI / 2;
    for (let i = 0; i < 4; i++) {
      const b = part(new THREE.ConeGeometry(0.045, 0.08, 10), red, basket, Math.cos(i * 1.6) * 0.06, 0.06, Math.sin(i * 1.6) * 0.06);
      b.rotation.x = Math.PI;
    }
    // 떠오르는 하트
    const heartShape = new THREE.Shape();
    heartShape.moveTo(0, -0.05);
    heartShape.bezierCurveTo(-0.1, 0.02, -0.06, 0.09, 0, 0.04);
    heartShape.bezierCurveTo(0.06, 0.09, 0.1, 0.02, 0, -0.05);
    const heartGeo = new THREE.ShapeGeometry(heartShape);
    const hearts = [];
    for (let i = 0; i < 3; i++) {
      const h = new THREE.Mesh(heartGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.7, 1.1), transparent: true, side: THREE.DoubleSide, depthWrite: false }));
      h.userData.phase = i / 3;
      elf.add(h);
      hearts.push(h);
    }
    let t = 0;
    u.extra = (dt) => {
      t += dt;
      calyx.rotation.y = Math.sin(t * 1.5) * 0.15;
      for (const h of hearts) {
        const k = (t * 0.35 + h.userData.phase) % 1;
        h.position.set(Math.sin(k * 8 + h.userData.phase * 6) * 0.25, 2.3 + k * 0.9, 0.1);
        h.scale.setScalar(0.6 + k * 0.8);
        h.material.opacity = Math.sin(k * Math.PI);
        h.rotation.z = Math.sin(t * 3 + h.userData.phase * 5) * 0.3;
      }
    };
  },
};

let _stripe;
function canvasStripe() {
  if (_stripe) return _stripe;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 32;
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 128, 32);
  g.fillStyle = '#e8203a';
  for (let x = -32; x < 160; x += 32) {
    g.beginPath();
    g.moveTo(x, 32);
    g.lineTo(x + 14, 32);
    g.lineTo(x + 30, 0);
    g.lineTo(x + 16, 0);
    g.fill();
  }
  _stripe = new THREE.CanvasTexture(c);
  _stripe.colorSpace = THREE.SRGBColorSpace;
  _stripe.wrapS = _stripe.wrapT = THREE.RepeatWrapping;
  _stripe.repeat.set(6, 1);
  return _stripe;
}

export function makeCostumedElf(name, skin) {
  const c = COSTUMES[name];
  const elf = makeElf(c.outfit, skin);
  c.dress(elf);
  return elf;
}
