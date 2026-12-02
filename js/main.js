import { createMenu } from './menu.js';
import { createMap } from './map.js';
import { createGame } from './game.js';

const canvas = document.querySelector('#gameCanvas');
const ctx = canvas.getContext('2d');
let currentScreen;

// Shared navigation contract: navigate(screenName, optionalData).
const screens = {
  menu: createMenu({ canvas, navigate }),
  map: createMap({ canvas, navigate }),
  game: createGame({ canvas, navigate })
};

function navigate(name, data = {}) {
  if (!Object.hasOwn(screens, name)) throw new Error(`Unknown screen: ${name}`);
  currentScreen?.exit?.();
  currentScreen = screens[name];
  currentScreen.enter?.(data);
}

canvas.addEventListener('click', event => {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * canvas.width / rect.width;
  const y = (event.clientY - rect.top) * canvas.height / rect.height;
  currentScreen?.handleClick?.(x, y);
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
