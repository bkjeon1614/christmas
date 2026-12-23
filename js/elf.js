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

  root.userData = { body, legs, arms, head, hatTip, pom, mats: m, phase: Math.random() * 10 };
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
}
