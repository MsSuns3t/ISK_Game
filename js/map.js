import { maps } from './levels.js';
import { getCompletedLevels } from './progress.js';

const colors = {
  ink: '#29324b',
  purple: '#7256c9',
  green: '#43a77b',
  yellow: '#ffc857',
  pale: '#f5f2ff',
  muted: '#8a8fa3'
};

// Pas hier de teksten en plaats van onderdelen op de levelkaart aan.
const MAP_CONFIG = {
  title: 'Kies een kaart',
  instruction: 'Maak de levels af om verder te gaan.',
  backLabel: 'Terug',
  progressLabel: (done, total) => `${done} van ${total} klaar`,
  startLabel: 'Tik om te starten',
  lockedLabel: 'Nog niet open',
  completeLabel: 'Klaar!',
  examLabel: 'EXAMEN',
  tab: { y: 38, width: 190, height: 48, gap: 12, right: 42 },
  back: { x: 42, y: 104, width: 120, height: 42 },
  progress: { x: 44, y: 258, width: 872, height: 10 },
  world: { x: 42, y: 276, width: 876, height: 232 },
  levelNodes: [
    { x: 130, y: 370 },
    { x: 365, y: 325 },
    { x: 600, y: 370 },
    { x: 835, y: 325 }
  ],
  palettes: [
    ['#e9f4e9', '#d2e7d5', '#b9dbbf'],
    ['#e7eff9', '#cdddf2', '#b3c9e8'],
    ['#f5eafa', '#ead8f1', '#dbbfe8']
  ]
};

export function createMap({ canvas, navigate, isDebugMode = () => false }) {
  let selectedMap = 0;
  let notice = '';
  let noticeTimer = 0;
  const hitAreas = [];

  function firstLevelId(mapIndex) {
    return maps.slice(0, mapIndex)
      .reduce((total, previousMap) => total + previousMap.levels.length, 0) + 1;
  }

  function completedCount(mapIndex) {
    const done = getCompletedLevels();
    const firstId = firstLevelId(mapIndex);
    return maps[mapIndex].levels.filter((_, index) =>
      done.includes(firstId + index)).length;
  }

  function isMapUnlocked(mapIndex) {
    return mapIndex === 0 ||
      completedCount(mapIndex - 1) === maps[mapIndex - 1].levels.length;
  }

  function showNotice(message) {
    notice = message;
    noticeTimer = 3;
  }

  return {
    update(dt) {
      if (noticeTimer > 0) {
        noticeTimer = Math.max(0, noticeTimer - dt);
        if (noticeTimer === 0) notice = '';
      }
    },
    render(ctx) {
      hitAreas.length = 0;
      ctx.fillStyle = '#f8f7fc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = colors.ink;
      ctx.font = 'bold 31px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(MAP_CONFIG.title, 42, 52);
      ctx.font = '16px sans-serif';
      ctx.fillStyle = colors.muted;
      ctx.fillText(MAP_CONFIG.instruction, 44, 80);

      const back = MAP_CONFIG.back;
      drawButton(ctx, back.x, back.y, back.width, back.height, MAP_CONFIG.backLabel, '#e7e2f5', colors.ink);
      hitAreas.push({ x: back.x, y: back.y, w: back.width, h: back.height, action: () => navigate('menu') });

      const tab = MAP_CONFIG.tab;
      const tabsLeft = canvas.width - (maps.length * tab.width + (maps.length - 1) * tab.gap) - tab.right;
      maps.forEach((map, index) => {
        const x = tabsLeft + index * (tab.width + tab.gap);
        const unlocked = isDebugMode() || isMapUnlocked(index);
        drawButton(ctx, x, tab.y, tab.width, tab.height, `${map.title}${unlocked ? '' : '  🔒'}`,
          index === selectedMap ? colors.purple : '#e7e2f5',
          index === selectedMap ? '#ffffff' : colors.ink);
        hitAreas.push({ x, y: tab.y, w: tab.width, h: tab.height, action: () => {
          if (!unlocked) {
            showNotice(`Maak eerst alle levels van ${maps[index - 1].title} af.`);
            return;
          }
          selectedMap = index;
          notice = '';
        } });
      });

      const map = maps[selectedMap];
      const count = completedCount(selectedMap);
      ctx.textAlign = 'left';
      ctx.fillStyle = colors.ink;
      ctx.font = 'bold 23px sans-serif';
      ctx.fillText(map.title, 44, 184);
      ctx.font = '16px sans-serif';
      ctx.fillStyle = colors.muted;
      ctx.fillText(map.subtitle, 44, 209);
      ctx.font = '14px sans-serif';
      ctx.fillText(map.learning, 44, 235);
      ctx.textAlign = 'right';
      ctx.fillText(MAP_CONFIG.progressLabel(count, map.levels.length), canvas.width - 44, 184);
      if (isDebugMode()) {
        ctx.fillStyle = colors.purple;
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText('DEBUG AAN · voortgang wordt niet opgeslagen', canvas.width - 44, 208);
      }
      ctx.textAlign = 'left';

      const progress = MAP_CONFIG.progress;
      drawProgress(ctx, progress.x, progress.y, progress.width, progress.height, count / map.levels.length);
      drawWorld(ctx, selectedMap);

      const done = getCompletedLevels();
      const currentGlobalId = firstLevelId(selectedMap);
      map.levels.forEach((level, index) => {
        const levelId = currentGlobalId + index;
        const isDone = done.includes(levelId);
        const unlocked = isDebugMode() || index === 0 || done.includes(levelId - 1);
        const node = MAP_CONFIG.levelNodes[index];
        const { x, y } = node;

        if (index < map.levels.length - 1) {
          const nextNode = MAP_CONFIG.levelNodes[index + 1];
          ctx.beginPath();
          ctx.setLineDash([8, 9]);
          ctx.strokeStyle = '#c9c1e2';
          ctx.lineWidth = 5;
          ctx.moveTo(x + 33, y);
          ctx.quadraticCurveTo((x + nextNode.x) / 2, 410 - y / 4, nextNode.x - 33, nextNode.y);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        ctx.beginPath();
        ctx.arc(x, y, 34, 0, Math.PI * 2);
        ctx.fillStyle = isDone ? colors.green : unlocked ? colors.yellow : '#d8d9e2';
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
        ctx.fillStyle = unlocked || isDone ? colors.ink : colors.muted;
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(index + 1), x, y + 1);
        ctx.textBaseline = 'alphabetic';

        if (index === map.levels.length - 1) {
          drawButton(ctx, x - 42, y - 59, 84, 22, MAP_CONFIG.examLabel, colors.purple, '#ffffff');
        }

        ctx.fillStyle = colors.ink;
        ctx.font = '15px sans-serif';
        ctx.fillText(level.title, x, y + 61);
        ctx.font = '13px sans-serif';
        ctx.fillStyle = isDone ? colors.green : unlocked ? colors.purple : colors.muted;
        ctx.fillText(isDone ? MAP_CONFIG.completeLabel :
          unlocked ? MAP_CONFIG.startLabel : MAP_CONFIG.lockedLabel, x, y + 81);

        hitAreas.push({ x: x - 43, y: y - 42, w: 86, h: 88, action: () => {
          if (!unlocked) {
            showNotice('Maak eerst het level hiervoor af.');
            return;
          }
          navigate('game', { levelId });
        } });
      });

      drawPerson(ctx, canvas.width - 76, 430);
      if (notice) {
        ctx.fillStyle = '#34284f';
        roundRect(ctx, 215, 462, 530, 50, 16);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '17px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(notice, 480, 493);
      }
    },
    handleClick(x, y) {
      const area = hitAreas.slice().reverse().find(item =>
        x >= item.x && x <= item.x + item.w && y >= item.y && y <= item.y + item.h);
      area?.action();
    }
  };
}

function drawButton(ctx, x, y, width, height, label, fill, text) {
  ctx.fillStyle = fill;
  roundRect(ctx, x, y, width, height, 14);
  ctx.fill();
  ctx.fillStyle = text;
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + width / 2, y + height / 2);
  ctx.textBaseline = 'alphabetic';
}

function drawProgress(ctx, x, y, width, height, progress) {
  ctx.fillStyle = '#e5e1ef';
  roundRect(ctx, x, y, width, height, 5);
  ctx.fill();
  if (progress > 0) {
    ctx.fillStyle = colors.green;
    roundRect(ctx, x, y, Math.max(height, width * progress), height, 5);
    ctx.fill();
  }
}

function drawWorld(ctx, variant) {
  const { x, y, width, height } = MAP_CONFIG.world;
  const palette = MAP_CONFIG.palettes[variant];
  ctx.fillStyle = palette[0];
  roundRect(ctx, x, y, width, height, 24);
  ctx.fill();
  ctx.fillStyle = palette[1];
  ctx.beginPath();
  ctx.ellipse(310, 420, 230, 112, 0, 0, Math.PI * 2);
  ctx.ellipse(690, 415, 270, 120, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = palette[2];
  ctx.beginPath();
  ctx.ellipse(170, 463, 100, 36, 0, 0, Math.PI * 2);
  ctx.ellipse(745, 468, 135, 32, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawPerson(ctx, x, y) {
  ctx.fillStyle = '#f5c69c';
  ctx.beginPath();
  ctx.arc(x, y - 26, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7256c9';
  roundRect(ctx, x - 19, y - 8, 38, 42, 13);
  ctx.fill();
  ctx.fillStyle = '#29324b';
  ctx.beginPath();
  ctx.arc(x - 6, y - 28, 2, 0, Math.PI * 2);
  ctx.arc(x + 6, y - 28, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#29324b';
  ctx.beginPath();
  ctx.arc(x, y - 24, 6, 0.2, Math.PI - 0.2);
  ctx.stroke();
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
}
