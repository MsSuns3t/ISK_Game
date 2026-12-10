import { createMenu } from './menu.js';
import { createMap } from './map.js';
import { createGame } from './game.js';

const canvasElement = document.querySelector('#gameCanvas');
const canvas = { width: 960, height: 540 };
const ctx = canvasElement.getContext('2d');
let currentScreen;
let debugMode = false;
let konamiIndex = 0;
const konamiCode = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight'
];
const debugSound = new Audio(new URL('../assets/sounds/debug mode enabled.mp3', import.meta.url));

function resizeCanvas() {
  const bounds = canvasElement.getBoundingClientRect();
  const scale = Math.max(window.devicePixelRatio || 1, bounds.width / canvas.width, 1);
  const pixelWidth = Math.round(canvas.width * scale);
  const pixelHeight = Math.round(canvas.height * scale);
  if (canvasElement.width !== pixelWidth || canvasElement.height !== pixelHeight) {
    canvasElement.width = pixelWidth;
    canvasElement.height = pixelHeight;
  }
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Shared navigation contract: navigate(screenName, optionalData).
const screens = {
  menu: createMenu({ canvas, navigate }),
  map: createMap({ canvas, navigate, isDebugMode: () => debugMode }),
  game: createGame({ canvas, navigate, isDebugMode: () => debugMode })
};

function navigate(name, data = {}) {
  if (!Object.hasOwn(screens, name)) throw new Error(`Unknown screen: ${name}`);
  currentScreen?.exit?.();
  currentScreen = screens[name];
  currentScreen.enter?.(data);
}

canvasElement.addEventListener('click', event => {
  const rect = canvasElement.getBoundingClientRect();
  const x = (event.clientX - rect.left) * canvas.width / rect.width;
  const y = (event.clientY - rect.top) * canvas.height / rect.height;
  currentScreen?.handleClick?.(x, y);
});

document.addEventListener('keydown', event => {
  if (currentScreen?.handleKeyDown?.(event.key)) event.preventDefault();
  if (debugMode) return;

  if (event.key === konamiCode[konamiIndex]) {
    konamiIndex += 1;
    if (konamiIndex === konamiCode.length) {
      debugMode = true;
      konamiIndex = 0;
      debugSound.currentTime = 0;
      debugSound.play().catch(error => {
        console.error('Het geluid voor debug mode kon niet worden afgespeeld.', error);
      });
    }
    return;
  }

  konamiIndex = event.key === konamiCode[0] ? 1 : 0;
});

let lastTime = performance.now();
function loop(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.1);
  lastTime = now;
  currentScreen?.update?.(dt);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  currentScreen?.render(ctx);
  ctx.restore();
  requestAnimationFrame(loop);
}

navigate('menu');
requestAnimationFrame(loop);
