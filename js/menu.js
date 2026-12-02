import { Button } from './utils/button.js';

export function createMenu({ canvas, navigate }) {
  const width = 280;
  const x = (canvas.width - width) / 2;
  const buttons = [
    new Button({ x, y: canvas.height / 2 - 70, width, height: 60,
      label: 'Rekenen', onClick: () => navigate('map') }),
    new Button({ x, y: canvas.height / 2 + 10, width, height: 60,
      label: 'Taal', disabled: true })
  ];

  return {
    render(ctx) {
      buttons.forEach(button => button.render(ctx));
    },
    handleClick(x, y) {
      buttons.some(button => button.handleClick(x, y));
    }
  };
}
