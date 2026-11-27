// render.js — HUD, title screen, caught / escaped end screens, and banners.
import { VIEW, ESCAPE_DISTANCE } from './config.js';

export function drawHUD(ctx, game) {
  const { score, distance, lives, stage, farmer } = game;
  ctx.save();
  // top bar
  ctx.fillStyle = 'rgba(29,18,11,0.72)';
  ctx.fillRect(0, 0, VIEW.w, 46);
  ctx.fillStyle = '#ffe9b0'; ctx.font = 'bold 17px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(`SCORE ${Math.floor(score)}`, 16, 30);
  ctx.fillText(`DISTANCE ${Math.floor(distance)}m / ${ESCAPE_DISTANCE}m`, 200, 30);
  ctx.fillStyle = '#ffd94a'; ctx.textAlign = 'center';
  ctx.fillText(stage.name, 560, 30);
  // hearts
  ctx.textAlign = 'left';
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = i < lives ? '#e84a3f' : 'rgba(255,255,255,0.25)';
    ctx.font = '20px sans-serif';
    ctx.fillText('♥', 660 + i * 26, 31);
  }
  // farmer proximity meter
  const gap = Math.max(0, Math.min(1, farmer.gap / 220));
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(760, 16, 180, 14);
  ctx.fillStyle = gap > 0.5 ? '#7fae4c' : gap > 0.25 ? '#f2b705' : '#d23b2e';
  ctx.fillRect(760, 16, 180 * gap, 14);
  ctx.fillStyle = '#ffe9b0'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText('FARMER', 760, 12);
  if (farmer.searching) { ctx.fillStyle = '#ffd94a'; ctx.fillText('HE IS SEARCHING THE HAY…', 760, 44); }
  ctx.restore();
}

function panel(ctx, title, lines, accent) {
  ctx.save();
  ctx.fillStyle = 'rgba(29,18,11,0.78)';
  ctx.fillRect(180, 90, 600, 360);
  ctx.strokeStyle = accent; ctx.lineWidth = 4; ctx.strokeRect(180, 90, 600, 360);
  ctx.textAlign = 'center';
  ctx.fillStyle = accent; ctx.font = 'bold 44px sans-serif';
  ctx.fillText(title, 480, 165);
  ctx.fillStyle = '#ffe9b0'; ctx.font = '19px sans-serif';
  lines.forEach((l, i) => ctx.fillText(l, 480, 215 + i * 32));
  ctx.restore();
}

export function drawTitle(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(43,26,18,0.55)'; ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd94a'; ctx.font = 'bold 58px sans-serif';
  ctx.fillText("GIBLET'S GREAT", 480, 150);
  ctx.fillText('ESCAPE', 480, 215);
  ctx.fillStyle = '#fff'; ctx.font = '22px sans-serif';
  ctx.fillText('Thanksgiving is coming. The farmer is coming faster.', 480, 262);
  ctx.fillStyle = '#ffe9b0'; ctx.font = '18px sans-serif';
  ctx.fillText('SPACE / ↑ / CLICK — jump      SHIFT — dash      ↓ — hide in a haystack', 480, 320);
  ctx.fillText('Dodge fences, ovens and carving knives. Grab corn. Reach the forest gate!', 480, 348);
  ctx.fillStyle = '#ffd94a'; ctx.font = 'bold 24px sans-serif';
  ctx.fillText('PRESS SPACE OR CLICK TO RUN', 480, 410);
  ctx.fillStyle = '#fff'; ctx.font = '15px sans-serif';
  ctx.fillText('M — sound on/off      R — restart      P — pause', 480, 448);
  ctx.restore();
}

export function drawEnd(ctx, game) {
  if (game.escaped) {
    panel(ctx, 'ESCAPED!', [
      'Giblet made it to the forest — no Thanksgiving dinner today!',
      `Final score: ${Math.floor(game.score)}    Distance: ${Math.floor(game.distance)}m`,
      `Corn eaten: ${game.cornEaten}    Best score: ${Math.floor(game.best)}`,
      '',
      'Press SPACE or CLICK to run again',
    ], '#7fae4c');
  } else {
    panel(ctx, 'CAUGHT!', [
      'The farmer got you. Thanksgiving dinner is served…',
      `Final score: ${Math.floor(game.score)}    Distance: ${Math.floor(game.distance)}m of ${ESCAPE_DISTANCE}m`,
      `Corn eaten: ${game.cornEaten}    Best score: ${Math.floor(game.best)}`,
      '',
      'Press SPACE or CLICK to try again',
    ], '#d23b2e');
  }
}

export function drawPaused(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(29,18,11,0.6)'; ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  ctx.fillStyle = '#ffe9b0'; ctx.font = 'bold 40px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('PAUSED', 480, 270);
  ctx.font = '18px sans-serif';
  ctx.fillText('Press P to keep running', 480, 310);
  ctx.restore();
}
