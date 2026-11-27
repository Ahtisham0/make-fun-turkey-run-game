// shots.js — deterministic staging for the screenshots: ?shot=title|play|kitchen|end
import { VIEW } from './config.js';
import { stageFor } from './world.js';

export function applyShot(game, shot) {
  const rand = (() => { let s = 1234567; return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; })();
  if (shot === 'title') { game.state = 'title'; return; }
  if (shot === 'play' || shot === 'kitchen' || shot === 'end') {
    game.state = 'play';
    game.distance = shot === 'kitchen' ? 860 : shot === 'end' ? 512 : 210;
    game.stage = stageFor(game.distance);
    game.score = shot === 'kitchen' ? 1240 : shot === 'end' ? 860 : 430;
    game.lives = shot === 'end' ? 1 : 3;
    game.turkey.y = VIEW.groundY - game.turkey.h;
    game.turkey.grounded = true;
    game.farmer.x = shot === 'end' ? 96 : 20;
    game.world.reset(rand);
    game.hazards.reset();
    if (shot === 'play') {
      game.hazards.spawn('fence', 430, 0);
      game.hazards.spawn('corn', 520, 0);
      game.hazards.spawn('corn', 556, 0);
      game.hazards.spawn('hay', 640, 0);
      game.hazards.spawn('golden', 760, 0);
    } else if (shot === 'kitchen') {
      game.hazards.spawn('oven', 420, 2);
      game.hazards.spawn('knife', 560, 2);
      game.hazards.spawn('corn', 640, 2);
      game.hazards.spawn('oven', 720, 2);
    } else {
      game.hazards.spawn('knife', 480, 1);
      game.hazards.spawn('fence', 620, 1);
    }
    if (shot === 'end') {
      game.state = 'end';
      game.escaped = false;
      game.cornEaten = 14;
      game.best = 860;
    }
    game.turkey.hidden = false;
  }
}
