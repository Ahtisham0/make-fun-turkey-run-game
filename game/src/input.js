// input.js — keyboard + mouse, with edge-triggered presses the game loop consumes.
export class Input {
  constructor(canvas) {
    this.keys = new Set();
    this.pressed = new Set();   // keys pressed since last consume()
    this.clicked = false;       // mouse/touch press since last consume()
    this.clickX = 0; this.clickY = 0;
    addEventListener('keydown', (e) => {
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      if (!e.repeat) this.pressed.add(e.code);
      this.keys.add(e.code);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    canvas.addEventListener('pointerdown', (e) => {
      const r = canvas.getBoundingClientRect();
      this.clickX = (e.clientX - r.left) * (canvas.width / r.width);
      this.clickY = (e.clientY - r.top) * (canvas.height / r.height);
      this.clicked = true;
    });
    addEventListener('blur', () => this.keys.clear());
  }
  down(code) { return this.keys.has(code); }
  wasPressed(...codes) { return codes.some((c) => this.pressed.has(c)); }
  consume() { this.pressed.clear(); this.clicked = false; }
}
