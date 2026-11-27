// world.js — sky, hills, farmhouse, kitchen and the forest gate: the road to freedom.
import { VIEW, STAGES, ESCAPE_DISTANCE } from './config.js';

export function stageFor(distance) {
  let s = STAGES[0];
  for (const st of STAGES) if (distance >= st.from) s = st;
  return s;
}

export class World {
  constructor() { this.scroll = 0; this.clouds = []; this.birds = []; }
  reset(rand) {
    this.scroll = 0;
    this.clouds = Array.from({ length: 6 }, (_, i) => ({ x: rand() * 1100, y: 30 + rand() * 90, s: 0.6 + rand() * 0.8 }));
    this.birds = Array.from({ length: 4 }, (_, i) => ({ x: rand() * 1000, y: 60 + rand() * 80, p: rand() * 6 }));
  }
  update(dt, speed) {
    this.scroll += speed * dt;
    for (const c of this.clouds) { c.x -= speed * 0.12 * dt; if (c.x < -120) { c.x = VIEW.w + 40; c.y = 30 + Math.random() * 90; } }
    for (const b of this.birds) { b.x -= (speed * 0.5 + 1) * dt; b.p += dt * 0.2; if (b.x < -30) { b.x = VIEW.w + 20; b.y = 50 + Math.random() * 90; } }
  }
  draw(ctx, distance) {
    const st = stageFor(distance);
    // sky
    const sky = ctx.createLinearGradient(0, 0, 0, VIEW.groundY);
    sky.addColorStop(0, st.sky); sky.addColorStop(1, '#ffe9b0');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, VIEW.w, VIEW.groundY);
    // sun
    ctx.fillStyle = '#fff3b0'; ctx.beginPath(); ctx.arc(850, 70, 34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe27a'; ctx.beginPath(); ctx.arc(850, 70, 26, 0, Math.PI * 2); ctx.fill();
    // clouds + birds
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (const c of this.clouds) {
      ctx.beginPath(); ctx.ellipse(c.x, c.y, 34 * c.s, 12 * c.s, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(c.x + 22 * c.s, c.y + 4, 22 * c.s, 9 * c.s, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = '#3d2c1e'; ctx.lineWidth = 2;
    for (const b of this.birds) {
      const flap = Math.sin(b.p * 6) * 4;
      ctx.beginPath(); ctx.moveTo(b.x - 8, b.y); ctx.quadraticCurveTo(b.x, b.y - 4 - flap, b.x + 8, b.y); ctx.stroke();
    }
    // hills
    ctx.fillStyle = st.hill;
    ctx.beginPath(); ctx.moveTo(0, VIEW.groundY);
    for (let x = 0; x <= VIEW.w; x += 20) ctx.lineTo(x, VIEW.groundY - 60 - Math.sin((x + this.scroll * 0.3) * 0.008) * 34);
    ctx.lineTo(VIEW.w, VIEW.groundY); ctx.closePath(); ctx.fill();
    // farmhouse / barn / kitchen backdrop by stage
    if (distance < 400) this.drawFarmhouse(ctx, 700 - ((this.scroll * 0.55) % 1200));
    else if (distance < 800) this.drawBarn(ctx, 700 - ((this.scroll * 0.55) % 1200));
    else this.drawKitchen(ctx, 700 - ((this.scroll * 0.55) % 1200));
    // ground
    ctx.fillStyle = st.ground; ctx.fillRect(0, VIEW.groundY, VIEW.w, VIEW.h - VIEW.groundY);
    ctx.fillStyle = st.accent;
    for (let x = -((this.scroll) % 48); x < VIEW.w; x += 48) ctx.fillRect(x, VIEW.groundY + 34, 26, 4);
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(0, VIEW.groundY, VIEW.w, 4);
    // forest gate: the finish line
    if (distance > ESCAPE_DISTANCE - 120) {
      const gx = VIEW.w - 40 - (ESCAPE_DISTANCE - distance) * 4;
      ctx.fillStyle = '#2e5d2a';
      ctx.fillRect(gx - 8, VIEW.groundY - 150, 14, 150);
      ctx.fillRect(gx + 66, VIEW.groundY - 150, 14, 150);
      ctx.fillStyle = '#3f7a35'; ctx.fillRect(gx - 8, VIEW.groundY - 158, 96, 12);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('FREEDOM', gx + 36, VIEW.groundY - 164);
    }
  }
  drawFarmhouse(ctx, x) {
    ctx.fillStyle = '#f3e2c7'; ctx.fillRect(x, 300, 150, 120);
    ctx.fillStyle = '#a33b2e';
    ctx.beginPath(); ctx.moveTo(x - 10, 300); ctx.lineTo(x + 75, 240); ctx.lineTo(x + 160, 300); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5e3d1e'; ctx.fillRect(x + 62, 350, 26, 70);
    ctx.fillStyle = '#7fb3d5'; ctx.fillRect(x + 18, 320, 26, 26); ctx.fillRect(x + 106, 320, 26, 26);
    ctx.fillStyle = '#8a5a2b'; ctx.fillRect(x + 150, 330, 40, 90);
  }
  drawBarn(ctx, x) {
    ctx.fillStyle = '#a33b2e'; ctx.fillRect(x, 290, 170, 130);
    ctx.beginPath(); ctx.moveTo(x, 290); ctx.quadraticCurveTo(x + 85, 220, x + 170, 290); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7c2a20';
    ctx.beginPath(); ctx.moveTo(x, 290); ctx.quadraticCurveTo(x + 85, 220, x + 170, 290); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#f3e2c7'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x + 85, 290); ctx.lineTo(x + 85, 420); ctx.moveTo(x + 20, 350); ctx.lineTo(x + 150, 350); ctx.stroke();
  }
  drawKitchen(ctx, x) {
    ctx.fillStyle = '#e8dcc8'; ctx.fillRect(x, 280, 190, 140);
    ctx.fillStyle = '#b03a2e'; ctx.fillRect(x, 268, 190, 12);
    ctx.fillStyle = '#7fb3d5';
    for (let i = 0; i < 3; i++) ctx.fillRect(x + 18 + i * 56, 300, 34, 40);
    ctx.fillStyle = '#3d3d3d'; ctx.fillRect(x + 30, 380, 130, 40);
    ctx.fillStyle = '#ff7b1c';
    ctx.beginPath(); ctx.arc(x + 60, 380, 8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 130, 380, 8, 0, Math.PI * 2); ctx.fill();
  }
}
