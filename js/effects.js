import * as THREE from 'three';
import { dotTexture } from './util.js';
import { makeReindeer } from './world.js';

const TAU = Math.PI * 2;

/* ---------------------------------------------------------------- 파티클 풀 */
// 불꽃놀이·썰매 꼬리·반짝이를 하나의 Points 로 그린다
class Particles {
  constructor(max = 6000) {
    this.max = max;
    this.pos = new Float32Array(max * 3);
    this.col = new Float32Array(max * 3);
    this.vel = new Float32Array(max * 3);
    this.base = new Float32Array(max * 3);
    this.life = new Float32Array(max);
    this.maxLife = new Float32Array(max);
    this.drag = new Float32Array(max);
    this.grav = new Float32Array(max);
    this.next = 0;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    this.points = new THREE.Points(g, new THREE.PointsMaterial({
      size: 0.42, map: dotTexture(), vertexColors: true, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, sizeAttenuation: true,
    }));
    this.points.frustumCulled = false;
  }
  emit(p, v, color, life, { drag = 0.0, grav = 0 } = {}) {
    const i = this.next;
    this.next = (this.next + 1) % this.max;
    this.pos.set([p.x, p.y, p.z], i * 3);
    this.vel.set([v.x, v.y, v.z], i * 3);
    this.base.set([color.r, color.g, color.b], i * 3);
    this.life[i] = life;
    this.maxLife[i] = life;
    this.drag[i] = drag;
    this.grav[i] = grav;
  }
  update(dt, t) {
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) {
        if (this.col[i * 3] !== 0) this.col[i * 3] = this.col[i * 3 + 1] = this.col[i * 3 + 2] = 0;
        continue;
      }
      this.life[i] -= dt;
      const k = i * 3;
      const dr = Math.exp(-this.drag[i] * dt);
      this.vel[k] *= dr;
      this.vel[k + 1] = this.vel[k + 1] * dr - this.grav[i] * dt;
      this.vel[k + 2] *= dr;
      this.pos[k] += this.vel[k] * dt;
      this.pos[k + 1] += this.vel[k + 1] * dt;
      this.pos[k + 2] += this.vel[k + 2] * dt;
      const f = Math.max(0, this.life[i] / this.maxLife[i]);
      const tw = f < 0.35 ? (Math.sin(t * 40 + i) > 0 ? 1 : 0.2) : 1;
      const a = f * f * tw;
      this.col[k] = this.base[k] * a;
      this.col[k + 1] = this.base[k + 1] * a;
      this.col[k + 2] = this.base[k + 2] * a;
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.color.needsUpdate = true;
  }
}

/* ---------------------------------------------------------------- 불꽃놀이 */
const FW_COLORS = [
  [2.0, 0.35, 0.35], [2.0, 1.5, 0.4], [0.4, 1.9, 0.8], [0.5, 1.0, 2.2], [1.8, 0.6, 1.9], [1.8, 1.8, 1.8],
];

export function createEffects(scene, audio) {
  const parts = new Particles(16000);
  scene.add(parts.points);
  const rockets = [];
  // 조명 개수가 바뀌면 셰이더가 다시 컴파일되므로 섬광용 조명 하나를 재사용한다
  const flash = new THREE.PointLight('#ffffff', 0, 140, 1.6);
  flash.userData.t = 9;
  scene.add(flash);
  const tmpV = new THREE.Vector3();
  const tmpC = new THREE.Color();

  function launchFirework(origin, delay = 0) {
    rockets.push({
      p: origin.clone(),
      v: new THREE.Vector3((Math.random() - 0.5) * 4, 24 + Math.random() * 8, (Math.random() - 0.5) * 4),
      fuse: 1.3 + Math.random() * 0.6,
      delay,
      col: FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)],
      col2: FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)],
      type: Math.floor(Math.random() * 4),
      launched: false,
    });
  }

  function burst(r) {
    const n = 260;
    const [cr, cg, cb] = r.col;
    flash.color.setRGB(cr, cg, cb).multiplyScalar(0.3);
    flash.position.copy(r.p);
    flash.userData.t = 0;
    for (let i = 0; i < n; i++) {
      let dir;
      if (r.type === 1) {
        // 고리 모양
        const a = (i / n) * TAU;
        dir = tmpV.set(Math.cos(a), Math.sin(a) * 0.3 + (Math.random() - 0.5) * 0.08, Math.sin(a)).normalize();
      } else if (r.type === 2) {
        // 하트
        const a = (i / n) * TAU;
        const x = 16 * Math.sin(a) ** 3;
        const y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
        dir = tmpV.set(x / 17, y / 17, (Math.random() - 0.5) * 0.1);
      } else {
        const u = Math.random() * 2 - 1;
        const a = Math.random() * TAU;
        const s = Math.sqrt(1 - u * u);
        dir = tmpV.set(s * Math.cos(a), u, s * Math.sin(a));
      }
      const speed = r.type === 2 ? 11 : 12 + Math.random() * 3;
      const c = i % 3 === 0 ? r.col2 : r.col;
      parts.emit(r.p, dir.clone().multiplyScalar(speed), tmpC.setRGB(c[0], c[1], c[2]), 1.8 + Math.random() * 0.9, { drag: 1.6, grav: 3.2 });
    }
    if (r.type === 3) {
      // 반짝이는 버드나무형 2차 불꽃
      for (let i = 0; i < 140; i++) {
        const u = Math.random() * 2 - 1, a = Math.random() * TAU, s = Math.sqrt(1 - u * u);
        parts.emit(r.p, tmpV.set(s * Math.cos(a), u, s * Math.sin(a)).multiplyScalar(6), tmpC.setRGB(1.8, 1.3, 0.5), 3.2, { drag: 1.0, grav: 2.2 });
      }
    }
    audio?.boom(r.p);
  }

  /* ------------------------------------------------ 소원 등 */
  const lanternGeo = new THREE.CylinderGeometry(0.42, 0.3, 0.85, 14, 1, true);
  const lanternMat = new THREE.MeshStandardMaterial({
    color: '#ffb35c', emissive: '#ff8a2a', emissiveIntensity: 3.2, side: THREE.DoubleSide, roughness: 0.6,
  });
  const flameMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 4, 1.5) });
  const lanterns = [];
  function addLantern(pos, rising) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(lanternGeo, lanternMat));
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), flameMat);
    flame.position.y = -0.38;
    g.add(flame);
    g.position.copy(pos);
    scene.add(g);
    lanterns.push({
      g, rising,
      seed: Math.random() * 100,
      drift: new THREE.Vector3((Math.random() - 0.5) * 0.6, 0, (Math.random() - 0.5) * 0.6),
      target: 38 + Math.random() * 34,
    });
    if (lanterns.length > 80) {
      const old = lanterns.shift();
      scene.remove(old.g);
    }
  }

  /* ------------------------------------------------ 산타 썰매 */
  const sleigh = new THREE.Group();
  {
    const red = new THREE.MeshStandardMaterial({ color: '#c41e2e', roughness: 0.35, metalness: 0.25 });
    const gold = new THREE.MeshStandardMaterial({ color: '#e8b64a', metalness: 1, roughness: 0.25 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.0, 1.5), red);
    body.position.y = 0.9;
    sleigh.add(body);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.0, 1.5), red);
    back.position.set(-1.1, 1.6, 0);
    sleigh.add(back);
    const front = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.5, 16, 1, false, 0, Math.PI), red);
    front.rotation.x = Math.PI / 2;
    front.position.set(1.2, 0.9, 0);
    sleigh.add(front);
    for (const z of [0.6, -0.6]) {
      const run = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.06, 6, 30, Math.PI * 0.7), gold);
      run.rotation.z = Math.PI * 1.15;
      run.position.set(0.2, 1.2, z);
      sleigh.add(run);
    }
    // 산타
    const santa = new THREE.Group();
    const coat = new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 12), red);
    coat.scale.set(1, 1.15, 1);
    santa.add(coat);
    const face = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), new THREE.MeshStandardMaterial({ color: '#f1c19a' }));
    face.position.y = 0.85;
    santa.add(face);
    const beard = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), new THREE.MeshStandardMaterial({ color: '#f7f7f2', roughness: 1 }));
    beard.scale.set(1, 1.2, 0.8);
    beard.position.set(0.12, 0.62, 0);
    santa.add(beard);
    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.6, 16), red);
    hat.position.y = 1.25;
    hat.rotation.z = 0.4;
    santa.add(hat);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), beard.material);
    pom.position.set(-0.22, 1.5, 0);
    santa.add(pom);
    santa.position.set(-0.4, 1.9, 0);
    sleigh.add(santa);
    // 선물 자루
    const sack = new THREE.Mesh(new THREE.SphereGeometry(0.6, 14, 10), new THREE.MeshStandardMaterial({ color: '#7a5a3a', roughness: 1 }));
    sack.position.set(-0.9, 1.9, 0.2);
    sleigh.add(sack);
    const team = [[8.4, 0], [5.9, 0.75], [5.9, -0.75], [3.4, 0.75], [3.4, -0.75]];
    team.forEach(([x, z], i) => {
      const d = makeReindeer(i === 0);
      d.scale.setScalar(0.9);
      d.position.set(x, 0.2, z);
      d.userData.phase = i;
      sleigh.add(d);
    });
    sleigh.visible = false;
    sleigh.scale.setScalar(1.3);
    scene.add(sleigh);
  }
  let sleighT = -1;
  const SLEIGH_DUR = 26;

  /* ------------------------------------------------ 포털 */
  const portals = [];

  /* ------------------------------------------------ 편지 */
  const letters = [];
  const envGeo = new THREE.BoxGeometry(0.6, 0.4, 0.04);
  const envMat = new THREE.MeshStandardMaterial({ color: '#fff6e4', emissive: '#ffe2a8', emissiveIntensity: 0.6 });
  function sendLetter(from, to) {
    const m = new THREE.Mesh(envGeo, envMat);
    const seal = new THREE.Mesh(new THREE.CircleGeometry(0.07, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.5, 0.2, 0.2) }));
    seal.position.z = 0.025;
    m.add(seal);
    m.position.copy(from);
    scene.add(m);
    letters.push({ m, from: from.clone(), to: to.clone(), t: 0 });
  }

  return {
    fireworksShow(center) {
      const n = 9;
      for (let i = 0; i < n; i++) {
        const o = center.clone().add(new THREE.Vector3((Math.random() - 0.5) * 30, 0, (Math.random() - 0.5) * 30));
        launchFirework(o, i * 0.55 + Math.random() * 0.3);
      }
    },
    launchLantern(pos) {
      addLantern(pos.clone().add(new THREE.Vector3(0, 2.2, 0)), true);
    },
    restoreLanterns(n) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * TAU, r = 10 + Math.random() * 45;
        addLantern(new THREE.Vector3(Math.cos(a) * r, 36 + Math.random() * 34, Math.sin(a) * r), false);
      }
    },
    callSleigh() {
      if (sleighT >= 0) return false;
      sleighT = 0;
      sleigh.visible = true;
      audio?.sleighBells(SLEIGH_DUR);
      return true;
    },
    sendLetter,
    // 텔레포트 포털: 바닥 고리에서 빛이 소용돌이치며 솟는다
    portal(pos) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.15, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({
        color: new THREE.Color(1.6, 0.9, 3.2), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      }));
      ring.position.copy(pos).setY(pos.y + 0.06);
      scene.add(ring);
      portals.push({ ring, t: 0, pos: pos.clone() });
      for (let i = 0; i < 120; i++) {
        const a = (i / 120) * TAU * 3;
        const r = 1.1;
        const p = pos.clone().add(new THREE.Vector3(Math.cos(a) * r, 0.1 + (i / 120) * 0.4, Math.sin(a) * r));
        const v = new THREE.Vector3(-Math.sin(a) * 2.5, 3 + Math.random() * 3, Math.cos(a) * 2.5);
        const c = i % 3 ? tmpC.setRGB(1.2, 0.7, 2.8) : tmpC.setRGB(0.6, 2.0, 2.8);
        parts.emit(p, v, c, 1.0 + Math.random() * 0.6, { drag: 1.5, grav: -0.5 });
      }
    },
    // 입자 하나하나 직접 방출 (마법 이펙트용). n 개를 같은 속도 주변으로 흩뿌린다
    burst(pos, vel, color, life, drag = 2, grav = 0, n = 1) {
      for (let i = 0; i < n; i++) {
        const v = n > 1 ? tmpV.copy(vel).add(new THREE.Vector3((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6)) : vel;
        parts.emit(pos, v, color, life, { drag, grav });
      }
    },
    sparkle(pos, color, n = 40) {
      for (let i = 0; i < n; i++) {
        const u = Math.random() * 2 - 1, a = Math.random() * TAU, s = Math.sqrt(1 - u * u);
        const sp = 2.5 + Math.random() * 3.5;
        parts.emit(pos, tmpV.set(s * Math.cos(a) * sp, Math.abs(u) * sp + 1.5, s * Math.sin(a) * sp), color, 0.7 + Math.random() * 0.5, { drag: 2.2, grav: 5 });
      }
    },
    update(dt, t) {
      // 로켓
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        if (r.delay > 0) { r.delay -= dt; continue; }
        if (!r.launched) { r.launched = true; audio?.whoosh(); }
        r.v.y -= 9 * dt;
        r.p.addScaledVector(r.v, dt);
        r.fuse -= dt;
        parts.emit(r.p, tmpV.set((Math.random() - 0.5) * 1.5, -2, (Math.random() - 0.5) * 1.5), tmpC.setRGB(2.5, 1.6, 0.7), 0.6, { drag: 2 });
        if (r.fuse <= 0) {
          burst(r);
          rockets.splice(i, 1);
        }
      }
      flash.userData.t += dt;
      flash.intensity = Math.max(0, 1 - flash.userData.t / 0.9) * 700;
      // 소원 등
      for (const l of lanterns) {
        const y = l.g.position.y;
        if (l.rising && y < l.target) {
          l.g.position.y += dt * (1.0 + Math.min(1.5, (y - 2) * 0.05));
        } else {
          l.rising = false;
          l.g.position.y += Math.sin(t * 0.3 + l.seed) * 0.004;
        }
        l.g.position.x += (l.drift.x + Math.sin(t * 0.4 + l.seed) * 0.25) * dt;
        l.g.position.z += (l.drift.z + Math.cos(t * 0.35 + l.seed) * 0.25) * dt;
        l.g.rotation.y += dt * 0.2;
        l.g.children[1].scale.setScalar(0.85 + Math.sin(t * 12 + l.seed) * 0.15);
      }
      // 썰매: 마을 위를 크게 돌며 하늘로 올라간다
      if (sleighT >= 0) {
        sleighT += dt;
        const u = sleighT / SLEIGH_DUR;
        const a = u * TAU * 1.25 - Math.PI / 2;
        const R = 46 - u * 10;
        const y = 16 + Math.sin(u * Math.PI) * 14 + u * 30;
        const p = new THREE.Vector3(Math.cos(a) * R, y, Math.sin(a) * R);
        const ahead = new THREE.Vector3(Math.cos(a + 0.05) * R, y + 0.2, Math.sin(a + 0.05) * R);
        sleigh.position.copy(p);
        sleigh.lookAt(ahead);
        sleigh.rotateY(-Math.PI / 2);
        sleigh.rotation.z += Math.sin(t * 2) * 0.03;
        for (const c of sleigh.children) {
          if (c.userData.phase !== undefined) c.position.y = 0.2 + Math.sin(t * 6 + c.userData.phase) * 0.25;
        }
        const back = p.clone().addScaledVector(ahead.sub(p).normalize(), -2);
        for (let k = 0; k < 10; k++) {
          parts.emit(back, tmpV.set((Math.random() - 0.5) * 1.5, (Math.random() - 0.5) * 1.5 - 1, (Math.random() - 0.5) * 1.5), tmpC.setRGB(3, 2.3, 0.9), 2.4, { drag: 0.6, grav: 0.4 });
        }
        if (u >= 1) { sleighT = -1; sleigh.visible = false; }
      }
      // 편지 비행
      for (let i = letters.length - 1; i >= 0; i--) {
        const L = letters[i];
        L.t += dt / 4;
        const k = Math.min(1, L.t);
        const e = k * k * (3 - 2 * k);
        L.m.position.lerpVectors(L.from, L.to, e);
        L.m.position.y += Math.sin(k * Math.PI) * 8;
        L.m.rotation.set(Math.sin(t * 3) * 0.3, t * 2, Math.cos(t * 2) * 0.2);
        if (Math.random() < 0.6) parts.emit(L.m.position, tmpV.set((Math.random() - 0.5), (Math.random() - 0.5), (Math.random() - 0.5)), tmpC.setRGB(2.4, 2.2, 1.5), 1.2, { drag: 1 });
        if (k >= 1) { scene.remove(L.m); letters.splice(i, 1); }
      }
      for (let i = portals.length - 1; i >= 0; i--) {
        const p = portals[i];
        p.t += dt;
        p.ring.scale.setScalar(1 + Math.sin(Math.min(1, p.t / 0.9) * Math.PI) * 0.6);
        p.ring.rotation.y += dt * 4;
        p.ring.material.opacity = Math.max(0, 1 - p.t / 1.1);
        if (p.t > 1.1) { scene.remove(p.ring); portals.splice(i, 1); }
      }
      parts.update(dt, t);
    },
  };
}
