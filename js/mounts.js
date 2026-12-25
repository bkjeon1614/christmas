import * as THREE from 'three';
import { makeReindeer } from './world.js';

// 탈것 정의: 속도, 가속(낮을수록 미끄러움), 점프 힘, 앉는 높이
export const MOUNTS = {
  deer: { name: '순록', icon: '🦌', speed: 10, run: 14, accel: 8, jump: 9.5, seat: 1.25, desc: '빠르게 달리고 높이 뛰어요' },
  sled: { name: '눈썰매', icon: '🛷', speed: 13, run: 17, accel: 1.8, jump: 5, seat: -0.2, desc: '제일 빠르지만 미끄러워요' },
  cloud: { name: '구름', icon: '☁️', speed: 9, run: 13, accel: 4, jump: 0, seat: 0.15, fly: true, desc: 'Space(점프)를 누르고 있으면 날아올라요' },
};

function std(color, o = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...o });
}

function buildDeer() {
  const g = new THREE.Group();
  const deer = makeReindeer(false);
  deer.scale.setScalar(1.3);
  // 모델은 +x 를 보므로 +z 를 보게 돌린다
  deer.rotation.y = -Math.PI / 2;
  g.add(deer);
  const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.14, 0.62), std('#c8102e', { roughness: 0.5 }));
  saddle.position.set(0, 1.86, -0.1);
  g.add(saddle);
  const blanket = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.04, 0.8), std('#2d7d46', { roughness: 0.8 }));
  blanket.position.set(0, 1.8, -0.1);
  g.add(blanket);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), std('#f2c14e', { metalness: 1, roughness: 0.25 }));
  bell.position.set(0, 1.75, 0.95);
  g.add(bell);
  const legs = deer.children.filter((c) => c.geometry?.type === 'CylinderGeometry' && c.position.y < 0.6);
  g.traverse((o) => (o.castShadow = true));
  return {
    group: g,
    animate(t, speed) {
      const k = Math.min(1, speed / 10);
      legs.forEach((l, i) => (l.rotation.z = Math.sin(t * 14 + (i % 2 ? Math.PI : 0) + (i > 1 ? 0.6 : 0)) * 0.6 * k));
      deer.position.y = Math.abs(Math.sin(t * 7)) * 0.15 * k;
      deer.rotation.x = Math.sin(t * 7) * 0.05 * k;
      bell.rotation.z = Math.sin(t * 14) * 0.6 * k;
    },
  };
}

function buildSled() {
  const g = new THREE.Group();
  const wood = std('#b8432f', { roughness: 0.45 });
  const gold = std('#f2c14e', { metalness: 1, roughness: 0.25 });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.1, 1.9), wood);
  deck.position.y = 0.38;
  g.add(deck);
  for (const s of [1, -1]) {
    for (const z of [0.6, -0.6]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.28, 6), gold);
      post.position.set(s * 0.38, 0.22, z);
      g.add(post);
    }
    const runner = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 2.1), gold);
    runner.position.set(s * 0.38, 0.06, -0.05);
    g.add(runner);
    const curl = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 6, 16, Math.PI * 1.2), gold);
    curl.rotation.y = Math.PI / 2;
    curl.position.set(s * 0.38, 0.28, 1.0);
    g.add(curl);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 1.5), wood);
    rail.position.set(s * 0.45, 0.55, -0.1);
    g.add(rail);
  }
  const rope = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.02, 6, 20, Math.PI), std('#e8d9b0', { roughness: 0.9 }));
  rope.position.set(0, 0.45, 1.05);
  rope.rotation.x = -0.4;
  g.add(rope);
  g.traverse((o) => (o.castShadow = true));
  return {
    group: g,
    animate(t, speed) {
      g.children[0].rotation.z = Math.sin(t * 9) * 0.015 * Math.min(1, speed / 8);
    },
  };
}

function buildCloud() {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ color: '#f4f8ff', roughness: 0.95, emissive: '#9fc4ff', emissiveIntensity: 0.25 });
  const puffs = [[0, 0.3, 0, 0.6], [0.5, 0.2, 0.15, 0.45], [-0.5, 0.22, 0.1, 0.47], [0.2, 0.18, -0.45, 0.42], [-0.25, 0.2, -0.4, 0.44], [0.1, 0.5, 0.1, 0.4], [0, 0.15, 0.5, 0.38]];
  for (const [x, y, z, r] of puffs) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), m);
    p.position.set(x, y, z);
    p.scale.y = 0.7;
    g.add(p);
  }
  const stars = [];
  const starM = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.6, 1.2) });
  for (let i = 0; i < 5; i++) {
    const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.06), starM);
    s.userData.a = (i / 5) * Math.PI * 2;
    g.add(s);
    stars.push(s);
  }
  g.children.forEach((c) => (c.castShadow = c.material === m));
  return {
    group: g,
    animate(t) {
      g.children[0].position.y = 0.3 + Math.sin(t * 2) * 0.03;
      for (const s of stars) {
        const a = s.userData.a + t * 1.5;
        s.position.set(Math.cos(a) * 0.95, 0.25 + Math.sin(t * 3 + s.userData.a) * 0.15, Math.sin(a) * 0.95);
        s.rotation.y += 0.05;
      }
    },
  };
}

const BUILDERS = { deer: buildDeer, sled: buildSled, cloud: buildCloud };

export function createMount(id) {
  const m = BUILDERS[id]();
  return { id, ...MOUNTS[id], ...m };
}
