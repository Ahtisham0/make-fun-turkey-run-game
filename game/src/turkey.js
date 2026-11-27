// turkey.js — Giblet the turkey: physics, dash, hide, and all of his drawing.
import { PLAYER, VIEW } from './config.js';

export class Turkey {
  constructor() { this.reset(); }
  reset() {
    this.x = PLAYER.x; this.y = VIEW.groundY - PLAYER.h;
    this.w = PLAYER.w; this.h = PLAYER.h;
    this.vy = 0; this.grounded = true;
    this.runPhase = 0; this.hidden = false; this.hiding = false;
    this.invuln = 0; this.dashTime = 0; this.dashCool = 0;
  }
  get bottom() { return this.y + this.h; }
  jump(sound) {
    if (this.grounded && !this.hiding) {
      this.vy = PLAYER.jumpV; this.grounded = false; this.hidden = false;
      sound.jump();
    }
  }
  dash(sound) {
    if (this.dashCool <= 0 && this.grounded) {
      this.dashTime = 14; this.dashCool = 150; sound.dash();
    }
  }
  update(input, dt) {
    if (this.dashCool > 0) this.dashCool -= dt;
    if (this.dashTime > 0) this.dashTime -= dt;
    if (this.invuln > 0) this.invuln -= dt;
    this.hiding = input.down('ArrowDown') && this.grounded;
    this.vy = Math.min(this.vy + PLAYER.gravity * dt, PLAYER.maxFall);
    this.y += this.vy * dt;
    if (this.y >= VIEW.groundY - this.h) { this.y = VIEW.groundY - this.h; this.vy = 0; this.grounded = true; }
    else this.grounded = false;
    this.runPhase += dt * (this.grounded ? 0.45 : 0.12);
  }
  // Drawn facing right: tail fan, plump body, head with wattle, running legs.
  draw(ctx) {
    if (this.invuln > 0 && Math.floor(this.invuln / 4) % 2 === 0) return; // blink while hurt
    const x = this.x, y = this.y, w = this.w, h = this.h;
    const bob = this.grounded ? Math.sin(this.runPhase * 6) * 2 : 0;
    const legSwing = Math.sin(this.runPhase * 6) * 7;
    ctx.save();
    ctx.translate(x, y + bob);
    if (this.hiding) ctx.globalAlpha = 0.55; // crouched low, half-hidden
    // tail feathers
    ctx.fillStyle = '#a3541f';
    for (let i = -2; i <= 2; i++) {
      ctx.save();
      ctx.translate(6, 12); ctx.rotate(i * 0.42 - 0.35);
      ctx.beginPath(); ctx.ellipse(-4, -16, 6, 17, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#c47b2e';
    ctx.beginPath(); ctx.ellipse(22, 24, 22, 15, 0, 0, Math.PI * 2); ctx.fill(); // body
    ctx.fillStyle = '#8a4b16';
    ctx.beginPath(); ctx.ellipse(22, 26, 15, 9, 0, 0, Math.PI * 2); ctx.fill(); // wing
    // head + beak + wattle
    ctx.fillStyle = '#7a3d12';
    ctx.beginPath(); ctx.arc(40, 8, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8a13a';
    ctx.beginPath(); ctx.moveTo(48, 6); ctx.lineTo(58, 9); ctx.lineTo(48, 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d23b2e';
    ctx.beginPath(); ctx.ellipse(44, 15, 3, 5, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(42, 5, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1d120b';
    ctx.beginPath(); ctx.arc(42.8, 5, 1.3, 0, Math.PI * 2); ctx.fill();
    // legs
    ctx.strokeStyle = '#e8a13a'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(16, 38); ctx.lineTo(16 + legSwing, 48); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(28, 38); ctx.lineTo(28 - legSwing, 48); ctx.stroke();
    ctx.restore();
  }
}
