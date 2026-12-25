import * as THREE from 'three';
import { el, openModal, closeModal, store } from './ui.js';
import { canvasTexture } from './util.js';
import { animateElf } from './elf.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TAU = Math.PI * 2;
const $ = (id) => document.getElementById(id);

export const MINIGAMES = {
  gifts: { title: '🎁 선물 받기', rule: '하늘에서 떨어지는 선물 아래로 달려가 받으세요. 바닥의 동그라미가 떨어질 자리예요. 금 선물 +5, 선물 +1, 석탄 −3. 제한 시간 40초!' },
  boss: { title: '👹 트리 마왕', rule: '구슬을 깨우면 트리가 마왕으로 변해요! 클릭·탭·F 로 눈덩이를 던지고, 1·2·3 마법(얼음 창·별빛 폭발·눈꽃 방패)으로 싸우세요. 날아오는 불덩이와 바닥의 붉은 원(불씨 비)을 피하세요. 하트 5개, 제한 시간 2분.' },
  duel: { title: '⚔️ 눈싸움 결투', rule: '요정과 1:1 눈싸움! 클릭·탭 또는 F 키로 눈덩이를 던지고, WASD로 옆으로 피하거나 Space로 점프해서 피하세요. 가로등 뒤에 숨을 수도 있어요. 하트 5개를 먼저 다 잃으면 져요. 제한 시간 90초.' },
  snowball: { title: '☃️ 눈덩이 과녁', rule: '화면을 클릭(탭)한 곳으로 눈덩이가 날아가요. 과녁 가운데일수록 점수가 높아요 (3·2·1점). 눈덩이 20개, 제한 시간 45초!' },
};

export function createMinigames({ scene, camera, world, player, cam, effects, audio, setFacing, npcs, fx }) {
  let game = null;
  const hud = $('mgHud');

  /* ------------------------------------------------ 공용 */
  function setHud() {
    if (!game) { hud.hidden = true; return; }
    hud.hidden = false;
    $('mgTitle').textContent = MINIGAMES[game.kind].title;
    const hearts = (n) => '❤'.repeat(Math.max(0, n)) + '♡'.repeat(Math.max(0, 5 - n));
    if (game.kind === 'boss') {
      const filled = Math.ceil((game.bossHp / BOSS_HP) * 10);
      $('mgScore').textContent = `나 ${hearts(game.hp)}  ·  마왕 ${'■'.repeat(Math.max(0, filled))}${'□'.repeat(10 - Math.max(0, filled))}`;
      $('mgTime').textContent = game.phase === 'fight' ? `${Math.ceil(game.fightTime)}초` : '';
      $('mgCount').textContent = game.phase === 'count' ? (game.phaseT < 2 ? String(3 - Math.floor(game.phaseT * 1.5)) : '싸워라!') : game.phase === 'rise' && game.phaseT > 2.5 ? '마왕이 깨어났다!' : '';
      $('mgCount').hidden = !$('mgCount').textContent;
      return;
    }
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
    if (kind === 'boss') return bossIntro();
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
    else if (kind === 'boss') startBoss();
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
    if (g.kind === 'boss') return bossResult(g);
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
    for (const f of g.fireballs || []) scene.remove(f.mesh);
    for (const m of g.markers || []) scene.remove(m.mesh);
    if (g.kind === 'boss') {
      world.setDemon(0);
      world.panic = false;
      cam.lookUp = 0;
      cam.pitch = 0.3;
      audio.duck(false);
    }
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
    // 바보 외치기에 웃느라 잠깐 멈춘다
    foe.stun = Math.max(0, (foe.stun || 0) - dt);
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
    const want = tangent.multiplyScalar(foe.stun > 0 ? 0 : s.speed).addScaledVector(to, radial * s.speed * 0.6);
    foe.vel.lerp(want, 1 - Math.exp(-dt * 6));
    fp.addScaledVector(foe.vel, dt);
    keepInArena(fp);
    foe.elf.rotation.y = Math.atan2(player.pos.x - fp.x, player.pos.z - fp.z);
    animateElf(foe.elf, dt, Math.min(1, foe.vel.length() / 5));

    foe.npc.wait = 1;
    game.foeCd -= dt;
    if (game.foeCd <= 0 && !(foe.stun > 0)) {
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
        else if (!hurtPlayer(p)) { scene.remove(b.mesh); game.shots.splice(i, 1); continue; }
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

  /* ------------------------------------------------ 마법 */
  // 어디서나 쓸 수 있고, 결투·보스전에서는 실제로 피해를 준다
  const SPELLS = [
    { id: 'ice', name: '얼음 창', icon: '❄️', cd: 3 },
    { id: 'star', name: '별빛 폭발', icon: '⭐', cd: 10 },
    { id: 'shield', name: '눈꽃 방패', icon: '🛡️', cd: 12 },
    { id: 'fire', name: '화염구', icon: '🔥', cd: 6 },
    { id: 'bolt', name: '천둥 번개', icon: '⚡', cd: 9 },
    { id: 'meteor', name: '별똥별 비', icon: '☄️', cd: 15 },
    { id: 'babo', name: '우진이 바보', icon: '📢', cd: 3 },
  ];
  const spellCd = [0, 0, 0, 0, 0, 0, 0];
  const spells = [];
  let shieldT = 0;
  const iceGeo = new THREE.ConeGeometry(0.14, 1.1, 8).rotateX(Math.PI / 2);
  const iceMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 2.6, 4.0) });
  const shield = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.35, 2),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 0.8, 1.4), transparent: true, opacity: 0.28, wireframe: false, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  const shieldWire = new THREE.Mesh(shield.geometry, new THREE.MeshBasicMaterial({ color: new THREE.Color(0.8, 1.8, 3), wireframe: true, transparent: true, opacity: 0.5, depthWrite: false }));
  shield.add(shieldWire);
  shield.visible = false;
  scene.add(shield);
  const ringGeo = new THREE.RingGeometry(0.85, 1, 48).rotateX(-Math.PI / 2);

  function currentTarget() {
    if (game?.kind === 'duel' && game.count <= 0) {
      const p = game.foe.elf.position;
      return { pos: new THREE.Vector3(p.x, 1.1, p.z), kind: 'duel' };
    }
    if (game?.kind === 'boss' && game.phase === 'fight') return { pos: new THREE.Vector3(0, 10, 0), kind: 'boss' };
    return null;
  }

  function cast(i) {
    if (spellCd[i] > 0) return false;
    const sp = SPELLS[i];
    spellCd[i] = sp.cd;
    const target = currentTarget();
    const origin = player.pos.clone().setY(player.pos.y + 1.5);
    if (sp.id === 'ice') {
      let dir;
      if (target) dir = target.pos.clone().sub(origin).normalize();
      else dir = new THREE.Vector3(Math.sin(player.facing), 0.05, Math.cos(player.facing)).normalize();
      setFacing(Math.atan2(dir.x, dir.z));
      const mesh = new THREE.Mesh(iceGeo, iceMat);
      mesh.position.copy(origin);
      mesh.lookAt(origin.clone().add(dir));
      scene.add(mesh);
      spells.push({ mesh, v: dir.multiplyScalar(30), life: 1.6 });
      audio.blip('great');
      audio.whoosh();
    } else if (sp.id === 'star') {
      const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.3, 0.8), transparent: true, depthWrite: false, side: THREE.DoubleSide }));
      ring.position.copy(player.pos).setY(player.pos.y + 0.2);
      scene.add(ring);
      spells.push({ ring, t: 0 });
      for (let k = 0; k < 6; k++) effects.sparkle(origin.clone().add(new THREE.Vector3((Math.random() - 0.5) * 3, Math.random() * 2, (Math.random() - 0.5) * 3)), new THREE.Color(3, 2.4, 0.9), 40);
      audio.magic();
      if (target?.kind === 'boss' && Math.hypot(player.pos.x, player.pos.z) < 12) damageBoss(5, origin.clone().lerp(target.pos, 0.6));
      if (target?.kind === 'duel' && target.pos.distanceTo(origin) < 7.5) {
        game.foeHp--;
        game.foe.elf.position.add(target.pos.clone().sub(origin).setY(0).normalize().multiplyScalar(2.5));
        effects.sparkle(target.pos, new THREE.Color(3, 2.4, 0.9), 80);
      }
    } else if (sp.id === 'shield') {
      shieldT = 4;
      audio.chime();
    } else if (sp.id === 'fire') {
      castFireball(origin, target);
    } else if (sp.id === 'bolt') {
      castLightning(target);
    } else if (sp.id === 'babo') {
      castBabo();
    } else if (sp.id === 'meteor') {
      castMeteors(target);
    }
    return true;
  }

  /* ------------------------------------------------ 바보 외치기 */
  const baboTex = canvasTexture(640, 260, (g, w, h) => {
    // 만화 말풍선
    g.fillStyle = '#fff36b';
    g.strokeStyle = '#1a1a1a';
    g.lineWidth = 10;
    g.beginPath();
    const spikes = 18;
    for (let i = 0; i <= spikes * 2; i++) {
      const a = (i / (spikes * 2)) * Math.PI * 2;
      const r = i % 2 ? 0.86 : 1;
      const x = w / 2 + Math.cos(a) * (w / 2 - 14) * r;
      const y = h / 2 + Math.sin(a) * (h / 2 - 14) * r;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.closePath();
    g.fill();
    g.stroke();
    g.font = "92px 'Jua', sans-serif";
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineWidth = 14;
    g.strokeStyle = '#ffffff';
    g.strokeText('우진이 바보~!', w / 2, h / 2 + 6);
    g.fillStyle = '#e8203a';
    g.fillText('우진이 바보~!', w / 2, h / 2 + 6);
  });
  const babos = [];

  function speakBabo() {
    if (!('speechSynthesis' in window)) return;
    try {
      const u = new SpeechSynthesisUtterance('우진이 바보');
      u.lang = 'ko-KR';
      u.pitch = 1.8;
      u.rate = 1.05;
      const voice = speechSynthesis.getVoices().find((v) => v.lang?.toLowerCase().startsWith('ko'));
      if (voice) u.voice = voice;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch { /* 음성 합성이 막힌 환경 */ }
  }

  function castBabo() {
    speakBabo();
    audio.boing();
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: baboTex, transparent: true, depthWrite: false, toneMapped: false, color: new THREE.Color(0.9, 0.9, 0.9) }));
    s.renderOrder = 12;
    scene.add(s);
    babos.push({ s, t: 0, base: player.pos.clone(), wob: Math.random() * 6 });
    const head = player.pos.clone().setY(player.pos.y + 2.6);
    const cols = [new THREE.Color(2.4, 0.4, 0.5), new THREE.Color(2.4, 2.2, 0.4), new THREE.Color(0.4, 1.6, 2.6), new THREE.Color(0.6, 2.2, 0.8)];
    for (let i = 0; i < 60; i++) {
      const a = Math.random() * TAU;
      effects.burst(head, new THREE.Vector3(Math.cos(a) * 4, 3 + Math.random() * 4, Math.sin(a) * 4), cols[i % 4], 1 + Math.random() * 0.6, 1.5, 5);
    }
    if (game?.kind === 'duel' && game.count <= 0) game.foe.stun = 1.4;
    // 근처 요정들이 돌아본다
    for (const n of npcs) if (!n.dueling && n.elf.position.distanceTo(player.pos) < 10) n.wait = Math.max(n.wait, 1.5);
  }

  function updateBabos(dt) {
    for (let i = babos.length - 1; i >= 0; i--) {
      const b = babos[i];
      b.t += dt;
      const pop = b.t < 0.25 ? b.t / 0.25 : 1 + Math.sin(b.t * 10) * 0.04 * Math.max(0, 1 - b.t);
      const k = pop * (b.t < 0.25 ? 1.25 - (0.25 - b.t) : 1);
      b.s.scale.set(4.4 * k, 1.8 * k, 1);
      b.s.position.set(player.pos.x, player.pos.y + 3.4 + b.t * 0.6, player.pos.z);
      b.s.material.rotation = Math.sin(b.t * 12 + b.wob) * 0.08;
      b.s.material.opacity = b.t > 1.8 ? Math.max(0, 1 - (b.t - 1.8) / 0.5) : 1;
      if (b.t > 2.3) {
        scene.remove(b.s);
        b.s.material.dispose();
        babos.splice(i, 1);
      }
    }
  }

  /* ------------------------------------------------ 화려한 마법 (화염구·번개·별똥별) */
  const big = [];
  const spellLight = new THREE.PointLight('#ffaa55', 0, 70, 1.6);
  spellLight.userData.t = 9;
  spellLight.userData.peak = 0;
  scene.add(spellLight);
  const blastGeo = new THREE.SphereGeometry(1, 24, 16);
  const coreGeo = new THREE.SphereGeometry(0.38, 16, 12);
  const glowGeo = new THREE.SphereGeometry(0.7, 16, 12);
  const C = (r, g, b) => new THREE.Color(r, g, b);
  const FIRE_COLS = [C(3.5, 1.4, 0.3), C(3.2, 0.7, 0.1), C(3.5, 2.6, 0.8), C(2.4, 0.3, 0.05)];

  function lightAt(pos, color, peak) {
    spellLight.position.copy(pos).setY(Math.max(pos.y, 1.5));
    spellLight.color.set(color);
    spellLight.userData.t = 0;
    spellLight.userData.peak = peak;
  }

  function aimPoint(target, origin, dist = 14) {
    if (target?.kind === 'boss') {
      const dir = new THREE.Vector3(player.pos.x, 0, player.pos.z).normalize();
      return dir.multiplyScalar(world.demon.radiusAt(10) + 0.3).setY(10);
    }
    if (target) return target.pos.clone();
    const f = new THREE.Vector3(Math.sin(player.facing), 0, Math.cos(player.facing));
    return origin.clone().addScaledVector(f, dist).setY(0);
  }

  // 범위 피해: 보스는 몸통 표면까지 거리, 결투 상대는 몸 중심까지 거리
  function aoe(pos, radius, bossDmg, duelDmg) {
    if (game?.kind === 'boss' && game.phase === 'fight') {
      const y = Math.min(Math.max(pos.y, 2), world.demon.top);
      if (Math.hypot(pos.x, pos.z) - world.demon.radiusAt(y) < radius) damageBoss(bossDmg, pos);
    } else if (game?.kind === 'duel' && game.count <= 0) {
      const f = game.foe.elf.position;
      const d = Math.hypot(pos.x - f.x, pos.z - f.z);
      if (d < radius && pos.y < f.y + 2.5 + radius) {
        game.foeHp = Math.max(0, game.foeHp - duelDmg);
        const away = new THREE.Vector3(f.x - pos.x, 0, f.z - pos.z);
        if (away.lengthSq() < 1e-4) away.set(1, 0, 0);
        f.add(away.normalize().multiplyScalar(2.2));
        audio.blip('great');
      }
    }
  }

  function explode(pos, scale = 1, palette = FIRE_COLS) {
    const p = pos.clone();
    for (let i = 0; i < 220 * scale; i++) {
      const u = Math.random() * 2 - 1, a = Math.random() * TAU, s = Math.sqrt(1 - u * u);
      const sp = (6 + Math.random() * 12) * scale;
      effects.burst(p, new THREE.Vector3(s * Math.cos(a) * sp, Math.abs(u) * sp * 0.9 + 2, s * Math.sin(a) * sp), palette[i % palette.length], 0.6 + Math.random() * 0.8, 2.4, 6);
    }
    // 불기둥 연기 같은 위로 솟는 불씨
    for (let i = 0; i < 60 * scale; i++) {
      effects.burst(p, new THREE.Vector3((Math.random() - 0.5) * 3, 6 + Math.random() * 10, (Math.random() - 0.5) * 3).multiplyScalar(scale), palette[2], 1.2 + Math.random(), 1.2, -1);
    }
    const ball = new THREE.Mesh(blastGeo, new THREE.MeshBasicMaterial({ color: palette[0].clone().multiplyScalar(0.8), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    ball.position.copy(p);
    scene.add(ball);
    big.push({ type: 'blast', mesh: ball, t: 0, dur: 0.5, size: 4.5 * scale });
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: palette[2].clone(), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
    ring.position.copy(p).setY(Math.max(0.15, p.y - 0.5));
    scene.add(ring);
    big.push({ type: 'ring', mesh: ring, t: 0, dur: 0.7, size: 14 * scale });
    lightAt(p, palette === FIRE_COLS ? '#ff8a3a' : '#b98cff', 4000 * scale);
    fx.shake(0.7 * scale);
    fx.flash('rgba(255,170,80,1)', 0.25 * scale);
    audio.boom();
  }

  function castFireball(origin, target) {
    const to = aimPoint(target, origin, 18);
    const dir = to.clone().sub(origin).normalize();
    setFacing(Math.atan2(dir.x, dir.z));
    const g = new THREE.Group();
    g.add(new THREE.Mesh(coreGeo, new THREE.MeshBasicMaterial({ color: C(7, 3.2, 0.8) })));
    g.add(new THREE.Mesh(glowGeo, new THREE.MeshBasicMaterial({ color: C(2.4, 0.6, 0.1), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending })));
    g.position.copy(origin).addScaledVector(dir, 0.8);
    scene.add(g);
    big.push({ type: 'fire', mesh: g, v: dir.multiplyScalar(22), life: 1.8 });
    audio.fireCast();
    fx.shake(0.15);
  }

  // 중간점 흔들기로 지그재그 번개 경로를 만든다
  function boltPath(a, b, depth, spread) {
    let pts = [a.clone(), b.clone()];
    for (let d = 0; d < depth; d++) {
      const next = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const m = pts[i].clone().lerp(pts[i + 1], 0.5);
        const len = pts[i].distanceTo(pts[i + 1]);
        m.add(new THREE.Vector3((Math.random() - 0.5) * len * spread, (Math.random() - 0.5) * len * spread * 0.3, (Math.random() - 0.5) * len * spread));
        next.push(pts[i], m);
      }
      next.push(pts[pts.length - 1]);
      pts = next;
    }
    return pts;
  }

  function boltMesh(pts, width, color, opacity = 1) {
    const geos = [];
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const len = a.distanceTo(b);
      const geo = new THREE.CylinderGeometry(width, width, len, 4, 1, true);
      const q = new THREE.Quaternion().setFromUnitVectors(up, b.clone().sub(a).normalize());
      geo.applyMatrix4(new THREE.Matrix4().compose(a.clone().lerp(b, 0.5), q, new THREE.Vector3(1, 1, 1)));
      geos.push(geo);
    }
    const merged = mergeGeometries(geos);
    return new THREE.Mesh(merged, new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
  }

  function buildBolt(from, to) {
    const g = new THREE.Group();
    const main = boltPath(from, to, 6, 0.32);
    g.add(boltMesh(main, 0.08, C(2.6, 3, 4.2)));
    g.add(boltMesh(main, 0.3, C(0.35, 0.5, 1.5), 0.45));
    for (let k = 0; k < 4; k++) {
      const start = main[Math.floor(main.length * (0.15 + Math.random() * 0.5))];
      const end = start.clone().add(new THREE.Vector3((Math.random() - 0.5) * 12, -4 - Math.random() * 8, (Math.random() - 0.5) * 12));
      const br = boltPath(start, end, 4, 0.4);
      g.add(boltMesh(br, 0.045, C(1.8, 2.2, 3.6)));
    }
    return g;
  }

  function castLightning(target) {
    const origin = player.pos.clone().setY(player.pos.y + 1.5);
    const to = aimPoint(target, origin, 12);
    if (!target) to.y = 0;
    const from = to.clone().add(new THREE.Vector3((Math.random() - 0.5) * 6, 38, (Math.random() - 0.5) * 6));
    const bolt = buildBolt(from, to);
    scene.add(bolt);
    big.push({ type: 'bolt', mesh: bolt, t: 0, dur: 0.55, from, to, flick: 0 });
    // 내 손에서도 작은 전기
    effects.burst(origin, new THREE.Vector3(0, 2, 0), C(1.5, 2.2, 4), 0.4, 3, 0, 40);
    for (let i = 0; i < 260; i++) {
      const u = Math.random(), a = Math.random() * TAU;
      const sp = 4 + Math.random() * 14;
      effects.burst(to, new THREE.Vector3(Math.cos(a) * sp, u * sp, Math.sin(a) * sp), i % 3 ? C(1.6, 2.4, 5) : C(4, 4.5, 6), 0.4 + Math.random() * 0.6, 3, 4);
    }
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: C(1.5, 2.2, 5), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
    ring.position.copy(to).setY(0.15);
    scene.add(ring);
    big.push({ type: 'ring', mesh: ring, t: 0, dur: 0.6, size: 10 });
    lightAt(to, '#9fc8ff', 3200);
    fx.flash('rgba(200,220,255,1)', 0.35);
    fx.shake(1.0);
    audio.thunder();
    aoe(to, 3.5, 7, 2);
  }

  function castMeteors(target) {
    const origin = player.pos.clone().setY(player.pos.y + 1.5);
    const center = aimPoint(target, origin, 12);
    center.y = 0;
    if (target?.kind === 'boss') center.copy(new THREE.Vector3(player.pos.x, 0, player.pos.z).normalize().multiplyScalar(world.demon.radiusAt(4) + 1));
    for (let i = 0; i < 9; i++) {
      const a = Math.random() * TAU, r = Math.random() * 5;
      const land = center.clone().add(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
      if (target?.kind === 'boss') land.y = 2 + Math.random() * 10;
      const start = land.clone().add(new THREE.Vector3(-14 + Math.random() * 4, 42, -10 + Math.random() * 4));
      const g = new THREE.Group();
      g.add(new THREE.Mesh(coreGeo, new THREE.MeshBasicMaterial({ color: C(5, 3.5, 7) })));
      g.add(new THREE.Mesh(glowGeo, new THREE.MeshBasicMaterial({ color: C(1.6, 0.6, 2.6), transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending })));
      g.position.copy(start);
      g.visible = false;
      scene.add(g);
      big.push({ type: 'meteor', mesh: g, from: start, to: land, t: -i * 0.24, dur: 0.9 });
    }
    audio.magic();
    fx.flash('rgba(190,140,255,1)', 0.2);
  }

  const METEOR_COLS = [C(2.6, 1.2, 3.6), C(3.5, 2.6, 0.9), C(1.6, 0.8, 3.2), C(3.6, 3.2, 3.6)];

  function updateBigSpells(dt) {
    // 폭발 조명
    const L = spellLight.userData;
    L.t += dt;
    spellLight.intensity = L.peak * Math.max(0, 1 - L.t / 0.6) ** 2;
    for (let i = big.length - 1; i >= 0; i--) {
      const s = big[i];
      let done = false;
      if (s.type === 'fire') {
        s.life -= dt;
        s.mesh.position.addScaledVector(s.v, dt);
        s.mesh.children[1].scale.setScalar(1 + Math.sin(performance.now() / 40) * 0.15);
        const p = s.mesh.position;
        for (let k = 0; k < 10; k++) {
          effects.burst(p, s.v.clone().multiplyScalar(-0.15).add(new THREE.Vector3((Math.random() - 0.5) * 3, Math.random() * 2, (Math.random() - 0.5) * 3)), FIRE_COLS[k % 4], 0.35 + Math.random() * 0.3, 2, -2);
        }
        const hitBoss = game?.kind === 'boss' && game.phase === 'fight' && bossHitTest(p);
        const f = game?.kind === 'duel' && game.count <= 0 ? game.foe.elf.position : null;
        const hitFoe = f && Math.hypot(p.x - f.x, p.z - f.z) < 0.9 && p.y < f.y + 2.4;
        if (hitBoss || hitFoe || p.y < 0.2 || s.life <= 0) {
          explode(p.clone().setY(Math.max(p.y, 0.4)), 1);
          aoe(p, 4, 6, 1);
          done = true;
        }
      } else if (s.type === 'meteor') {
        s.t += dt;
        if (s.t < 0) continue;
        s.mesh.visible = true;
        const k = Math.min(1, s.t / s.dur);
        s.mesh.position.lerpVectors(s.from, s.to, k * k);
        const p = s.mesh.position;
        for (let q = 0; q < 6; q++) {
          effects.burst(p, new THREE.Vector3((Math.random() - 0.5) * 2, 4 + Math.random() * 3, (Math.random() - 0.5) * 2), METEOR_COLS[q % 4], 0.5 + Math.random() * 0.4, 1.5, 0);
        }
        if (k >= 1) {
          explode(p.clone().setY(Math.max(p.y, 0.4)), 0.55, METEOR_COLS);
          aoe(p, 3, 2, 1);
          done = true;
        }
      } else if (s.type === 'bolt') {
        s.t += dt;
        s.flick += dt;
        // 번개가 몇 번 다시 내리친다
        if (s.flick > 0.09 && s.t < s.dur - 0.1) {
          s.flick = 0;
          scene.remove(s.mesh);
          s.mesh.traverse((o) => o.geometry?.dispose());
          s.mesh = buildBolt(s.from, s.to);
          scene.add(s.mesh);
          spellLight.userData.t = Math.min(spellLight.userData.t, 0.1);
        }
        s.mesh.visible = Math.random() < 0.85;
        if (s.t >= s.dur) done = true;
      } else {
        s.t += dt;
        const k = Math.min(1, s.t / s.dur);
        s.mesh.scale.setScalar(0.4 + (s.size - 0.4) * (1 - (1 - k) ** 3));
        s.mesh.material.opacity = (1 - k) ** 1.5;
        if (k >= 1) done = true;
      }
      if (done) {
        scene.remove(s.mesh);
        s.mesh.traverse((o) => { o.geometry && o.geometry !== blastGeo && o.geometry !== coreGeo && o.geometry !== glowGeo && o.geometry !== ringGeo && o.geometry.dispose(); o.material?.dispose?.(); });
        big.splice(i, 1);
      }
    }
  }

  // 방패가 있으면 막고 false 를 돌려준다
  function hurtPlayer(at) {
    if (shieldT > 0) {
      effects.sparkle(at, new THREE.Color(0.8, 1.8, 3), 30);
      audio.blip('good');
      return false;
    }
    game.hp--;
    return true;
  }

  function updateSpells(dt) {
    for (let i = 0; i < spellCd.length; i++) spellCd[i] = Math.max(0, spellCd[i] - dt);
    updateBigSpells(dt);
    updateBabos(dt);
    shieldT = Math.max(0, shieldT - dt);
    shield.visible = shieldT > 0;
    if (shield.visible) {
      shield.position.copy(player.pos).setY(player.pos.y + 1.1);
      shield.rotation.y += dt * 1.5;
      shield.material.opacity = 0.22 + Math.sin(performance.now() / 120) * 0.05 * (shieldT < 1 ? 3 : 1);
    }
    for (let i = spells.length - 1; i >= 0; i--) {
      const s = spells[i];
      if (s.ring) {
        s.t += dt;
        s.ring.scale.setScalar(1 + s.t * 18);
        s.ring.material.opacity = Math.max(0, 1 - s.t / 0.6);
        if (s.t > 0.6) { scene.remove(s.ring); spells.splice(i, 1); }
        continue;
      }
      s.life -= dt;
      s.mesh.position.addScaledVector(s.v, dt);
      effects.sparkle(s.mesh.position, new THREE.Color(0.8, 1.8, 3), 2);
      const p = s.mesh.position;
      let hit = false;
      if (game?.kind === 'boss' && game.phase === 'fight' && bossHitTest(p)) {
        damageBoss(2, p);
        hit = true;
      } else if (game?.kind === 'duel' && game.count <= 0) {
        const f = game.foe.elf.position;
        if (Math.hypot(p.x - f.x, p.z - f.z) < 0.7 && p.y > f.y && p.y < f.y + 2.2) {
          game.foeHp--;
          effects.sparkle(p, new THREE.Color(0.8, 1.8, 3), 60);
          audio.blip('great');
          hit = true;
        }
      }
      if (hit || s.life <= 0 || p.y < 0) {
        if (!hit) effects.sparkle(p, new THREE.Color(0.8, 1.8, 3), 20);
        scene.remove(s.mesh);
        spells.splice(i, 1);
      }
    }
    // 마법 버튼 쿨타임 표시
    SPELLS.forEach((sp, i) => {
      const b = magicBtns[i];
      if (!b) return;
      b.style.setProperty('--cd', spellCd[i] > 0 ? `${(spellCd[i] / sp.cd) * 100}%` : '0%');
      b.classList.toggle('ready', spellCd[i] <= 0);
    });
  }

  const magicBtns = [...document.querySelectorAll('#magicBar button')];
  magicBtns.forEach((b, i) => b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); cast(i); }));

  /* ------------------------------------------------ 트리 마왕 보스전 */
  const BOSS_HP = 30;
  const fireGeo = new THREE.SphereGeometry(0.45, 14, 10);
  const fireMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4.5, 1.3, 0.2) });
  const warnGeo = new THREE.RingGeometry(0.9, 1.3, 32).rotateX(-Math.PI / 2);

  function bossIntro() {
    const wins = store.get('bossWins', 0);
    const go = el('button', { class: 'btn-primary', type: 'button', text: '구슬 깨우기' });
    go.addEventListener('click', () => { closeModal(); start('boss'); });
    const no = el('button', { class: 'btn-ghost', type: 'button', text: '그만두기' });
    no.addEventListener('click', closeModal);
    openModal(
      el('h2', { text: '🔮 마왕의 구슬' }),
      el('p', { class: 'lead', text: '구슬 안에서 무언가 꿈틀거려요… 깨우면 크리스마스 트리가 어둠의 트리 마왕으로 변해요!' }),
      el('p', { class: 'lead', text: MINIGAMES.boss.rule }),
      el('p', { class: 'lead', text: wins ? `🏆 마왕을 ${wins}번 물리쳤어요` : '🏆 아직 마왕을 물리친 적이 없어요' }),
      el('div', { class: 'row end' }, no, go),
    );
  }

  function startBoss() {
    Object.assign(game, {
      time: Infinity, count: 0, phase: 'rise', phaseT: 0, hp: 5, bossHp: BOSS_HP,
      shots: [], fireballs: [], markers: [], cd: 0, atk: 3, rainT: 9, fightTime: 120, roared: false,
    });
    world.panic = true;
    for (const n of npcs) {
      const a = Math.atan2(n.elf.position.z, n.elf.position.x);
      n.target.set(Math.cos(a) * 25, 0, Math.sin(a) * 25);
      n.wait = 0;
    }
    cam.lookUp = 4;
    cam.pitch = 0.1;
    cam.dist = 10;
    audio.duck(true);
    audio.rumble(4.5);
    game.update = updateBoss;
  }

  function bossHitTest(p) {
    if (p.y < 1.5 || p.y > world.demon.top + 1) return false;
    return Math.hypot(p.x, p.z) < world.demon.radiusAt(p.y) + 0.4;
  }

  function damageBoss(n, at) {
    game.bossHp = Math.max(0, game.bossHp - n);
    world.demon.hurt();
    effects.sparkle(at, new THREE.Color(3, 2.2, 0.8), 30 + n * 15);
    audio.blip('great');
  }

  function bossFireball(from, to, speed = 15) {
    const T = Math.max(0.5, from.distanceTo(to) / speed);
    const v = to.clone().sub(from).divideScalar(T);
    v.y += 0.5 * G * 0.6 * T;
    const mesh = new THREE.Mesh(fireGeo, fireMat);
    mesh.position.copy(from);
    scene.add(mesh);
    game.fireballs.push({ mesh, v, g: G * 0.6 });
  }

  function keepInRing(p) {
    const r = Math.hypot(p.x, p.z);
    const min = 6.6, max = 14.4;
    if (r < min && r > 1e-4) p.multiplyScalar(min / r);
    else if (r > max) p.multiplyScalar(max / r);
    p.y = Math.max(p.y, 0);
  }

  function updateBoss(dt, t) {
    game.phaseT += dt;
    const demon = world.demon;
    const smooth = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    if (game.phase === 'rise') {
      const k = smooth(game.phaseT / 4.5);
      world.setDemon(k, game.phaseT < 4.5 ? 1 - k * 0.6 : 0, t);
      if (!game.roared && game.phaseT > 2.6) { game.roared = true; audio.roar(); demon.state.mouth = 1; demon.state.attack = 1; }
      if (game.phaseT > 5) { game.phase = 'count'; game.phaseT = 0; }
    } else if (game.phase === 'count') {
      world.setDemon(1, 0, t);
      if (game.phaseT > 2.6) { game.phase = 'fight'; game.phaseT = 0; }
    } else if (game.phase === 'fight') {
      game.fightTime -= dt;
      game.cd -= dt;
      // 카메라는 마왕 쪽을 본다
      let dy = Math.atan2(player.pos.x, player.pos.z) - cam.yaw;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      cam.yaw += dy * (1 - Math.exp(-dt * 4));
      if (Math.hypot(player.vel.x, player.vel.z) < 0.5) setFacing(Math.atan2(-player.pos.x, -player.pos.z));
      demon.faceTo(player.pos.x, player.pos.z);
      const rage = 1 - game.bossHp / BOSS_HP;
      // 불덩이
      game.atk -= dt;
      if (game.atk <= 0) {
        const from = demon.mouthPosition().clone();
        const lead = player.vel.clone().multiplyScalar(0.5);
        const to = player.pos.clone().add(lead).add(new THREE.Vector3((Math.random() - 0.5) * 1.6, 1, (Math.random() - 0.5) * 1.6));
        bossFireball(from, to);
        if (rage > 0.5) bossFireball(from, to.clone().add(new THREE.Vector3((Math.random() - 0.5) * 4, 0, (Math.random() - 0.5) * 4)));
        demon.state.mouth = 1;
        demon.state.attack = 0.6;
        audio.whoosh();
        game.atk = 2.0 - rage * 0.9 + Math.random() * 0.4;
      }
      // 불씨 비: 붉은 원이 뜨고 잠시 뒤 불덩이가 떨어진다
      game.rainT -= dt;
      if (game.rainT <= 0) {
        for (let k = 0; k < 5 + Math.floor(rage * 4); k++) {
          const a = Math.random() * TAU, r = Math.random() * 4.5;
          const pos = new THREE.Vector3(player.pos.x + Math.cos(a) * r, 0.06, player.pos.z + Math.sin(a) * r);
          keepInRing(pos);
          pos.y = 0.06;
          const mesh = new THREE.Mesh(warnGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.5, 0.25, 0.05), transparent: true, opacity: 0.3, depthWrite: false }));
          mesh.position.copy(pos);
          scene.add(mesh);
          game.markers.push({ mesh, pos, t: 0, delay: 1.3 + k * 0.12 });
        }
        demon.state.attack = 1;
        audio.roar();
        game.rainT = 9 - rage * 3;
      }
      for (let i = game.markers.length - 1; i >= 0; i--) {
        const m = game.markers[i];
        m.t += dt;
        m.mesh.material.opacity = 0.3 + 0.6 * Math.abs(Math.sin(m.t * 10));
        m.mesh.scale.setScalar(1 + Math.min(1, m.t / m.delay) * 0.3);
        if (m.t >= m.delay) {
          const mesh = new THREE.Mesh(fireGeo, fireMat);
          mesh.position.set(m.pos.x, 22, m.pos.z);
          scene.add(mesh);
          game.fireballs.push({ mesh, v: new THREE.Vector3(0, -26, 0), g: 0, splash: m.mesh });
          game.markers.splice(i, 1);
        }
      }
      // 내 눈덩이
      for (let i = game.shots.length - 1; i >= 0; i--) {
        const b = game.shots[i];
        b.v.y -= G * dt;
        b.mesh.position.addScaledVector(b.v, dt);
        const p = b.mesh.position;
        if (bossHitTest(p)) {
          damageBoss(1, p);
          scene.remove(b.mesh);
          game.shots.splice(i, 1);
        } else if (p.y < 0.05) {
          effects.sparkle(p.setY(0.1), new THREE.Color(0.9, 0.95, 1.1), 10);
          scene.remove(b.mesh);
          game.shots.splice(i, 1);
        }
      }
      if (game.hp <= 0 || game.fightTime <= 0) { game.phase = 'lose'; game.phaseT = 0; audio.roar(); }
      else if (game.bossHp <= 0) { game.phase = 'win'; game.phaseT = 0; audio.rumble(3); }
    } else {
      // 승리: 마왕이 빛을 내며 사라지고 트리가 돌아온다 / 패배: 웃으며 잠든다
      const k = 1 - smooth((game.phaseT - 0.8) / 2.4);
      world.setDemon(k, game.phase === 'win' ? 0.8 * k : 0, t);
      if (game.phase === 'win' && Math.random() < 0.5) {
        effects.sparkle(new THREE.Vector3((Math.random() - 0.5) * 8, 2 + Math.random() * 16, (Math.random() - 0.5) * 8), new THREE.Color(3, 2.4, 0.9), 40);
      }
      if (game.phase === 'lose') demon.state.mouth = 1;
      if (game.phaseT > 3.6) { game.result = game.phase; game.time = 0; }
    }
    // 불덩이 비행 (모든 단계)
    for (let i = game.fireballs.length - 1; i >= 0; i--) {
      const f = game.fireballs[i];
      f.v.y -= f.g * dt;
      f.mesh.position.addScaledVector(f.v, dt);
      const p = f.mesh.position;
      if (Math.random() < 0.7) effects.sparkle(p, new THREE.Color(3, 0.9, 0.15), 2);
      let done = false;
      if (game.phase === 'fight' && Math.hypot(p.x - player.pos.x, p.z - player.pos.z) < 0.85 && p.y > player.pos.y && p.y < player.pos.y + 2.2) {
        if (hurtPlayer(p)) {
          effects.sparkle(p, new THREE.Color(3, 0.6, 0.1), 50);
          audio.blip('bad');
          player.pos.add(f.v.clone().setY(0).normalize().multiplyScalar(0.8));
        }
        done = true;
      } else if (p.y < 0.1) {
        effects.sparkle(p.setY(0.2), new THREE.Color(3, 0.8, 0.1), 26);
        done = true;
      }
      if (done) {
        scene.remove(f.mesh);
        if (f.splash) scene.remove(f.splash);
        game.fireballs.splice(i, 1);
      }
    }
    if (game.phase === 'fight' || game.phase === 'count') keepInRing(player.pos);
  }

  function bossThrow() {
    if (!game || game.kind !== 'boss' || game.phase !== 'fight' || game.cd > 0) return;
    const to = new THREE.Vector3((Math.random() - 0.5) * 2, 9 + Math.random() * 3, (Math.random() - 0.5) * 2);
    const from = player.pos.clone().setY(player.pos.y + 1.6);
    const T = Math.max(0.4, from.distanceTo(to) / 16);
    const v = to.clone().sub(from).divideScalar(T);
    v.y += 0.5 * G * T;
    const mesh = new THREE.Mesh(shotGeo, shotMat);
    mesh.position.copy(from);
    scene.add(mesh);
    game.shots.push({ mesh, v });
    game.cd = 0.4;
    audio.whoosh();
  }

  function bossResult(g) {
    const win = g.result === 'win';
    if (win) {
      store.set('bossWins', store.get('bossWins', 0) + 1);
      const used = Math.round(120 - g.fightTime);
      const best = store.get('bossBest', 0);
      if (!best || used < best) store.set('bossBest', used);
      effects.fireworksShow(new THREE.Vector3(0, 0, 0));
    }
    const again = el('button', { class: 'btn-primary', type: 'button', text: '다시 도전' });
    again.addEventListener('click', () => { closeModal(); start('boss'); });
    const close = el('button', { class: 'btn-ghost', type: 'button', text: '닫기' });
    close.addEventListener('click', closeModal);
    openModal(
      el('h2', { text: win ? '🎉 마왕을 물리쳤어요!' : '😵 마왕에게 졌어요…' }),
      el('p', { class: 'lead', style: 'text-align:center', text: win ? `크리스마스 트리가 돌아왔어요! (${Math.round(120 - g.fightTime)}초 만에 승리)` : '마왕은 다시 잠들었어요. 마법을 잘 써서 다시 도전해 보세요!' }),
      el('p', { class: 'lead', style: 'text-align:center', text: `🏆 지금까지 ${store.get('bossWins', 0)}번 승리${store.get('bossBest', 0) ? ` · 최단 ${store.get('bossBest', 0)}초` : ''}` }),
      el('div', { class: 'row end' }, close, again),
    );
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
    get locksMovement() { return game?.kind === 'snowball' || (game?.kind === 'boss' && game.phase === 'rise'); },
    cast,
    intro,
    quit: () => finish(true),
    tap(x, y) {
      if (game?.kind === 'snowball') throwAt(x, y);
      else if (game?.kind === 'duel') playerThrow();
      else if (game?.kind === 'boss') bossThrow();
    },
    update(dt, t) {
      updateSpells(dt);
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
