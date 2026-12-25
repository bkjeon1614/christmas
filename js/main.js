import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createWorld } from './world.js';
import { createSnow } from './snow.js';
import { makeElf, makeCostumedElf, animateElf, recolorElf, ELF_OUTFITS, SKINS } from './elf.js';
import { createEffects } from './effects.js';
import { createAudio } from './audio.js';
import { createMinigames } from './minigames.js';
import { createMount, MOUNTS } from './mounts.js';
import { heightAt, labelSprite, seeded } from './util.js';
import {
  el, openModal, closeModal, isModalOpen, toast, showCard, decodeCard, cardLink, CARD_DESIGNS, LIMITS, store,
} from './ui.js';

const $ = (id) => document.getElementById(id);
const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
const setLoad = (p) => ($('loadBar').style.width = `${Math.round(p * 100)}%`);

/* ================================================================ 받은 카드 */
const hashCard = location.hash.startsWith('#card=') ? decodeCard(location.hash.slice(6)) : null;
if (hashCard) showCard(hashCard);
// 열린 페이지에서 카드 링크로 이동하면 새로 로드되지 않으므로 해시 변경도 받는다
addEventListener('hashchange', () => {
  const c = location.hash.startsWith('#card=') ? decodeCard(location.hash.slice(6)) : null;
  if (c) { closeModal(); showCard(c); }
});

/* ================================================================ 렌더러 */
const coarse = matchMedia('(pointer: coarse)').matches;
let lowQuality = store.get('lowQuality', coarse);

const canvas = $('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, lowQuality ? 1.25 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(new THREE.Color().setRGB(0.1, 0.09, 0.21, THREE.LinearSRGBColorSpace), 0.0042);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.18;

const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 3000);
camera.position.set(0, 30, 70);

const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: lowQuality ? 0 : 4 });
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.85, 0.55, 0.95);
composer.addPass(bloom);
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = vUv - 0.5;
      c.rgb *= mix(1.0, 0.55, smoothstep(0.25, 0.85, dot(d, d) * 2.2));
      c.rgb = mix(c.rgb, c.rgb * vec3(1.02, 1.0, 1.06), 0.5);
      c.rgb += (h(vUv * 1000.0 + uTime) - 0.5) * 0.012;
      gl_FragColor = c;
    }`,
});
composer.addPass(grade);
composer.addPass(new OutputPass());

function resize() {
  const pr = Math.min(devicePixelRatio, lowQuality ? 1.25 : 2);
  renderer.setPixelRatio(pr);
  renderer.setSize(innerWidth, innerHeight);
  composer.setPixelRatio(pr);
  composer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.fov = innerWidth < innerHeight ? 68 : 55;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

/* ================================================================ 마을 */
const audio = createAudio();
let world, snow, effects, minigames;
const player = {
  pos: new THREE.Vector3(2, 0, 12),
  vel: new THREE.Vector3(),
  vy: 0,
  grounded: true,
  facing: Math.PI,
  stepDist: 0,
  airJumps: 0,
  flip: 0,
};
const cam = { yaw: 0.15, pitch: 0.3, dist: coarse ? 11 : 9.5, target: new THREE.Vector3() };
let elf;
const npcs = [];

// 이름별 특별 의상 (elf.js 의 COSTUMES)
const NPC_COSTUMES = { 라온: 'santa', 봉구리: 'rudolph', 라비나: 'snowqueen', 시쟁이: 'ginger', 마중배: 'poop', 열매: 'berry' };
const NPC_NAMES = ['라온', '봉구리', '라비나', '시쟁이', '마중배', '열매'];

async function build() {
  setLoad(0.05);
  try {
    await Promise.race([
      Promise.all([document.fonts.load('64px Jua'), document.fonts.load('16px "Gowun Dodum"')]),
      new Promise((r) => setTimeout(r, 2500)),
    ]);
  } catch { /* 글꼴이 없어도 진행 */ }
  setLoad(0.15);
  await frame();
  world = createWorld(scene, { lowQuality });
  setLoad(0.55);
  await frame();

  snow = createSnow(lowQuality ? 4000 : 12000);
  scene.add(snow.points);
  effects = createEffects(scene, audio);
  minigames = createMinigames({
    scene, camera, world, player, cam, effects, audio,
    setFacing: (a) => { player.facing = a; },
    npcs,
    fx: {
      shake: (v) => { cam.shake = Math.max(cam.shake || 0, v); },
      flash(color, a) {
        const f = $('flash');
        f.style.transition = 'none';
        f.style.background = color;
        f.style.opacity = String(a);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          f.style.transition = 'opacity 0.45s ease-out';
          f.style.opacity = '0';
        }));
      },
    },
  });
  const wishes = store.get('wishes', []);
  effects.restoreLanterns(Math.min(40, 14 + wishes.length));

  const look = store.get('look', { outfit: 0, skin: 0 });
  elf = makeElf(ELF_OUTFITS[look.outfit] || ELF_OUTFITS[0], SKINS[look.skin] || SKINS[0]);
  scene.add(elf);

  const rnd = seeded(77);
  for (let i = 0; i < NPC_NAMES.length; i++) {
    const costume = NPC_COSTUMES[NPC_NAMES[i]];
    const e = costume ? makeCostumedElf(costume, SKINS[0]) : makeElf(ELF_OUTFITS[i % ELF_OUTFITS.length], SKINS[i % SKINS.length]);
    const a = rnd() * Math.PI * 2, r = 9 + rnd() * 12;
    e.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    const tag = labelSprite(`${costume ? '✨ ' : ''}요정 ${NPC_NAMES[i]}`, { scale: 0.6, accent: costume ? '#ffd36b' : 'rgba(255,255,255,0.35)' });
    tag.position.y = 2.75;
    e.add(tag);
    scene.add(e);
    npcs.push({ name: NPC_NAMES[i], elf: e, tag, target: e.position.clone(), wait: rnd() * 4, speed: 1.3 + rnd() * 0.8 });
  }
  setLoad(0.7);
  await frame();
  try {
    await renderer.compileAsync(scene, camera);
  } catch { /* 일부 브라우저는 지원하지 않음 */ }
  setLoad(1);
  const btn = $('enterBtn');
  btn.disabled = false;
  btn.textContent = '마을 입장하기';
  renderer.setAnimationLoop(loop);
}

/* ================================================================ 입력 */
const keys = new Set();
const joy = { x: 0, y: 0, id: null };
let started = false;
let intro = 0;

const typing = (e) => /^(INPUT|TEXTAREA)$/.test(e.target.tagName);
addEventListener('keydown', (e) => {
  if (typing(e) || !started) return;
  if (isModalOpen()) {
    if (e.code === 'Escape') closeModal();
    return;
  }
  if (e.code === 'Escape' && minigames.active) { minigames.quit(); return; }
  // ⌘ 를 누른 채로는 macOS 가 다른 키의 keyup 을 보내지 않아 키가 눌린 채 남는다
  if (e.metaKey) return;
  keys.add(e.code);
  if (e.code === 'Space') { e.preventDefault(); jump(); }
  if (e.code === 'KeyE' || e.code === 'Enter') doAction();
  if (e.code === 'KeyM') toggleMusic();
  if (e.code === 'KeyT') openTeleport();
  if (e.code === 'KeyR') openMounts();
  if (e.code === 'KeyF') minigames.tap();
  if (/^Digit[1-7]$/.test(e.code)) minigames.cast(Number(e.code.slice(-1)) - 1);
});
addEventListener('keyup', (e) => {
  keys.delete(e.code);
  if (e.key === 'Meta') keys.clear();
});
// 키를 뗀 신호를 놓치면 요정이 혼자 걸어가므로, 놓칠 수 있는 상황마다 비운다
const releaseAll = () => keys.clear();
addEventListener('blur', releaseAll);
document.addEventListener('visibilitychange', () => { if (document.hidden) releaseAll(); });
// 오른쪽 클릭 메뉴가 떠 있는 동안에는 keyup 이 오지 않는다. 게임 화면에서는 메뉴를 띄우지 않는다
addEventListener('contextmenu', (e) => {
  releaseAll();
  if (!typing(e)) e.preventDefault();
});

// 카메라 드래그
let drag = null;
canvas.addEventListener('pointerdown', (e) => {
  if (drag) return;
  if (e.pointerType === 'mouse' && e.button !== 0 && e.button !== 2) return;
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() };
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  const k = coarse ? 0.008 : 0.005;
  cam.yaw -= (e.clientX - drag.x) * k;
  cam.pitch = THREE.MathUtils.clamp(cam.pitch + (e.clientY - drag.y) * k, 0.05, 1.25);
  drag.x = e.clientX;
  drag.y = e.clientY;
});
const endDrag = (e) => {
  if (drag?.id !== e.pointerId) return;
  // 거의 움직이지 않은 짧은 터치·클릭은 미니게임 입력(눈덩이 던지기)으로 본다
  if (e.type === 'pointerup' && e.button === 0 && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 8 && performance.now() - drag.t < 450) {
    minigames?.tap(e.clientX, e.clientY);
  }
  drag = null;
};
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('lostpointercapture', endDrag);
canvas.addEventListener('wheel', (e) => {
  cam.dist = THREE.MathUtils.clamp(cam.dist + e.deltaY * 0.01, 4, 24);
}, { passive: true });

// 모바일 조이스틱
const joyEl = $('joystick');
const knob = $('joyKnob');
function joyMove(e) {
  const r = joyEl.getBoundingClientRect();
  let dx = e.clientX - (r.left + r.width / 2);
  let dy = e.clientY - (r.top + r.height / 2);
  const max = r.width * 0.38;
  const len = Math.hypot(dx, dy);
  if (len > max) { dx *= max / len; dy *= max / len; }
  knob.style.transform = `translate(${dx}px, ${dy}px)`;
  joy.x = dx / max;
  joy.y = dy / max;
}
joyEl.addEventListener('pointerdown', (e) => {
  joy.id = e.pointerId;
  joyEl.setPointerCapture(e.pointerId);
  joyMove(e);
});
joyEl.addEventListener('pointermove', (e) => { if (joy.id === e.pointerId) joyMove(e); });
const joyEnd = (e) => {
  if (joy.id !== e.pointerId) return;
  joy.id = null;
  joy.x = joy.y = 0;
  knob.style.transform = '';
};
joyEl.addEventListener('pointerup', joyEnd);
joyEl.addEventListener('pointercancel', joyEnd);
let jumpHeld = false;
$('jumpBtn').addEventListener('pointerdown', (e) => { e.preventDefault(); jumpHeld = true; jump(); });
for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) $('jumpBtn').addEventListener(ev, () => (jumpHeld = false));

function jump() {
  if (mount?.fly) return;
  const power = mount ? mount.jump : 7.2;
  if (player.grounded) {
    player.vy = power;
    player.grounded = false;
    player.airJumps = 1;
    audio.jump();
    return;
  }
  // 이단 점프: 공중에서 한 번 더, 반짝이며 앞으로 한 바퀴
  if (player.airJumps > 0) {
    player.airJumps--;
    player.vy = power * 0.95;
    player.flip = 1;
    effects.sparkle(player.pos.clone().setY(player.pos.y + 0.6), new THREE.Color(1.8, 2.2, 3.2), 50);
    effects.portal(player.pos.clone().setY(player.pos.y + 0.3));
    audio.blip('great');
  }
}

/* ================================================================ 상호작용 */
let activeSpot = null;
const actionBtn = $('actionBtn');
actionBtn.addEventListener('click', doAction);

function setActiveSpot(spot) {
  if (spot === activeSpot) return;
  activeSpot = spot;
  if (!spot) { actionBtn.hidden = true; return; }
  actionBtn.replaceChildren(...(coarse ? [] : [el('kbd', { text: 'E' })]), spot.label);
  actionBtn.hidden = false;
}

let fireworksCool = 0;
const TREE_MODES = ['반짝반짝 컬러', '따뜻한 물결', '무지개', '빨강·초록 깜빡이', '눈꽃 반짝임'];

function doAction() {
  if (!activeSpot || isModalOpen()) return;
  audio.chime();
  switch (activeSpot.id) {
    case 'card': return openCardModal();
    case 'letter': return openLetterModal();
    case 'wish': return openWishModal();
    case 'mirror': return openElfModal();
    case 'tree': {
      const m = world.cycleTree();
      return toast(`🎄 트리 불빛: ${TREE_MODES[m]}`);
    }
    case 'fireworks': {
      if (fireworksCool > 0) return toast('불꽃을 준비하고 있어요. 잠시 후 다시 눌러 주세요!');
      fireworksCool = 8;
      effects.fireworksShow(new THREE.Vector3(0, 0, 0));
      return toast('🎆 하늘을 올려다보세요!');
    }
    case 'gifts':
    case 'snowball':
    case 'duel':
    case 'boss':
      return minigames.intro(activeSpot.id);
    case 'sleigh': {
      world.ringBell();
      if (effects.callSleigh()) toast('🛷 딸랑딸랑~ 산타 썰매가 마을 위를 날아요!', 3500);
      else toast('산타가 이미 하늘을 날고 있어요!');
      return;
    }
  }
}

function field(label, input) {
  return el('label', { class: 'field' }, el('span', { text: label }), input);
}

function openCardModal() {
  let design = 'night';
  const to = el('input', { maxlength: LIMITS.to, placeholder: '예) 엄마, 지민이' });
  const from = el('input', { maxlength: LIMITS.from, placeholder: '보내는 사람' });
  const msg = el('textarea', { rows: 5, maxlength: LIMITS.msg, placeholder: '메리 크리스마스! 올해도 고마웠어요.' });
  const designs = el('div', { class: 'designs' });
  CARD_DESIGNS.forEach((d) => {
    const b = el('button', { type: 'button', class: `${d.css}${d.id === design ? ' sel' : ''}`, text: d.name, style: 'position:relative;overflow:hidden' });
    b.addEventListener('click', () => {
      design = d.id;
      designs.querySelectorAll('button').forEach((x) => x.classList.toggle('sel', x === b));
    });
    designs.append(b);
  });
  const result = el('div');
  const getCard = () => ({ to: to.value.trim(), from: from.value.trim(), msg: msg.value.trim(), d: design });
  const preview = el('button', { class: 'btn-ghost', type: 'button', text: '미리보기' });
  preview.addEventListener('click', () => {
    const c = getCard();
    if (!c.msg) return toast('카드에 쓸 말을 적어 주세요');
    closeModal();
    showCard(c);
  });
  const make = el('button', { class: 'btn-primary', type: 'button', text: '카드 링크 만들기' });
  make.addEventListener('click', async () => {
    const c = getCard();
    if (!c.msg) return toast('카드에 쓸 말을 적어 주세요');
    const link = cardLink(c);
    const copy = el('button', { class: 'btn-primary', type: 'button', text: '링크 복사' });
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(link);
        toast('링크를 복사했어요. 친구에게 보내 보세요!');
      } catch {
        toast('복사가 막혀 있어요. 아래 링크를 직접 복사해 주세요');
      }
    });
    const share = navigator.share ? el('button', { class: 'btn-ghost', type: 'button', text: '공유하기' }) : null;
    share?.addEventListener('click', () => navigator.share({ title: '크리스마스 카드가 도착했어요', url: link }).catch(() => {}));
    result.replaceChildren(el('div', { class: 'share-box', text: link }), el('div', { class: 'row end' }, share, copy));
    const box = world.hotspots.find((h) => h.id === 'card').pos;
    effects.sendLetter(box.clone().setY(2), box.clone().setY(40).multiplyScalar(1.2));
    audio.magic();
  });
  openModal(
    el('h2', { text: '💌 크리스마스 카드' }),
    el('p', { class: 'lead', text: '카드를 쓰면 링크가 만들어져요. 받은 사람이 링크를 열면 카드가 입체로 펼쳐져요. 내용은 링크 안에만 담기고 서버에 저장되지 않아요.' }),
    el('div', { class: 'row' }, field('받는 사람', to), field('보내는 사람', from)),
    field('메시지', msg),
    el('span', { style: 'display:block;font-size:13px;color:var(--muted);margin-bottom:6px', text: '카드 디자인' }),
    designs,
    el('div', { class: 'row end' }, preview, make),
    result,
  );
  to.parentElement.style.flex = from.parentElement.style.flex = '1';
}

const SANTA_REPLIES = [
  (n) => `${n}, 편지 정말 잘 받았단다! 올해 착하게 지낸 거 산타는 다 알고 있지. 크리스마스 밤에 루돌프와 함께 꼭 들를게. 호호호!`,
  (n) => `사랑하는 ${n}에게. 네 편지를 읽고 요정들이 모두 박수를 쳤단다. 따뜻한 코코아 마시면서 기다려 주렴. 메리 크리스마스!`,
  (n) => `${n}의 소원을 선물 목록 맨 위에 적어 두었어. 루돌프 코가 반짝이는 밤, 하늘을 한번 올려다보렴!`,
  (n) => `고마워요 ${n}! 북극은 오늘도 눈이 펑펑 온단다. 네가 보낸 따뜻한 마음 덕분에 썰매가 더 빨리 날 것 같구나.`,
];

function openLetterModal() {
  const name = el('input', { maxlength: 20, placeholder: '이름' });
  const msg = el('textarea', { rows: 6, maxlength: 400, placeholder: '산타 할아버지, 저는 올해…' });
  const result = el('div');
  const send = el('button', { class: 'btn-primary', type: 'button', text: '북극으로 보내기' });
  send.addEventListener('click', () => {
    if (!msg.value.trim()) return toast('편지 내용을 적어 주세요');
    send.disabled = true;
    const desk = world.hotspots.find((h) => h.id === 'letter').pos;
    effects.sendLetter(desk.clone().setY(1.6), world.moonDir.clone().multiplyScalar(160).setY(70));
    audio.magic();
    store.set('letters', store.get('letters', 0) + 1);
    result.replaceChildren(el('p', { class: 'lead', text: '✉️ 편지가 북극으로 날아가는 중…' }));
    setTimeout(() => {
      const n = name.value.trim() || '친구';
      const reply = SANTA_REPLIES[Math.floor(Math.random() * SANTA_REPLIES.length)](n);
      result.replaceChildren(el('div', { class: 'reply' }, el('b', { text: '🎅 산타의 답장' }), el('br'), reply));
      audio.chime();
    }, 3800);
  });
  openModal(
    el('h2', { text: '✉️ 산타에게 편지' }),
    el('p', { class: 'lead', text: '갖고 싶은 선물이나 올해 있었던 일을 적어 보세요. 산타가 답장을 보내 줄 거예요.' }),
    field('이름', name),
    field('편지', msg),
    el('div', { class: 'row end' }, send),
    result,
  );
}

function openWishModal() {
  const wishes = store.get('wishes', []);
  const msg = el('input', { maxlength: 60, placeholder: '예) 가족 모두 건강하게' });
  const list = el('ul', { class: 'wish-list' });
  const render = () => list.replaceChildren(...wishes.slice(-6).reverse().map((w) => el('li', { text: `🏮 ${w}` })));
  render();
  const send = el('button', { class: 'btn-primary', type: 'button', text: '소원 등 날리기' });
  const go = () => {
    const v = msg.value.trim();
    if (!v) return toast('소원을 적어 주세요');
    wishes.push(v);
    store.set('wishes', wishes.slice(-30));
    msg.value = '';
    render();
    const well = world.hotspots.find((h) => h.id === 'wish').pos;
    effects.launchLantern(well);
    audio.magic();
    toast('🏮 소원 등이 하늘로 올라가요');
  };
  send.addEventListener('click', go);
  msg.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
  openModal(
    el('h2', { text: '🏮 소원 빌기' }),
    el('p', { class: 'lead', text: '소원을 적으면 등불이 되어 밤하늘로 올라가요. 내가 날린 등은 다음에 와도 하늘에 떠 있어요.' }),
    field('나의 소원', msg),
    el('div', { class: 'row end' }, send),
    wishes.length ? el('p', { class: 'lead', style: 'margin:16px 0 0', text: '내가 빈 소원' }) : null,
    list,
  );
}

function openElfModal() {
  const look = store.get('look', { outfit: 0, skin: 0 });
  const apply = () => {
    recolorElf(elf, ELF_OUTFITS[look.outfit], SKINS[look.skin]);
    store.set('look', look);
  };
  const outfits = el('div', { class: 'swatches' });
  ELF_OUTFITS.forEach((o, i) => {
    const b = el('button', { type: 'button', title: o.name, style: `background:linear-gradient(135deg, ${o.hat} 0 45%, ${o.body} 45%)` });
    if (i === look.outfit) b.classList.add('sel');
    b.addEventListener('click', () => {
      look.outfit = i;
      outfits.querySelectorAll('button').forEach((x) => x.classList.toggle('sel', x === b));
      apply();
    });
    outfits.append(b);
  });
  const skins = el('div', { class: 'swatches' });
  SKINS.forEach((s, i) => {
    const b = el('button', { type: 'button', style: `background:${s}` });
    if (i === look.skin) b.classList.add('sel');
    b.addEventListener('click', () => {
      look.skin = i;
      skins.querySelectorAll('button').forEach((x) => x.classList.toggle('sel', x === b));
      apply();
    });
    skins.append(b);
  });
  openModal(
    el('h2', { text: '🧝 요정 꾸미기' }),
    el('p', { class: 'lead', text: '옷과 피부색을 고르면 바로 바뀌어요.' }),
    el('span', { style: 'display:block;font-size:13px;color:var(--muted);margin-bottom:6px', text: '옷' }),
    outfits,
    el('span', { style: 'display:block;font-size:13px;color:var(--muted);margin-bottom:6px', text: '피부' }),
    skins,
  );
}

/* ---------------------------------------------- 탈것 */
let mount = null;

function setMount(id) {
  if (mount) {
    scene.remove(mount.group);
    effects.sparkle(player.pos.clone().setY(player.pos.y + 1), new THREE.Color(2, 2, 2.4), 40);
    mount = null;
  }
  if (!id) return;
  mount = createMount(id);
  scene.add(mount.group);
  effects.portal(player.pos.clone());
  audio.chime();
  cam.dist = Math.max(cam.dist, 11);
}

function openMounts() {
  if (!started || isModalOpen()) return;
  if (minigames.active) return toast('미니게임 중에는 탈것을 탈 수 없어요');
  const grid = el('div', { class: 'tp-grid' });
  for (const [id, m] of Object.entries(MOUNTS)) {
    const b = el('button', { type: 'button', class: `tp-dest${mount?.id === id ? ' sel' : ''}` },
      el('span', { text: m.icon }),
      el('div', {}, el('b', { text: m.name }), el('small', { style: 'display:block;color:var(--muted);font-size:12px', text: m.desc })));
    b.addEventListener('click', () => { closeModal(); setMount(id); toast(`${m.icon} ${m.name}에 탔어요! (R 로 내리기)`, 2200); });
    grid.append(b);
  }
  const off = el('button', { class: 'btn-ghost', type: 'button', text: '내리기' });
  off.addEventListener('click', () => { closeModal(); setMount(null); });
  openModal(
    el('h2', { text: '🦌 탈것' }),
    el('p', { class: 'lead', text: coarse ? '탈것을 고르세요. 구름은 점프 버튼을 누르고 있으면 날아올라요.' : '탈것을 고르세요. Shift 로 더 빨리, 구름은 Space 를 누르고 있으면 날아오르고 Shift 로 내려가요.' }),
    grid,
    mount ? el('div', { class: 'row end', style: 'margin-top:12px' }, off) : null,
  );
}

/* ---------------------------------------------- 텔레포트 */
let snapCamera = false;

function teleportPoints() {
  // 장소 안쪽(광장 중심 방향)으로 조금 떨어진 자리에 내린다
  const near = (p, back) => {
    const v = new THREE.Vector3(p.x, 0, p.z);
    const len = v.length();
    return len > 1e-3 ? v.multiplyScalar(Math.max(0, len - back) / len) : v.set(0, 0, 8);
  };
  const spot = (id) => world.hotspots.find((h) => h.id === id)?.pos;
  // [아이콘, 이름, 도착 위치, 도착해서 바라볼 곳]
  const at = (icon, name, target, back) => [icon, name, near(target, back), target.clone()];
  const list = [
    ['🎄', '크리스마스 트리', new THREE.Vector3(0, 0, 9), new THREE.Vector3(0, 0, 0)],
    at('💌', '카드 우체통', spot('card'), 2.6),
    at('✉️', '산타의 책상', spot('letter'), 2.8),
    at('🏮', '소원 우물', spot('wish'), 3),
    at('🛷', '썰매 종', spot('sleigh'), 2.6),
    at('🎆', '불꽃놀이', spot('fireworks'), -2),
    at('🧝', '요정 꾸미기 거울', spot('mirror'), -2),
    at('🎁', '선물 받기', spot('gifts'), -2.2),
    at('☃️', '눈덩이 과녁', spot('snowball'), -2.2),
    at('⚔️', '눈싸움 결투', spot('duel'), -2.2),
    at('🔮', '마왕의 구슬', spot('boss'), -2.4),
    at('🎠', '회전목마', world.landmarks.carousel, 8),
    at('🎡', '대관람차', world.landmarks.ferris, 16),
  ];
  for (const n of npcs) {
    const p = n.elf.position;
    list.push(['✨', `요정 ${n.name}`, new THREE.Vector3(p.x + 1.4, 0, p.z + 1.4), p.clone()]);
  }
  return list;
}

function teleportTo(dest, look) {
  closeModal();
  effects.portal(player.pos.clone());
  audio.magic();
  // 포털이 열린 뒤 이동
  setTimeout(() => {
    player.pos.copy(dest);
    player.vel.set(0, 0, 0);
    player.vy = 0;
    collide(player.pos, 0.45);
    player.pos.y = heightAt(player.pos.x, player.pos.z);
    // 카메라가 목적지를 바라보도록 플레이어 뒤에 둔다
    const lx = look.x - player.pos.x, lz = look.z - player.pos.z;
    cam.yaw = Math.hypot(lx, lz) > 0.1 ? Math.atan2(-lx, -lz) : Math.atan2(player.pos.x, player.pos.z);
    player.facing = Math.atan2(-Math.sin(cam.yaw), -Math.cos(cam.yaw));
    cam.target.set(player.pos.x, player.pos.y + 1.5, player.pos.z);
    snapCamera = true;
    effects.portal(player.pos.clone());
    audio.chime();
  }, 450);
}

function openTeleport() {
  if (!started || isModalOpen()) return;
  if (minigames.active) return toast('미니게임 중에는 텔레포트할 수 없어요');
  const grid = el('div', { class: 'tp-grid' });
  for (const [icon, name, pos, look] of teleportPoints()) {
    const b = el('button', { type: 'button', class: 'tp-dest' }, el('span', { text: icon }), name);
    b.addEventListener('click', () => teleportTo(pos, look));
    grid.append(b);
  }
  openModal(
    el('h2', { text: '🌀 텔레포트' }),
    el('p', { class: 'lead', text: '가고 싶은 곳을 고르면 포털을 타고 바로 이동해요. (단축키 T)' }),
    grid,
  );
}

function openHelp() {
  const rows = coarse
    ? [['이동', '왼쪽 조이스틱'], ['시점', '화면 드래그'], ['점프', '점프 버튼'], ['상호작용', '노란 버튼']]
    : [['이동', 'WASD / 방향키 (Shift 달리기)'], ['시점', '마우스 드래그 · 휠 확대'], ['점프', 'Space'], ['상호작용', 'E / Enter'], ['음악', 'M']];
  openModal(
    el('h2', { text: '❓ 마을 안내' }),
    el('div', { class: 'help-grid' }, ...rows.flatMap(([a, b]) => [el('b', { text: a }), el('span', { text: b })])),
    el('p', { class: 'lead', style: 'margin-top:16px', text: '광장 곳곳의 빛나는 표지판으로 가면 카드 쓰기, 산타에게 편지, 소원 등, 불꽃놀이, 산타 썰매, 트리 불빛 바꾸기를 할 수 있어요.' }),
  );
}

function toggleMusic() {
  const on = audio.toggleMusic();
  $('btnMusic').classList.toggle('off', !on);
  toast(on ? '🎵 음악 켜짐' : '🔇 음악 꺼짐', 1200);
}
$('btnMusic').addEventListener('click', toggleMusic);
$('btnElf').addEventListener('click', openElfModal);
$('btnHelp').addEventListener('click', openHelp);
$('btnTeleport').addEventListener('click', openTeleport);
$('btnMount').addEventListener('click', openMounts);
$('btnQuality').addEventListener('click', () => {
  lowQuality = !lowQuality;
  store.set('lowQuality', lowQuality);
  world.setShadowQuality(lowQuality);
  resize();
  bloom.strength = lowQuality ? 0.7 : 0.85;
  $('btnQuality').classList.toggle('off', lowQuality);
  toast(lowQuality ? '그래픽: 가볍게 (빠름)' : '그래픽: 최고 품질', 1500);
});
$('btnQuality').classList.toggle('off', lowQuality);

$('enterBtn').addEventListener('click', () => {
  audio.init();
  started = true;
  intro = 1;
  $('splash').classList.add('fade');
  $('hud').hidden = false;
  setTimeout(() => ($('splash').hidden = true), 1000);
  setTimeout(() => toast(coarse ? '조이스틱으로 걸어서 빛나는 표지판을 찾아가 보세요' : 'WASD로 걸어서 빛나는 표지판을 찾아가 보세요', 4200), 2600);
});

/* ================================================================ 업데이트 */
const tmp = new THREE.Vector3();
const fwd = new THREE.Vector3();
const right = new THREE.Vector3();
const clock = new THREE.Clock();

function collide(p, radius) {
  for (const c of world.colliders) {
    const dx = p.x - c.x, dz = p.z - c.z;
    const min = c.r + radius;
    const d2 = dx * dx + dz * dz;
    if (d2 < min * min && d2 > 1e-8) {
      const d = Math.sqrt(d2);
      p.x = c.x + (dx / d) * min;
      p.z = c.z + (dz / d) * min;
    }
  }
  const r = Math.hypot(p.x, p.z);
  if (r > 140) p.multiplyScalar(140 / r);
}

function lerpAngle(a, b, t) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

function updatePlayer(dt) {
  let ix = 0, iy = 0;
  if (started && !isModalOpen() && !minigames.locksMovement) {
    if (keys.has('KeyW') || keys.has('ArrowUp')) iy += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) iy -= 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1;
    ix += joy.x;
    iy -= joy.y;
  }
  const len = Math.hypot(ix, iy);
  if (len > 1) { ix /= len; iy /= len; }
  fwd.set(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw));
  right.set(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
  if (mount && minigames.active) setMount(null);
  const run = keys.has('ShiftLeft') || keys.has('ShiftRight') || Math.hypot(joy.x, joy.y) > 0.95;
  const speed = mount ? (run && !mount.fly ? mount.run : mount.speed) : run ? 9 : 5.2;
  tmp.copy(fwd).multiplyScalar(iy).addScaledVector(right, ix).multiplyScalar(speed);
  const k = 1 - Math.exp(-dt * (mount ? mount.accel : player.grounded || mount?.fly ? 12 : 3));
  player.vel.x += (tmp.x - player.vel.x) * k;
  player.vel.z += (tmp.z - player.vel.z) * k;
  const before = player.pos.clone();
  player.pos.x += player.vel.x * dt;
  player.pos.z += player.vel.z * dt;
  const groundHere = heightAt(player.pos.x, player.pos.z);
  // 구름을 타고 높이 날면 건물 위를 지나간다
  if (!(mount?.fly && player.pos.y - groundHere > 5)) collide(player.pos, mount ? 0.8 : 0.45);

  const ground = heightAt(player.pos.x, player.pos.z);
  if (mount?.fly) {
    const up = (keys.has('Space') || jumpHeld) && started && !isModalOpen();
    const down = keys.has('ShiftLeft') || keys.has('ShiftRight');
    const wantVy = up ? 6.5 : down ? -7 : -1.8;
    player.vy += (wantVy - player.vy) * (1 - Math.exp(-dt * 4));
    player.pos.y = Math.min(45, player.pos.y + player.vy * dt);
    player.grounded = player.pos.y <= ground + 0.01;
  } else {
    player.vy -= 22 * dt;
    player.pos.y += player.vy * dt;
  }
  if (player.pos.y <= ground) {
    if (!player.grounded && player.vy < -4) audio.step();
    player.pos.y = ground;
    player.vy = 0;
    player.grounded = true;
    player.airJumps = 0;
  }

  const hs = Math.hypot(player.vel.x, player.vel.z);
  if (hs > 0.3) player.facing = lerpAngle(player.facing, Math.atan2(player.vel.x, player.vel.z), 1 - Math.exp(-dt * 12));
  elf.position.copy(player.pos);
  elf.rotation.y = player.facing;
  if (player.flip > 0 && !mount) {
    player.flip = Math.max(0, player.flip - dt * 2.4);
    elf.rotation.x = (1 - player.flip) * Math.PI * 2;
    elf.position.y += Math.sin((1 - player.flip) * Math.PI) * 0.5;
  } else {
    elf.rotation.x = 0;
    if (player.grounded) player.flip = 0;
  }
  if (mount) {
    // 탈것 위에 앉은 자세
    elf.position.y += mount.seat + (mount.fly ? Math.sin(clock.elapsedTime * 2) * 0.05 : 0);
    animateElf(elf, dt, 0, false);
    const u = elf.userData;
    u.legs[0].rotation.x = u.legs[1].rotation.x = -1.35;
    u.arms[0].rotation.x = u.arms[1].rotation.x = -0.7;
    u.body.position.y = 0;
    mount.group.position.copy(player.pos);
    if (mount.fly) mount.group.position.y += Math.sin(clock.elapsedTime * 2) * 0.05;
    mount.group.rotation.y = player.facing;
    mount.group.rotation.z = mount.id === 'sled' ? THREE.MathUtils.clamp((player.vel.x * Math.cos(player.facing) - player.vel.z * Math.sin(player.facing)) * -0.03, -0.25, 0.25) : 0;
    mount.animate(clock.elapsedTime, hs);
    if (mount.id === 'sled' && hs > 4 && player.grounded && Math.random() < 0.6) {
      effects.sparkle(player.pos.clone().addScaledVector(new THREE.Vector3(Math.sin(player.facing), 0, Math.cos(player.facing)), -1).setY(player.pos.y + 0.2), new THREE.Color(1.1, 1.15, 1.3), 3);
    }
    if (mount.fly && hs > 1 && Math.random() < 0.5) effects.sparkle(player.pos.clone().setY(player.pos.y + 0.2), new THREE.Color(2.4, 2.1, 1.2), 1);
  } else {
    animateElf(elf, dt, Math.min(1, hs / 5.2), !player.grounded);
  }

  if (player.grounded && mount?.id !== 'sled') {
    player.stepDist += before.distanceTo(player.pos);
    if (player.stepDist > (mount ? 2.2 : run ? 1.6 : 1.1)) { player.stepDist = 0; audio.step(); }
  }

  // 가까운 상호작용 지점
  let best = null, bestD = Infinity;
  for (const h of world.hotspots) {
    const d = Math.hypot(player.pos.x - h.pos.x, player.pos.z - h.pos.z);
    // 트리는 범위가 넓어서, 가까운 다른 지점이 있으면 그쪽을 먼저 고른다
    const eff = h.ring ? d - h.ring + 2 : d;
    if (d < h.radius && eff < bestD) { best = h; bestD = eff; }
  }
  setActiveSpot(started && !minigames.active ? best : null);
}

function updateNpcs(dt, t) {
  for (const n of npcs) {
    const e = n.elf;
    // 이름표는 가까이 있는 요정만 보이게
    const dCam = e.position.distanceTo(camera.position);
    n.tag.material.opacity = THREE.MathUtils.clamp(Math.min((16 - dCam) / 5, (dCam - 3) / 2), 0, 1);
    n.tag.visible = n.tag.material.opacity > 0;
    if (n.dueling) continue;
    const dPlayer = e.position.distanceTo(player.pos);
    if (dPlayer < 3.5) {
      e.rotation.y = lerpAngle(e.rotation.y, Math.atan2(player.pos.x - e.position.x, player.pos.z - e.position.z), 1 - Math.exp(-dt * 6));
      animateElf(e, dt, 0, false, 1);
      continue;
    }
    if (n.wait > 0) {
      n.wait -= dt;
      animateElf(e, dt, 0);
      if (n.wait <= 0) {
        // 마왕이 깨어나 있으면 광장 바깥쪽으로 도망친다
        const a = Math.random() * Math.PI * 2, r = world.panic ? 23 + Math.random() * 4 : 8 + Math.random() * 14;
        n.target.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      }
      continue;
    }
    tmp.subVectors(n.target, e.position).setY(0);
    const d = tmp.length();
    if (d < 0.4) { n.wait = 2 + Math.random() * 5; continue; }
    tmp.multiplyScalar((world.panic ? 4.2 : n.speed) / d);
    e.position.addScaledVector(tmp, dt);
    collide(e.position, 0.4);
    e.rotation.y = lerpAngle(e.rotation.y, Math.atan2(tmp.x, tmp.z), 1 - Math.exp(-dt * 8));
    animateElf(e, dt, n.speed / 5.2);
  }
}

const introFrom = new THREE.Vector3(26, 34, 62);
const desired = new THREE.Vector3();

function updateCamera(dt) {
  cam.target.lerp(tmp.set(player.pos.x, player.pos.y + 1.5 + (cam.lookUp || 0), player.pos.z), 1 - Math.exp(-dt * 6));
  const cp = Math.cos(cam.pitch);
  desired.set(
    cam.target.x + Math.sin(cam.yaw) * cp * cam.dist,
    cam.target.y + Math.sin(cam.pitch) * cam.dist,
    cam.target.z + Math.cos(cam.yaw) * cp * cam.dist,
  );
  const floor = heightAt(desired.x, desired.z) + 0.6;
  if (desired.y < floor) desired.y = floor;
  if (intro > 0) {
    intro = Math.max(0, intro - dt / 3.2);
    const e = intro * intro * (3 - 2 * intro);
    camera.position.lerpVectors(desired, introFrom, e);
    camera.lookAt(tmp.lerpVectors(cam.target, new THREE.Vector3(0, 8, 0), e));
    return;
  }
  if (snapCamera) { camera.position.copy(desired); snapCamera = false; }
  camera.position.lerp(desired, 1 - Math.exp(-dt * 10));
  // 큰 마법이 터지면 화면이 흔들린다
  if (cam.shake > 0) {
    camera.position.add(tmp.set((Math.random() - 0.5), (Math.random() - 0.5), (Math.random() - 0.5)).multiplyScalar(cam.shake * 0.6));
    cam.shake = Math.max(0, cam.shake - dt * 2.2);
  }
  camera.lookAt(cam.target);
}

function loop() {
  const dt = Math.min(0.05, clock.getDelta());
  const t = clock.elapsedTime;
  if (fireworksCool > 0) fireworksCool -= dt;
  updatePlayer(dt);
  updateNpcs(dt, t);
  if (started) updateCamera(dt);
  else {
    const a = t * 0.05;
    camera.position.set(Math.sin(a) * 62, 30, Math.cos(a) * 62);
    camera.lookAt(0, 7, 0);
    introFrom.copy(camera.position);
  }
  world.update(t, dt, camera);
  if (!isModalOpen()) minigames.update(dt, t);
  // 미니게임 중에는 안내 라벨이 화면을 가리지 않게 숨긴다
  for (const h of world.hotspots) h.sprite.visible = !minigames.active;
  effects.update(dt, t);
  snow.update(t, camera.position, renderer.getPixelRatio());
  grade.uniforms.uTime.value = t % 100;
  composer.render(dt);
}

if (new URLSearchParams(location.search).has('debug')) window.__game = { player, cam, npcs, get minigames() { return minigames; }, debugTargets: () => minigames.debugTargets(), get effects() { return effects; }, get world() { return world; } };

build().catch((err) => {
  console.error(err);
  $('enterBtn').textContent = '3D를 불러오지 못했어요 (WebGL 확인)';
});
