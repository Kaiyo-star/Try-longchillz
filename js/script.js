/* ---------- Flavour carousel ---------- */
// Each flavour has its own colours, decorations and one-liner. Edit them here.
// decor = the six shapes around the bottle: top, bottom, upper left, right, middle left, lower right
const flavours = [
  { name: 'Oren (orange)', img: 'assets/img/oren.png',
    line: 'OREN. LAST TIME FIGHT WITH COUSIN FOR THIS ONE.',
    theme: '#f99b53', dot: '#ffb545', accent: '#52c3be', flower: '#ffdd55',
    decor: ['orange', 'orange', 'leaf', 'leaf', 'flower', 'flower'] },
  { name: 'Sarsi', img: 'assets/img/sarsi.png',
    line: 'SARSI. SMELL LIKE UBAT, BUT WHO CARES LAH.',
    theme: '#8e3226', dot: '#b4513a', accent: '#e8a23a', flower: '#f3c987',
    decor: ['root', 'root', 'leaf', 'leaf', 'flower', 'flower'] },
  { name: 'Ais Krim Soda', img: 'assets/img/ais-krim-soda.png',
    line: 'AIS KRIM SODA. ADD ONE SCOOP, CONFIRM SHIOK.',
    theme: '#5b93d6', dot: '#86b4ea', accent: '#f47421', flower: '#fff1b8',
    decor: ['scoop', 'scoop', 'cherry', 'cherry', 'flower', 'flower'] },
  { name: 'Anggur (grape)', img: 'assets/img/anggur.png',
    line: 'ANGGUR. FASTER TAKE, LATER HABIS.',
    theme: '#8e4fb8', dot: '#b277d8', accent: '#e85fa8', flower: '#e7c4ff',
    decor: ['grapes', 'grapes', 'leaf', 'leaf', 'flower', 'flower'] },
  { name: 'Buah-Buahan (mixed fruit)', img: 'assets/img/buah-buahan.png',
    line: 'BUAH-BUAHAN. CANNOT CHOOSE? TAKE THIS LAH.',
    theme: '#3f9d5a', dot: '#69bd78', accent: '#f47421', flower: '#d9f27a',
    decor: ['melon', 'orange', 'strawberry', 'grapes', 'cherry', 'flower'] }
];

const bottle = document.getElementById('bottle');
const statusText = document.getElementById('flavour-status');
const carousel = document.querySelector('.carousel');
let current = 0;
let busy = false;
const line = document.getElementById('flavour-line');
const slots = [...document.querySelectorAll('.slot use')];

function applyTheme(f) {
  const root = document.documentElement.style;
  root.setProperty('--theme', f.theme);
  root.setProperty('--dot-theme', f.dot);
  root.setProperty('--accent', f.accent);
  root.setProperty('--flower', f.flower);
  slots.forEach((use, i) => use.setAttribute('href', '#d-' + f.decor[i]));
  line.textContent = f.line;
}

flavours.forEach(f => { new Image().src = f.img; }); // preload

function changeFlavour(step) {
  if (busy) return;
  busy = true;
  current = (current + step + flavours.length) % flavours.length;
  const flavour = flavours[current];

  bottle.classList.add(step > 0 ? 'out-left' : 'out-right');
  carousel.classList.add('swapping');
  setTimeout(() => {
    applyTheme(flavour);
    carousel.classList.remove('swapping');
    bottle.src = flavour.img;
    bottle.alt = flavour.name + ' soda bottle';
    statusText.textContent = flavour.name;
    // jump to the opposite side, then slide back in
    bottle.classList.add('no-anim');
    bottle.classList.remove('out-left', 'out-right');
    bottle.classList.add(step > 0 ? 'out-right' : 'out-left');
    void bottle.offsetWidth;
    bottle.classList.remove('no-anim', 'out-left', 'out-right');
    busy = false;
  }, 220);
}

document.querySelector('.prev').addEventListener('click', () => changeFlavour(-1));
document.querySelector('.next').addEventListener('click', () => changeFlavour(1));
carousel.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') changeFlavour(-1);
  if (e.key === 'ArrowRight') changeFlavour(1);
});

let startX = null;
carousel.addEventListener('pointerdown', e => { startX = e.clientX; });
carousel.addEventListener('pointerup', e => {
  if (startX !== null && Math.abs(e.clientX - startX) > 40) changeFlavour(e.clientX < startX ? 1 : -1);
  startX = null;
});

/* ---------- Review cards: one at a time, arrows to move ---------- */
const cards = document.querySelector('.cards');
const cardList = [...cards.children];
const slider = document.querySelector('.review-slider');
let shown = 0;

function markCenter() {
  const middle = cards.getBoundingClientRect().left + cards.clientWidth / 2;
  const distance = c => Math.abs(c.getBoundingClientRect().left + c.offsetWidth / 2 - middle);
  const nearest = cardList.reduce((a, b) => (distance(b) < distance(a) ? b : a));
  shown = cardList.indexOf(nearest);
  cardList.forEach(c => c.classList.toggle('center', c === nearest));
}
function showCard(index, behavior) {
  // goes round: after the last comment comes the first
  const card = cardList[(index + cardList.length) % cardList.length];
  cards.scrollTo({ left: card.offsetLeft - (cards.clientWidth - card.offsetWidth) / 2, behavior });
}
const motion = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

slider.querySelector('.prev').addEventListener('click', () => showCard(shown - 1, motion()));
slider.querySelector('.next').addEventListener('click', () => showCard(shown + 1, motion()));
cards.addEventListener('scroll', markCenter, { passive: true });
window.addEventListener('resize', () => showCard(shown, 'auto'));
showCard(0, 'auto');
markCenter();

/* ---------- Underline the current section in the menu ---------- */
const navLinks = [...document.querySelectorAll('.nav a')];
function updateNav() {
  const line = window.innerHeight * 0.4;
  let active = navLinks[0];
  navLinks.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section.getBoundingClientRect().top <= line) active = link;
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) active = navLinks[navLinks.length - 1];
  navLinks.forEach(l => l.classList.toggle('active', l === active));
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

/* ---------- TikTok video ---------- */
// PASTE YOUR LINK HERE, the full kind: https://www.tiktok.com/@name/video/1234567890123456789
const TIKTOK_LINK = 'https://www.tiktok.com/@longchillz.my/video/7714971934693281044';

const phone = document.querySelector('.phone');
const screenBox = phone.querySelector('.screen');
const soundBtn = phone.querySelector('.sound');
const videoId = (TIKTOK_LINK.match(/(?:video|v1)\/(\d+)/) || [])[1];

if (videoId) {
  const player = document.createElement('iframe');
  // No "muted=1" here: TikTok then refuses to unmute. We mute by message instead.
  player.src = 'https://www.tiktok.com/player/v1/' + videoId +
    '?autoplay=1&loop=1&controls=0&rel=0&music_info=0&description=0';
  player.allow = 'autoplay; encrypted-media';
  player.title = 'Long-Chillz on TikTok';

  let soundOn = false;
  const send = type =>
    player.contentWindow.postMessage({ type, 'x-tiktok-player': true }, 'https://www.tiktok.com');

  function showSound() {
    soundBtn.textContent = soundOn ? 'SOUND ON' : 'SOUND OFF';
    soundBtn.setAttribute('aria-pressed', soundOn);
  }

  window.addEventListener('message', e => {
    if (e.source !== player.contentWindow || !e.data || !e.data['x-tiktok-player']) return;
    const { type, value } = e.data;
    const blocked = type === 'onPlayerError' && value && value.errorCode === 3002;
    if (type === 'onPlayerReady' || blocked) {
      soundOn = false;
      send('mute');
      send('play');
      soundBtn.disabled = false;
      showSound();
    }
  });

  soundBtn.addEventListener('click', () => {
    soundOn = !soundOn;
    send(soundOn ? 'unMute' : 'mute');
    send('play');
    showSound();
  });

  phone.classList.add('live');
  screenBox.querySelector('.watch').remove();
  screenBox.appendChild(player);

  // shrink the 325px-wide player to fit the phone screen at any size
  new ResizeObserver(() => {
    player.style.transform = 'scale(' + screenBox.clientWidth / 325 + ')';
  }).observe(screenBox);
}
