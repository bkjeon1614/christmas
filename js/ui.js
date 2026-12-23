// 화면 UI: 모달, 토스트, 카드 링크 인코딩. 사용자 입력은 항상 textContent 로만 넣는다.

const $ = (id) => document.getElementById(id);

export function el(tag, attrs = {}, ...children) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k === 'text') e.textContent = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style') e.style.cssText = v;
    else e.setAttribute(k, v);
  }
  for (const c of children) if (c != null) e.append(c);
  return e;
}

let onCloseCb = null;
export function openModal(...nodes) {
  const body = $('modalBody');
  body.replaceChildren(...nodes);
  $('modal').hidden = false;
  document.exitPointerLock?.();
  const first = body.querySelector('input, textarea');
  if (first && matchMedia('(pointer: fine)').matches) setTimeout(() => first.focus(), 50);
}
export function closeModal() {
  $('modal').hidden = true;
  onCloseCb?.();
}
export function isModalOpen() {
  return !$('modal').hidden;
}
export function onModalClose(cb) {
  onCloseCb = cb;
}
$('modalClose').addEventListener('click', closeModal);
$('modal').addEventListener('pointerdown', (e) => {
  if (e.target.id === 'modal') closeModal();
});

let toastTimer;
export function toast(msg, ms = 2600) {
  const t = $('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), ms);
}

/* ---------------------------------------------- 카드 링크 */
export const CARD_DESIGNS = [
  { id: 'night', name: '눈 내리는 밤', css: 'design-night' },
  { id: 'red', name: '산타 레드', css: 'design-red' },
  { id: 'forest', name: '눈 덮인 숲', css: 'design-forest' },
];

const LIMIT = { to: 20, from: 20, msg: 300 };

export function encodeCard(card) {
  const bytes = new TextEncoder().encode(JSON.stringify(card));
  let s = '';
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeCard(str) {
  try {
    const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const o = JSON.parse(new TextDecoder().decode(bytes));
    const clean = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');
    const card = { to: clean(o.to, LIMIT.to), from: clean(o.from, LIMIT.from), msg: clean(o.msg, LIMIT.msg), d: clean(o.d, 10) };
    if (!CARD_DESIGNS.some((d) => d.id === card.d)) card.d = 'night';
    return card.msg ? card : null;
  } catch {
    return null;
  }
}

export function cardLink(card) {
  // file:// 에서는 location.origin 이 'null' 이라 href 에서 해시만 떼어 쓴다
  return `${location.href.split('#')[0]}#card=${encodeCard(card)}`;
}

export function showCard(card, onEnter) {
  const view = $('cardView');
  const c3 = $('card3d');
  c3.classList.remove('open');
  const design = CARD_DESIGNS.find((d) => d.id === card.d) || CARD_DESIGNS[0];
  $('ccFront').className = `cc-front ${design.css}`;
  $('ciTo').textContent = card.to ? `${card.to}에게` : '';
  $('ciMsg').textContent = card.msg;
  $('ciFrom').textContent = card.from ? `— ${card.from}` : '';
  view.hidden = false;
  c3.onclick = () => c3.classList.toggle('open');
  setTimeout(() => c3.classList.add('open'), 900);
  $('cardEnter').onclick = () => {
    view.hidden = true;
    onEnter?.();
  };
}

export const LIMITS = LIMIT;

/* ---------------------------------------------- 로컬 저장 (실패해도 동작) */
export const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem('snowglow.' + key);
      return v == null ? fallback : JSON.parse(v);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem('snowglow.' + key, JSON.stringify(value));
    } catch {
      /* 저장소를 쓸 수 없는 환경 */
    }
  },
};
