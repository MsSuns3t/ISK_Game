import { Button } from './utils/button.js';

// Pas hier de tekst en knoppen van het startscherm aan.
const MENU_CONFIG = {
  title: 'Rekenreis',
  subtitle: 'Oefen met rekenen. Stap voor stap.',
  backgroundColor: '#f8f7fc',
  titleColor: '#29324b',
  subtitleColor: '#777c91',
  buttonWidth: 280,
  buttonHeight: 60,
  firstButtonOffset: -70,
  buttonGap: 80,
  buttons: [
    { label: 'Rekenen', screen: 'map' },
    { label: 'Taal (later)', disabled: true }
  ]
};

export function createMenu({ canvas, navigate }) {
  const x = (canvas.width - MENU_CONFIG.buttonWidth) / 2;
  const firstButtonY = canvas.height / 2 + MENU_CONFIG.firstButtonOffset;
  const buttons = MENU_CONFIG.buttons.map((item, index) =>
    new Button({
      x,
      y: firstButtonY + index * MENU_CONFIG.buttonGap,
      width: MENU_CONFIG.buttonWidth,
      height: MENU_CONFIG.buttonHeight,
      label: item.label,
      onClick: item.screen ? () => navigate(item.screen) : undefined,
      disabled: item.disabled
    }));

  return {
    render(ctx) {
      ctx.fillStyle = MENU_CONFIG.backgroundColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = MENU_CONFIG.titleColor;
      ctx.textAlign = 'center';
      ctx.font = 'bold 42px sans-serif';
      ctx.fillText(MENU_CONFIG.title, canvas.width / 2, 150);
      ctx.fillStyle = MENU_CONFIG.subtitleColor;
      ctx.font = '19px sans-serif';
      ctx.fillText(MENU_CONFIG.subtitle, canvas.width / 2, 187);
      buttons.forEach(button => button.render(ctx));
    },
    handleClick(x, y) {
      buttons.some(button => button.handleClick(x, y));
    }
  };
}
