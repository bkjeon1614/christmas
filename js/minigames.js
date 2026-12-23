import * as THREE from 'three';
import { el, openModal, closeModal, store } from './ui.js';
import { canvasTexture } from './util.js';
import { animateElf } from './elf.js';

const TAU = Math.PI * 2;
const $ = (id) => document.getElementById(id);

export const MINIGAMES = {
  gifts: { title: '🎁 선물 받기', rule: '하늘에서 떨어지는 선물 아래로 달려가 받으세요. 바닥의 동그라미가 떨어질 자리예요. 금 선물 +5, 선물 +1, 석탄 −3. 제한 시간 40초!' },
  duel: { title: '⚔️ 눈싸움 결투', rule: '요정과 1:1 눈싸움! 클릭·탭 또는 F 키로 눈덩이를 던지고, WASD로 옆으로 피하거나 Space로 점프해서 피하세요. 가로등 뒤에 숨을 수도 있어요. 하트 5개를 먼저 다 잃으면 져요. 제한 시간 90초.' },
  snowball: { title: '☃️ 눈덩이 과녁', rule: '화면을 클릭(탭)한 곳으로 눈덩이가 날아가요. 과녁 가운데일수록 점수가 높아요 (3·2·1점). 눈덩이 20개, 제한 시간 45초!' },
};

export function createMinigames({ scene, camera, world, player, cam, effects, audio, setFacing, npcs }) {
  let game = null;
  const hud = $('mgHud');

  /* ------------------------------------------------ 공용 */
  function setHud() {
    if (!game) { hud.hidden = true; return; }
    hud.hidden = false;
    $('mgTitle').textContent = MINIGAMES[game.kind].title;
    const hearts = (n) => '❤'.repeat(Math.max(0, n)) + '♡'.repeat(Math.max(0, 5 - n));
    $('mgScore').textContent = game.kind === 'duel' ? `나 ${hearts(game.hp)}  vs  ${hearts(game.foeHp)} ${game.foe.name}` : `${game.score}점`;
    const extra = game.kind === 'snowball' ? ` · 눈덩이 ${game.balls}` : '';
    $('mgTime').textContent = game.count > 0 ? '' : `${Math.ceil(game.time)}초${extra}`;
    $('mgCount').textContent = game.count > 0 ? (game.count > 1 ? String(Math.floor(game.count)) : '시작!') : '';
    $('mgCount').hidden = game.count <= 0;
  }
  $('mgQuit').addEventListener('click', () => finish(true));

  function blocked(x, z, pad) {
    if (Math.hypot(x, z) > 29) return true;
    return world.colliders.some((c) => Math.hypot(x - c.x, z - c.z) < c.r + pad);
  }

  function intro(kind) {
    if (kind === 'duel') return duelIntro();
    const best = store.get(`best.${kind}`, 0);
    const go = el('button', { class: 'btn-primary', type: 'button', text: '시작하기' });
    go.addEventListener('click', () => { closeModal(); start(kind); });
    openModal(
      el('h2', { text: MINIGAMES[kind].title }),
      el('p', { class: 'lead', text: MINIGAMES[kind].rule }),
      el('p', { class: 'lead', text: best ? `🏆 내 최고 기록: ${best}점` : '🏆 아직 기록이 없어요' }),
      el('div', { class: 'row end' }, go),
    );
  }

  function start(kind, opt) {
    game = { kind, score: 0, time: kind === 'gifts' ? 40 : kind === 'duel' ? 90 : 45, count: 3.99, items: [], spawn: 0, balls: 20 };
    if (kind === 'gifts') startGifts();
    else if (kind === 'duel') startDuel(opt);
    else startSnowball();
    setHud();
  }

  function finish(quit = false) {
    if (!game) return;
    const g = game;
    cleanup(g);
    game = null;
    setHud();
    if (quit) return;
    if (g.kind === 'duel') return duelResult(g);
    const key = `best.${g.kind}`;
    const best = store.get(key, 0);
    const record = g.score > best;
    if (record) store.set(key, g.score);
    audio.chime();
    const again = el('button', { class: 'btn-primary', type: 'button', text: '다시 하기' });
    again.addEventListener('click', () => { closeModal(); start(g.kind); });
    const close = el('button', { class: 'btn-ghost', type: 'button', text: '닫기' });
    close.addEventListener('click', closeModal);
    openModal(
      el('h2', { text: record ? '🏆 최고 기록 달성!' : '게임 끝!' }),
      el('p', { class: 'mg-score', text: `${g.score}점` }),
      el('p', { class: 'lead', style: 'text-align:center', text: record ? `이전 최고 기록 ${best}점을 넘었어요!` : `최고 기록 ${Math.max(best, g.score)}점` }),
      el('div', { class: 'row end' }, close, again),
    );
    if (record) effects.fireworksShow(new THREE.Vector3(player.pos.x, 0, player.pos.z));
  }

  function cleanup(g) {
    for (const it of g.items) {
      scene.remove(it.mesh);
      if (it.marker) scene.remove(it.marker);
    }
    for (const t of g.targets || []) scene.remove(t.g);
    for (const b of g.snowballs || []) scene.remove(b.mesh);
    for (const b of g.shots || []) scene.remove(b.mesh);
    if (g.foe) {
      g.foe.npc.dueling = false;
      g.foe.npc.wait = 1.5;
    }
  }

  /* ------------------------------------------------ 눈싸움 결투 */
  // 요정별 실력: 이동 속도, 던지는 간격(초), 조준 오차(m), 피하기 확률
  const FOES = {
    라온: { speed: 3.0, cd: 1.6, err: 1.1, dodge: 0.15, stars: 1 },
    열매: { speed: 3.4, cd: 1.5, err: 1.0, dodge: 0.25, stars: 1 },
    마중배: { speed: 3.6, cd: 1.35, err: 0.85, dodge: 0.3, stars: 2 },
    시쟁이: { speed: 3.8, cd: 1.25, err: 0.8, dodge: 0.35, stars: 2 },
    봉구리: { speed: 4.4, cd: 1.15, err: 0.65, dodge: 0.45, stars: 3 },
    라비나: { speed: 4.6, cd: 0.95, err: 0.45, dodge: 0.55, stars: 3 },
  };
  const DEFAULT_FOE = { speed: 3.5, cd: 1.3, err: 0.8, dodge: 0.3, stars: 2 };
  const ARENA = new THREE.Vector3(0, 0, -11.5);
  const ARENA_R = 6.3;
  const G = 9.8;
  const shotGeo = new THREE.SphereGeometry(0.17, 14, 10);
  const shotMat = new THREE.MeshStandardMaterial({ color: '#f4f8ff', roughness: 0.9, emissive: '#bcd6ff', emissiveIntensity: 0.25 });

  function duelIntro() {
    const list = el('div', { class: 'duel-list' });
    npcs.forEach((n, i) => {
      const f = FOES[n.name] || DEFAULT_FOE;
      const wins = store.get(`duelWins.${n.name}`, 0);
      const b = el('button', { type: 'button', class: 'duel-foe' },
        el('b', { text: n.name }),
        el('span', { class: 'stars', text: '★'.repeat(f.stars) + '☆'.repeat(3 - f.stars) }),
        el('small', { text: wins ? `${wins}승` : '' }));
      b.addEventListener('click', () => { closeModal(); start('duel', i); });
      list.append(b);
    });
    openModal(
      el('h2', { text: MINIGAMES.duel.title }),
      el('p', { class: 'lead', text: MINIGAMES.duel.rule }),
      el('p', { class: 'lead', style: 'margin-bottom:8px', text: '누구와 겨룰까요?' }),
      list,
    );
  }

  function startDuel(i) {
    const npc = npcs[i];
    npc.dueling = true;
    game.foe = { npc, name: npc.name, elf: npc.elf, stat: FOES[npc.name] || DEFAULT_FOE, vel: new THREE.Vector3(), strafe: 1, strafeT: 1 };
    game.hp = 5;
    game.foeHp = 5;
    game.cd = 0;
    game.foeCd = 1.5;
    game.shots = [];
    player.pos.set(ARENA.x - 4, 0, ARENA.z);
    npc.elf.position.set(ARENA.x + 4, 0, ARENA.z);
    cam.pitch = 0.22;
    cam.dist = 7.5;
    game.update = updateDuel;
  }

  function launch(from, to, owner) {
    const T = Math.max(0.4, from.distanceTo(to) / 14);
    const v = to.clone().sub(from).divideScalar(T);
    v.y += 0.5 * G * T;
    const mesh = new THREE.Mesh(shotGeo, shotMat);
    mesh.castShadow = true;
    mesh.position.copy(from);
    scene.add(mesh);
    game.shots.push({ mesh, v, owner, dodgeChecked: false });
    audio.whoosh();
  }

  function keepInArena(p, r = ARENA_R) {
    const dx = p.x - ARENA.x, dz = p.z - ARENA.z;
    const d = Math.hypot(dx, dz);
    if (d > r) { p.x = ARENA.x + (dx / d) * r; p.z = ARENA.z + (dz / d) * r; }
    for (const c of world.colliders) {
      const ex = p.x - c.x, ez = p.z - c.z;
      const min = c.r + 0.4;
      const dd = Math.hypot(ex, ez);
      if (dd < min && dd > 1e-6) { p.x = c.x + (ex / dd) * min; p.z = c.z + (ez / dd) * min; }
    }
  }

  function playerThrow() {
    if (!game || game.kind !== 'duel' || game.count > 0 || game.cd > 0) return;
    const f = game.foe.elf.position;
    launch(player.pos.clone().setY(player.pos.y + 1.6), new THREE.Vector3(f.x, 1.1, f.z), 'me');
    game.cd = 0.55;
  }

  function updateDuel(dt) {
    const foe = game.foe;
    const fp = foe.elf.position;
    const s = foe.stat;
    // 카메라와 내 요정은 상대를 바라본다
    const dx = fp.x - player.pos.x, dz = fp.z - player.pos.z;
    let dy = Math.atan2(-dx, -dz) - cam.yaw;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    cam.yaw += dy * (1 - Math.exp(-dt * 5));
    if (Math.hypot(player.vel.x, player.vel.z) < 0.5) setFacing(Math.atan2(dx, dz));
    keepInArena(player.pos);
    game.cd -= dt;

    // 상대 요정 움직임: 옆으로 돌며 거리 유지, 가끔 방향 전환
    const to = player.pos.clone().sub(fp).setY(0);
    const dist = to.length();
    to.normalize();
    const tangent = new THREE.Vector3(-to.z, 0, to.x).multiplyScalar(foe.strafe);
    const radial = dist < 5 ? -1 : dist > 9 ? 1 : 0;
    foe.strafeT -= dt;
    if (foe.strafeT <= 0) {
      foe.strafe = Math.random() < 0.5 ? -1 : 1;
      foe.strafeT = 0.6 + Math.random() * 1.4;
    }
    const want = tangent.multiplyScalar(s.speed).addScaledVector(to, radial * s.speed * 0.6);
    foe.vel.lerp(want, 1 - Math.exp(-dt * 6));
    fp.addScaledVector(foe.vel, dt);
    keepInArena(fp);
    foe.elf.rotation.y = Math.atan2(player.pos.x - fp.x, player.pos.z - fp.z);
    animateElf(foe.elf, dt, Math.min(1, foe.vel.length() / 5));

    foe.npc.wait = 1;
    game.foeCd -= dt;
    if (game.foeCd <= 0) {
      const from = fp.clone().setY(1.6);
      const T = Math.max(0.4, from.distanceTo(player.pos) / 14);
      const aim = player.pos.clone().addScaledVector(player.vel, T * 0.7);
      aim.x += (Math.random() - 0.5) * 2 * s.err;
      aim.z += (Math.random() - 0.5) * 2 * s.err;
      aim.y = 1.1;
      launch(from, aim, 'foe');
      game.foeCd = s.cd * (0.8 + Math.random() * 0.5);
    }

    // 눈덩이 비행과 명중 판정
    for (let i = game.shots.length - 1; i >= 0; i--) {
      const b = game.shots[i];
      b.v.y -= G * dt;
      b.mesh.position.addScaledVector(b.v, dt);
      const p = b.mesh.position;
      const target = b.owner === 'me' ? fp : player.pos;
      const hx = p.x - target.x, hz = p.z - target.z;
      if (b.owner === 'me' && !b.dodgeChecked && Math.hypot(hx, hz) < 4) {
        b.dodgeChecked = true;
        if (Math.random() < s.dodge) { foe.strafe *= -1; foe.strafeT = 0.8; foe.vel.multiplyScalar(-1); }
      }
      let remove = false;
      if (Math.hypot(hx, hz) < 0.55 && p.y > target.y + 0.1 && p.y < target.y + 2.1) {
        if (b.owner === 'me') game.foeHp--;
        else game.hp--;
        effects.sparkle(p, b.owner === 'me' ? new THREE.Color(2.4, 1.8, 0.6) : new THREE.Color(2.2, 0.5, 0.5), 40);
        audio.blip(b.owner === 'me' ? 'great' : 'bad');
        const push = b.v.clone().setY(0).normalize().multiplyScalar(0.6);
        target.add(push);
        remove = true;
      } else if (p.y < 0.05) {
        effects.sparkle(p.setY(0.1), new THREE.Color(0.9, 0.95, 1.1), 12);
        remove = true;
      }
      if (remove) {
        scene.remove(b.mesh);
        game.shots.splice(i, 1);
      }
    }
    if (game.hp <= 0 || game.foeHp <= 0) game.time = 0;
  }

  function duelResult(g) {
    const win = g.foeHp < g.hp;
    const draw = g.foeHp === g.hp;
    const name = g.foe.name;
    if (win) store.set(`duelWins.${name}`, store.get(`duelWins.${name}`, 0) + 1);
    audio.chime();
    const idx = npcs.indexOf(g.foe.npc);
    const again = el('button', { class: 'btn-primary', type: 'button', text: '다시 겨루기' });
    again.addEventListener('click', () => { closeModal(); start('duel', idx); });
    const other = el('button', { class: 'btn-ghost', type: 'button', text: '다른 상대' });
    other.addEventListener('click', duelIntro);
    openModal(
      el('h2', { text: win ? `🏆 ${name}에게 이겼어요!` : draw ? '🤝 무승부!' : `😵 ${name}에게 졌어요` }),
      el('p', { class: 'mg-score', text: `${g.hp} : ${g.foeHp}` }),
      el('p', { class: 'lead', style: 'text-align:center', text: `${name} 상대 ${store.get(`duelWins.${name}`, 0)}승` }),
      el('div', { class: 'row end' }, other, again),
    );
    if (win) effects.fireworksShow(new THREE.Vector3(player.pos.x, 0, player.pos.z));
  }

  /* ------------------------------------------------ 선물 받기 */
  const GIFT_COLORS = ['#c8102e', '#2d7d46', '#2559c9', '#9b2fae', '#f2f2f2'];
  const giftGeo = new THREE.BoxGeometry(0.7, 0.6, 0.7);
  const ribbonGeo = new THREE.BoxGeometry(0.72, 0.62, 0.14);
  const ribbonMat = new THREE.MeshStandardMaterial({ color: '#ffd36b', metalness: 0.5, roughness: 0.35 });
  const giftMats = GIFT_COLORS.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 }));
  const goldMat = new THREE.MeshStandardMaterial({ color: '#ffd36b', emissive: '#ffb21e', emissiveIntensity: 1.6, metalness: 0.8, roughness: 0.25 });
  const coalMat = new THREE.MeshStandardMaterial({ color: '#1c1c22', roughness: 0.9 });
  const coalGeo = new THREE.DodecahedronGeometry(0.4, 0);
  const markerGeo = new THREE.RingGeometry(0.75, 1.0, 32).rotateX(-Math.PI / 2);

  function makeItem(type) {
    let mesh;
    if (type === 'coal') {
      mesh = new THREE.Mesh(coalGeo, coalMat);
    } else {
      mesh = new THREE.Group();
      mesh.add(new THREE.Mesh(giftGeo, type === 'gold' ? goldMat : giftMats[Math.floor(Math.random() * giftMats.length)]));
      const r1 = new THREE.Mesh(ribbonGeo, type === 'gold' ? giftMats[0] : ribbonMat);
      const r2 = r1.clone();
      r2.rotation.y = Math.PI / 2;
      mesh.add(r1, r2);
    }
    mesh.traverse((o) => (o.castShadow = true));
    const color = type === 'coal' ? '#ff4a4a' : type === 'gold' ? '#ffd36b' : '#ffffff';
    const marker = new THREE.Mesh(markerGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.2, depthWrite: false }));
    return { mesh, marker };
  }

  function startGifts() {
    game.update = updateGifts;
  }

  function spawnGift() {
    let x, z, tries = 0;
    do {
      const a = Math.random() * TAU;
      const r = 1.5 + Math.random() * 5.5;
      x = player.pos.x + Math.cos(a) * r;
      z = player.pos.z + Math.sin(a) * r;
    } while (blocked(x, z, 0.9) && ++tries < 12);
    if (tries >= 12) return;
    const roll = Math.random();
    const type = roll < 0.1 ? 'gold' : roll < 0.32 ? 'coal' : 'gift';
    const { mesh, marker } = makeItem(type);
    const y = 13;
    mesh.position.set(x, y, z);
    marker.position.set(x, 0.05, z);
    scene.add(mesh, marker);
    game.items.push({ type, mesh, marker, x, z, y, vy: -(4.2 + Math.random() * 1.2 + (40 - game.time) * 0.06), spin: (Math.random() - 0.5) * 4 });
  }

  function updateGifts(dt) {
    game.spawn -= dt;
    if (game.spawn <= 0) {
      spawnGift();
      game.spawn = 0.95 - (40 - game.time) * 0.012;
    }
    for (let i = game.items.length - 1; i >= 0; i--) {
      const it = game.items[i];
      it.y += it.vy * dt;
      it.mesh.position.y = it.y;
      it.mesh.rotation.y += it.spin * dt;
      it.marker.material.opacity = 0.2 + 0.7 * (1 - it.y / 13);
      const d = Math.hypot(player.pos.x - it.x, player.pos.z - it.z);
      let done = false;
      if (it.y < 2.3 && it.y > 0.3 && d < 1.25) {
        const pts = it.type === 'gold' ? 5 : it.type === 'coal' ? -3 : 1;
        game.score = Math.max(0, game.score + pts);
        const c = it.type === 'coal' ? new THREE.Color(0.6, 0.6, 0.6) : it.type === 'gold' ? new THREE.Color(2.4, 1.8, 0.6) : new THREE.Color(1.8, 1.8, 2.0);
        effects.sparkle(it.mesh.position, c, it.type === 'gold' ? 80 : 36);
        audio.blip(pts > 0 ? (pts > 1 ? 'great' : 'good') : 'bad');
        done = true;
      } else if (it.y <= 0.3) {
        effects.sparkle(new THREE.Vector3(it.x, 0.3, it.z), new THREE.Color(0.9, 0.95, 1.1), 14);
        done = true;
      }
      if (done) {
        scene.remove(it.mesh, it.marker);
        game.items.splice(i, 1);
      }
    }
  }

  /* ------------------------------------------------ 눈덩이 과녁 */
  const boardTex = canvasTexture(256, 256, (g) => {
    const rings = ['#c8102e', '#f6efe2', '#c8102e', '#f6efe2', '#ffd36b'];
    rings.forEach((c, i) => {
      g.fillStyle = c;
      g.beginPath();
      g.arc(128, 128, 126 - i * 25, 0, TAU);
      g.fill();
    });
  });
  const boardMat = new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.6 });
  const postMat = new THREE.MeshStandardMaterial({ color: '#5a361f', roughness: 0.8 });
  const snowMat = new THREE.MeshStandardMaterial({ color: '#f4f8ff', roughness: 0.9 });
  const ballGeo = new THREE.SphereGeometry(0.16, 14, 10);
  const BOARD_R = 0.8;
  const raycaster = new THREE.Raycaster();

  function startSnowball() {
    const station = world.hotspots.find((h) => h.id === 'snowball').pos;
    const out = station.clone().setY(0).normalize();
    game.station = station.clone().addScaledVector(out, 1.6);
    game.out = out;
    game.side = new THREE.Vector3(-out.z, 0, out.x);
    player.pos.copy(game.station);
    cam.yaw = Math.atan2(-out.x, -out.z);
    cam.pitch = 0.18;
    cam.dist = 6;
    setFacing(Math.atan2(out.x, out.z));
    game.targets = [];
    game.snowballs = [];
    for (let i = 0; i < 5; i++) game.targets.push(makeTarget(i));
    game.update = updateSnowball;
  }

  function placeTarget(t) {
    let p, tries = 0;
    do {
      p = game.station.clone()
        .addScaledVector(game.out, 6 + Math.random() * 9)
        .addScaledVector(game.side, (Math.random() - 0.5) * 12);
    } while (blocked(p.x, p.z, 1.2) && ++tries < 20);
    t.base.copy(p);
    t.height = 1.2 + Math.random() * 1.4;
    t.moving = Math.random() < 0.45;
    t.amp = 1 + Math.random() * 2;
    t.speed = 0.8 + Math.random() * 1.2;
    t.phase = Math.random() * TAU;
    t.alive = true;
    t.respawn = 0;
    t.g.visible = true;
    t.g.scale.setScalar(0.01);
  }

  function makeTarget() {
    const g = new THREE.Group();
    const board = new THREE.Mesh(new THREE.CircleGeometry(BOARD_R, 40), boardMat);
    board.position.z = 0.06;
    const back = new THREE.Mesh(new THREE.CylinderGeometry(BOARD_R + 0.05, BOARD_R + 0.05, 0.1, 40), postMat);
    back.rotation.x = Math.PI / 2;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1, 8), postMat);
    post.name = 'post';
    g.add(board, back, post);
    g.traverse((o) => (o.castShadow = true));
    scene.add(g);
    const t = { g, board, post, base: new THREE.Vector3() };
    placeTarget(t);
    return t;
  }

  function targetPos(t, time) {
    const p = t.base.clone();
    if (t.moving) p.addScaledVector(game.side, Math.sin(time * t.speed + t.phase) * t.amp);
    p.y = t.height;
    return p;
  }

  function updateSnowball(dt, time) {
    for (const t of game.targets) {
      if (!t.alive) {
        t.respawn -= dt;
        if (t.respawn <= 0) placeTarget(t);
        continue;
      }
      const p = targetPos(t, time);
      t.g.position.copy(p);
      t.g.lookAt(game.station.x, p.y, game.station.z);
      const post = t.post;
      post.scale.y = p.y;
      post.position.set(0, -p.y / 2, 0);
      t.g.scale.setScalar(Math.min(1, t.g.scale.x + dt * 4));
    }
    for (let i = game.snowballs.length - 1; i >= 0; i--) {
      const b = game.snowballs[i];
      b.t += dt / b.dur;
      const k = Math.min(1, b.t);
      b.mesh.position.lerpVectors(b.from, b.to, k);
      b.mesh.position.y += Math.sin(k * Math.PI) * b.arc;
      if (k >= 1) {
        scene.remove(b.mesh);
        game.snowballs.splice(i, 1);
        hitCheck(b, time);
      }
    }
    if (game.balls <= 0 && game.snowballs.length === 0) game.time = 0;
  }

  function hitCheck(b, time) {
    effects.sparkle(b.to, new THREE.Color(1.6, 1.7, 1.9), 22);
    for (const t of game.targets) {
      if (!t.alive) continue;
      const c = targetPos(t, time);
      const n = game.station.clone().setY(c.y).sub(c).normalize();
      const off = b.to.clone().sub(c);
      const depth = Math.abs(off.dot(n));
      const r = off.addScaledVector(n, -off.dot(n)).length();
      if (depth < 0.6 && r < BOARD_R) {
        const pts = r < BOARD_R * 0.25 ? 3 : r < BOARD_R * 0.6 ? 2 : 1;
        game.score += pts;
        t.alive = false;
        t.respawn = 1.0;
        t.g.visible = false;
        effects.sparkle(c, pts === 3 ? new THREE.Color(2.4, 1.8, 0.6) : new THREE.Color(2.2, 0.6, 0.6), 30 + pts * 20);
        audio.blip(pts === 3 ? 'great' : 'good');
        return;
      }
    }
    audio.blip('miss');
  }

  function throwAt(clientX, clientY) {
    if (game.count > 0 || game.balls <= 0) return;
    const ndc = new THREE.Vector2((clientX / innerWidth) * 2 - 1, -(clientY / innerHeight) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const boards = game.targets.filter((t) => t.alive).map((t) => t.board);
    const hit = raycaster.intersectObjects(boards, false)[0];
    let to;
    if (hit) to = hit.point.clone();
    else {
      const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      to = raycaster.ray.intersectPlane(ground, new THREE.Vector3());
      if (!to || to.distanceTo(player.pos) > 30) to = raycaster.ray.at(20, new THREE.Vector3());
    }
    const from = player.pos.clone().add(new THREE.Vector3(0, 1.6, 0));
    const dist = from.distanceTo(to);
    const mesh = new THREE.Mesh(ballGeo, snowMat);
    mesh.castShadow = true;
    mesh.position.copy(from);
    scene.add(mesh);
    game.snowballs.push({ mesh, from, to, t: 0, dur: Math.max(0.25, dist / 20), arc: Math.min(2.5, dist * 0.12) });
    game.balls--;
    setFacing(Math.atan2(to.x - player.pos.x, to.z - player.pos.z));
    audio.whoosh();
  }

  /* ------------------------------------------------ 루프 */
  return {
    get active() { return !!game; },
    // ?debug 테스트용: 살아 있는 과녁의 화면 좌표
    debugTargets() {
      return (game?.targets || []).filter((t) => t.alive).map((t) => {
        const v = t.g.position.clone().project(camera);
        return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight];
      });
    },
    get locksMovement() { return game?.kind === 'snowball'; },
    intro,
    quit: () => finish(true),
    tap(x, y) {
      if (game?.kind === 'snowball') throwAt(x, y);
      else if (game?.kind === 'duel') playerThrow();
    },
    update(dt, t) {
      if (!game) return;
      if (game.count > 0) {
        const before = Math.ceil(game.count);
        game.count -= dt;
        if (Math.ceil(game.count) !== before && game.count > 0) audio.blip('tick');
        if (game.kind === 'snowball') updateSnowball(dt, t);
        setHud();
        return;
      }
      game.time -= dt;
      game.update(dt, t);
      setHud();
      if (game.time <= 0) finish();
    },
  };
}
