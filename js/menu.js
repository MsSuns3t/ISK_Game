import { Button } from './utils/button.js';

export function createMenu({ canvas, navigate }) {
  const width = 280;
  const x = (canvas.width - width) / 2;
  const buttons = [
    new Button({ x, y: canvas.height / 2 - 70, width, height: 60,
      label: 'Rekenen', onClick: () => navigate('map') }),
    new Button({ x, y: canvas.height / 2 + 10, width, height: 60,
      label: 'Taal (later)', disabled: true })
  ];

  return {
    render(ctx) {
      ctx.fillStyle = '#f8f7fc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#29324b';
      ctx.textAlign = 'center';
      ctx.font = 'bold 42px sans-serif';
      ctx.fillText('Rekenreis', canvas.width / 2, 150);
      ctx.fillStyle = '#777c91';
      ctx.font = '19px sans-serif';
      ctx.fillText('Oefen met rekenen. Stap voor stap.', canvas.width / 2, 187);
      buttons.forEach(button => button.render(ctx));
    },
    handleClick(x, y) {
      buttons.some(button => button.handleClick(x, y));
    }
  };
}
