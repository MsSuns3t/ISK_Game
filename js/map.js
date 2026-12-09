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

export function createMap({ canvas, navigate }) {
  let selectedMap = 0;
  let notice = '';
  let noticeTimer = 0;
  const hitAreas = [];

  function completedCount(mapIndex) {
    const done = getCompletedLevels();
    return maps[mapIndex].levels.filter((_, index) =>
      done.includes(mapIndex * 4 + index + 1)).length;
  }

  function isMapUnlocked(mapIndex) {
    return mapIndex === 0 || completedCount(mapIndex - 1) === 4;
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
      ctx.fillText('Kies een kaart', 42, 52);
      ctx.font = '16px sans-serif';
      ctx.fillStyle = colors.muted;
      ctx.fillText('Maak de levels af om verder te gaan.', 44, 80);

      drawButton(ctx, 42, 104, 120, 42, 'Terug', '#e7e2f5', colors.ink);
      hitAreas.push({ x: 42, y: 104, w: 120, h: 42, action: () => navigate('menu') });

      const tabWidth = 190;
      const tabGap = 12;
      const tabsLeft = 960 - (maps.length * tabWidth + (maps.length - 1) * tabGap) - 42;
      maps.forEach((map, index) => {
        const x = tabsLeft + index * (tabWidth + tabGap);
        const unlocked = isMapUnlocked(index);
        drawButton(ctx, x, 38, tabWidth, 48, `${map.title}${unlocked ? '' : '  🔒'}`,
          index === selectedMap ? colors.purple : '#e7e2f5',
          index === selectedMap ? '#ffffff' : colors.ink);
        hitAreas.push({ x, y: 38, w: tabWidth, h: 48, action: () => {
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
      ctx.textAlign = 'right';
      ctx.fillText(`${count} van 4 klaar`, 916, 184);
      ctx.textAlign = 'left';

      drawProgress(ctx, 44, 222, 872, 10, count / 4);
      drawWorld(ctx, selectedMap);

      const done = getCompletedLevels();
      const nodes = [130, 365, 600, 835];
      const ys = [350, 305, 350, 305];
      const currentGlobalId = selectedMap * 4 + 1;
      map.levels.forEach((level, index) => {
        const levelId = currentGlobalId + index;
        const isDone = done.includes(levelId);
        const unlocked = index === 0 || done.includes(levelId - 1);
        const x = nodes[index];
        const y = ys[index];

        if (index < map.levels.length - 1) {
          ctx.beginPath();
          ctx.setLineDash([8, 9]);
          ctx.strokeStyle = '#c9c1e2';
          ctx.lineWidth = 5;
          ctx.moveTo(x + 33, y);
          ctx.quadraticCurveTo((x + nodes[index + 1]) / 2, 410 - y / 4, nodes[index + 1] - 33, ys[index + 1]);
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

        ctx.fillStyle = colors.ink;
        ctx.font = '15px sans-serif';
        ctx.fillText(level.title, x, y + 61);
        ctx.font = '13px sans-serif';
        ctx.fillStyle = isDone ? colors.green : unlocked ? colors.purple : colors.muted;
        ctx.fillText(isDone ? 'Klaar!' : unlocked ? 'Tik om te starten' : 'Nog niet open', x, y + 81);

        hitAreas.push({ x: x - 43, y: y - 42, w: 86, h: 88, action: () => {
          if (!unlocked) {
            showNotice('Maak eerst het level hiervoor af.');
            return;
          }
          navigate('game', { levelId });
        } });
      });

      drawPerson(ctx, 884, 430);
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
  const palettes = [
    ['#e9f4e9', '#d2e7d5', '#b9dbbf'],
    ['#e7eff9', '#cdddf2', '#b3c9e8'],
    ['#f5eafa', '#ead8f1', '#dbbfe8']
  ];
  const palette = palettes[variant];
  ctx.fillStyle = palette[0];
  roundRect(ctx, 42, 248, 876, 260, 24);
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
