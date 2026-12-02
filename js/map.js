import { Button } from './utils/button.js';

export function createMap({ canvas, navigate }) {
  // Placeholder level for testing navigation. Replace with the real map.
  const buttons = [
    new Button({ x: 20, y: 20, width: 120, height: 48,
      label: 'Terug', onClick: () => navigate('menu') }),
    new Button({ x: canvas.width / 2 - 100, y: canvas.height / 2 - 30,
      width: 200, height: 60, label: 'Level 1',
      onClick: () => navigate('game', { levelId: 1 }) })
  ];

  return {
    render(ctx) {
      // TODO: Draw the map and level nodes.
      buttons.forEach(button => button.render(ctx));
    },
    handleClick(x, y) {
      buttons.some(button => button.handleClick(x, y));
    }
  };
}
