const rainContainer = document.getElementById('rain');
const splashContainer = document.getElementById('splash');

const CONFIG = {
  dropCount: 200,
  minHeight: 15,
  maxHeight: 40,
  minDuration: 0.6,
  maxDuration: 1.4,
  minOpacity: 0.3,
  maxOpacity: 0.9,
  splashChance: 0.15,
};

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function createRaindrop() {
  const drop = document.createElement('div');
  drop.classList.add('raindrop');

  const height = random(CONFIG.minHeight, CONFIG.maxHeight);
  const duration = random(CONFIG.minDuration, CONFIG.maxDuration);
  const delay = random(0, duration);
  const opacity = random(CONFIG.minOpacity, CONFIG.maxOpacity);
  const sway = random(-8, 8);
  const left = random(0, 100);

  drop.style.left = `${left}%`;
  drop.style.height = `${height}px`;
  drop.style.setProperty('--drop-opacity', opacity);
  drop.style.setProperty('--sway-amount', `${sway}px`);
  drop.style.animationDuration = `${duration}s, ${duration * 2}s`;
  drop.style.animationDelay = `${delay}s, ${delay}s`;

  rainContainer.appendChild(drop);

  drop.addEventListener('animationiteration', () => {
    if (Math.random() < CONFIG.splashChance) {
      createSplash(left);
    }
  });

  return drop;
}

function createSplash(leftPercent) {
  const splash = document.createElement('div');
  splash.classList.add('splash');

  const bottom = random(0, 25);
  const size = random(4, 12);

  splash.style.left = `${leftPercent}%`;
  splash.style.bottom = `${bottom}%`;
  splash.style.width = `${size}px`;
  splash.style.height = `${size}px`;

  splashContainer.appendChild(splash);

  splash.addEventListener('animationend', () => splash.remove());
}

function initRain() {
  for (let i = 0; i < CONFIG.dropCount; i++) {
    createRaindrop();
  }
}

function handleResize() {
  const width = window.innerWidth;
  const count = width < 768 ? 120 : CONFIG.dropCount;

  rainContainer.innerHTML = '';
  splashContainer.innerHTML = '';

  for (let i = 0; i < count; i++) {
    createRaindrop();
  }
}

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(handleResize, 250);
});

initRain();

const scene = document.querySelector('.scene');
let isRainPaused = false;
let lastTapTime = 0;
const DOUBLE_TAP_DELAY = 300;

function toggleRainPause() {
  isRainPaused = !isRainPaused;
  scene.classList.toggle('rain-paused', isRainPaused);
}

scene.addEventListener('dblclick', toggleRainPause);

scene.addEventListener('touchend', (e) => {
  const now = Date.now();
  if (now - lastTapTime < DOUBLE_TAP_DELAY) {
    toggleRainPause();
    lastTapTime = 0;
    e.preventDefault();
  } else {
    lastTapTime = now;
  }
});
