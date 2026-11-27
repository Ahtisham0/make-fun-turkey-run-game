// hazards.js — fences, ovens, carving knives, haystacks and corn: spawn, move, collide, draw.
import { VIEW, DIFFICULTY } from './config.js';

function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export class Hazards {
  constructor() { this.list = []; this.spawnIn = 90; this.flame = 0; }
  reset() { this.list = []; this.spawnIn = 90; }
  // kind: fence | oven | knife | hay | corn | golden
  spawn(kind, x, stage) {
    const g = VIEW.groundY;
    const base = { kind, x, passed: false };
    if (kind === 'fence') Object.assign(base, { y: g - 34, w: 26, h: 34 });
    else if (kind === 'oven') Object.assign(base, { y: g - 52, w: 58, h: 52 });
    else if (kind === 'knife') Object.assign(base, { y: -30, w: 14, h: 64, vy: 0, falling: true, landed: false, landY: g - 10 });
    else if (kind === 'hay') Object.assign(base, { y: g - 44, w: 64, h: 44 });
    else Object.assign(base, { y: g - 26 - (kind === 'golden' ? 52 : 0), w: 22, h: 22, bob: Math.random() * 6 });
    this.list.push(base);
  }
  pickKind(distance, rand) {
    const r = rand();
    if (distance > 800) return r < 0.3 ? 'knife' : r < 0.62 ? 'oven' : r < 0.82 ? 'fence' : 'hay';
    if (distance > 400) return r < 0.24 ? 'knife' : r < 0.55 ? 'oven' : r < 0.8 ? 'fence' : 'hay';
    return r < 0.5 ? 'fence' : r < 0.75 ? 'hay' : 'corn';
  }
  update(dt, speed, distance, rand) {
    this.flame += dt;
    this.spawnIn -= speed * dt * 0.6;
    if (this.spawnIn <= 0) {
      this.spawn(this.pickKind(distance, rand), VIEW.w + 40, Math.floor(distance / 400));
      // corn trails often follow a hazard, and sometimes ride alone
      if (rand() < 0.55) this.spawn(rand() < 0.12 ? 'golden' : 'corn', VIEW.w + 130, 0);
      const span = DIFFICULTY.spawnMax - Math.min(60, distance * 0.03);
      this.spawnIn = DIFFICULTY.spawnMin + rand() * span;
    }
    for (const h of this.list) {
      h.x -= speed * dt;
      if (h.kind === 'knife' && h.falling) {
        h.vy = (h.vy || 0) + 0.5 * dt;
        h.y += h.vy * dt;
        if (h.y >= h.landY) { h.y = h.landY; h.falling = false; h.landed = true; }
      }
      if (h.kind === 'corn' || h.kind === 'golden') h.y += Math.sin(this.flame * 0.1 + h.bob) * 0.3;
    }
    this.list = this.list.filter((h) => h.x + h.w > -80);
  }
  // Returns 'hit' | 'corn' | 'golden' | 'hay' | null for the turkey's box this frame.
  collide(turkey) {
    const tb = { x: turkey.x + 4, y: turkey.y + 4, w: turkey.w - 8, h: turkey.h - 4 };
    for (const h of this.list) {
      if (h.passed) continue;
      if (!overlaps(tb, h)) continue;
      if (h.kind === 'corn' || h.kind === 'golden') { h.passed = true; return h.kind; }
      if (h.kind === 'hay') return 'hay';
      if (turkey.invuln > 0) continue;
      h.passed = true;
      return 'hit';
    }
    return null;
  }
  draw(ctx) {
    const g = VIEW.groundY;
    for (const h of this.list) {
      if (h.kind === 'fence') {
        ctx.fillStyle = '#8a5a2b';
        ctx.fillRect(h.x, h.y, 4, h.h); ctx.fillRect(h.x + 22, h.y, 4, h.h);
        ctx.fillRect(h.x - 2, h.y + 6, 30, 5); ctx.fillRect(h.x - 2, h.y + 20, 30, 5);
      } else if (h.kind === 'oven') {
        ctx.fillStyle = '#3d3d3d'; ctx.fillRect(h.x, h.y, h.w, h.h);
        ctx.fillStyle = '#222'; ctx.fillRect(h.x + 6, h.y + 8, h.w - 12, 24);
        const f = 10 + Math.sin(this.flame * 0.3 + h.x) * 5;
        ctx.fillStyle = '#ff7b1c';
        ctx.beginPath(); ctx.moveTo(h.x + 12, h.y + 30); ctx.lineTo(h.x + 20, h.y + 30 - f);
        ctx.lineTo(h.x + 28, h.y + 30); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(h.x + 30, h.y + 30); ctx.lineTo(h.x + 38, h.y + 30 - f * 0.8);
        ctx.lineTo(h.x + 46, h.y + 30); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffcf3f';
        ctx.beginPath(); ctx.arc(h.x + h.w / 2, h.y + 20, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#c9c9c9'; ctx.fillRect(h.x + 4, h.y + 40, h.w - 8, 4);
      } else if (h.kind === 'knife') {
        ctx.save(); ctx.translate(h.x + 7, h.y + 32); ctx.rotate(h.falling ? 0.5 : 0.9);
        ctx.fillStyle = '#dfe6ea'; ctx.fillRect(-4, -32, 8, 52);
        ctx.beginPath(); ctx.moveTo(-4, 20); ctx.lineTo(4, 20); ctx.lineTo(0, 30); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#5e3d1e'; ctx.fillRect(-5, -40, 10, 12);
        ctx.restore();
      } else if (h.kind === 'hay') {
        ctx.fillStyle = '#d9a441';
        ctx.beginPath(); ctx.moveTo(h.x, h.y + h.h); ctx.quadraticCurveTo(h.x + h.w / 2, h.y - 14, h.x + h.w, h.y + h.h); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#a87c1f'; ctx.lineWidth = 2;
        for (let i = 1; i <= 3; i++) {
          ctx.beginPath(); ctx.moveTo(h.x + (h.w * i) / 4, h.y + h.h - 4);
          ctx.quadraticCurveTo(h.x + (h.w * i) / 4 + 4, h.y + 12, h.x + (h.w * i) / 4 + 8, h.y + h.h - 4); ctx.stroke();
        }
      } else {
        const golden = h.kind === 'golden';
        ctx.fillStyle = golden ? '#ffd94a' : '#f2b705';
        ctx.save(); ctx.translate(h.x + 11, h.y + 11); ctx.rotate(0.5);
        ctx.beginPath(); ctx.ellipse(0, 0, 6, 11, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = golden ? '#fff3b0' : '#ffe27a';
        for (let r = -1; r <= 1; r++) { ctx.beginPath(); ctx.ellipse(r * 3.4, 0, 1.4, 9, 0, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
        if (golden) { ctx.fillStyle = '#fff3b0'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('★', h.x + 11, h.y - 4); }
      }
    }
  }
}
