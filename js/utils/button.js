export class Button {
  constructor({ x, y, width, height, label, onClick, disabled = false }) {
    Object.assign(this, { x, y, width, height, label, onClick, disabled });
  }

  render(ctx) {
    ctx.save();
    ctx.fillStyle = this.disabled ? '#b5b5b5' : '#2563eb';
    ctx.fillRect(this.x, this.y, this.width, this.height);
    ctx.fillStyle = '#ffffff';
    ctx.font = '22px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.label, this.x + this.width / 2, this.y + this.height / 2);
    ctx.restore();
  }

  handleClick(x, y) {
    if (this.disabled) return false;
    if (x < this.x || x > this.x + this.width ||
        y < this.y || y > this.y + this.height) return false;
    this.onClick?.();
    return true;
  }
}
