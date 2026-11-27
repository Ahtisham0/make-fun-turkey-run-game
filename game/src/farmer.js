// farmer.js — Old Farmer Bram: he chases, searches haystacks, and corners you.
import { FARMER, VIEW } from './config.js';

export class Farmer {
  constructor() { this.reset(); }
  reset() {
    this.x = FARMER.startX; this.y = VIEW.groundY - 62;
    this.w = 40; this.h = 62;
    this.runPhase = 0; this.searching = false; this.searchTime = 0;
    this.spottedFlash = 0;
  }
  get gap() { return 180 - this.x; } // distance behind the turkey
  stumble() { this.x += FARMER.gainOnStumble; this.spottedFlash = 30; }
  search() { this.searching = true; this.searchTime = 45; }
  update(dt, turkeyHidden, playerSpeed) {
    if (this.spottedFlash > 0) this.spottedFlash -= dt;
    if (this.searching) {
      this.searchTime -= dt;
      if (this.searchTime <= 0) { this.searching = false; this.x -= FARMER.searchLoss; }
      return; // he stands and pokes the haystack while you hide
    }
    // He hovers behind you: he closes in when the gap is wide and drops back
    // when he gets close, so clean running keeps him at bay — every stumble
    // is what really lets him gain. Hiding makes him stop and search.
    if (this.gap > 170) this.x += 0.55 * dt;
    else if (this.gap < 120) this.x -= 0.35 * dt;
    this.runPhase += dt * 0.4;
  }
  caught() { return this.gap <= FARMER.catchGap; }
  // Drawn facing right: straw hat, red shirt, blue overalls, pitchfork.
  draw(ctx) {
    const x = this.x, y = this.y;
    const legSwing = Math.sin(this.runPhase * 6) * 6;
    ctx.save(); ctx.translate(x, y);
    // legs (overalls)
    ctx.strokeStyle = '#2f4d8f'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(14, 40); ctx.lineTo(14 + legSwing, 60); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(26, 40); ctx.lineTo(26 - legSwing, 60); ctx.stroke();
    // body
    ctx.fillStyle = '#b03a2e';
    ctx.fillRect(8, 18, 26, 26);
    ctx.fillStyle = '#2f4d8f';
    ctx.fillRect(10, 18, 22, 10); // overall straps
    ctx.fillRect(10, 36, 22, 8);
    // arm + pitchfork
    ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(34, 26); ctx.lineTo(48, 2); ctx.stroke();
    ctx.strokeStyle = '#c9c9c9'; ctx.lineWidth = 2;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(48 + i * 5, 2); ctx.lineTo(48 + i * 7, -8); ctx.stroke();
    }
    // head + straw hat
    ctx.fillStyle = '#e8b98a';
    ctx.beginPath(); ctx.arc(22, 10, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d9a441';
    ctx.beginPath(); ctx.ellipse(22, 4, 16, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(13, -6, 18, 8);
    // angry eyes
    ctx.fillStyle = '#1d120b';
    ctx.fillRect(24, 8, 3, 2); ctx.fillRect(30, 8, 3, 2);
    ctx.restore();
    if (this.spottedFlash > 0) {
      ctx.save();
      ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = '#d23b2e';
      ctx.fillText('SPOTTED!', x + 20, y - 14);
      ctx.restore();
    }
  }
}
