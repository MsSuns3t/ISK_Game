import { Button } from './utils/button.js';

export function createGame({ canvas, navigate }) {
  let levelId = null;
  const back = new Button({ x: 20, y: 20, width: 120, height: 48,
    label: 'Terug', onClick: () => navigate('map') });

  return {
    enter(data) {
      levelId = data.levelId;
      // TODO: Initialize the selected level.
    },
    update(dt) {
      // TODO: Update gameplay. dt is elapsed time in seconds.
    },
    render(ctx) {
      back.render(ctx);
      ctx.fillStyle = '#333333';
      ctx.font = '24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`Level ${levelId}`, canvas.width / 2, canvas.height / 2);
      // TODO: Render gameplay.
    },
    handleClick(x, y) {
      if (back.handleClick(x, y)) return;
      // TODO: Handle gameplay input.
    },
    exit() {
      levelId = null;
      // TODO: Clean up level-specific resources.
    }
  };
}
