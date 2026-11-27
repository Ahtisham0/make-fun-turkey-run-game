// main.js — game loop, state machine, collisions, scoring, win/lose.
import { VIEW, STAGES, ESCAPE_DISTANCE, DIFFICULTY, SCORE, LIVES } from './config.js';
import { Input } from './input.js';
import { Sound } from './audio.js';
import { Turkey } from './turkey.js';
import { Farmer } from './farmer.js';
import { Hazards } from './hazards.js';
import { World, stageFor } from './world.js';
import { drawHUD, drawTitle, drawEnd, drawPaused } from './render.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

class Game {
  constructor() {
    this.input = new Input(canvas);
    this.sound = new Sound();
    this.turkey = new Turkey();
    this.farmer = new Farmer();
    this.hazards = new Hazards();
    this.world = new World();
    this.state = 'title'; // title | play | paused | end
    this.score = 0; this.distance = 0; this.lives = LIVES;
    this.cornEaten = 0; this.best = 0;
    this.escaped = false; this.speed = DIFFICULTY.baseSpeed;
    this.stage = STAGES[0]; this.time = 0;
    this.shot = new URLSearchParams(location.search).get('shot');
    this.world.reset(Math.random);
    if (this.shot) applyShot(this, this.shot);
  }
  reset() {
    this.turkey.reset(); this.farmer.reset(); this.hazards.reset();
    this.world.reset(Math.random);
    this.score = 0; this.distance = 0; this.lives = LIVES;
    this.cornEaten = 0; this.escaped = false;
    this.speed = DIFFICULTY.baseSpeed; this.state = 'play';
  }
  start() { this.sound.unlock(); this.sound.click(); this.reset(); }
  speedNow() {
    const stageIdx = STAGES.indexOf(this.stage);
    let s = DIFFICULTY.baseSpeed + stageIdx * DIFFICULTY.speedPerStage;
    if (this.turkey.dashTime > 0) s += 3.5;
    return s;
  }
  update(dt) {
    this.time += dt;
    if (this.state !== 'play') return;
    this.stage = stageFor(this.distance);
    this.speed = this.speedNow();
    const input = this.input;
    if (input.wasPressed('Space', 'ArrowUp', 'KeyW')) this.turkey.jump(this.sound);
    if (input.wasPressed('ShiftLeft', 'ShiftRight', 'KeyX')) this.turkey.dash(this.sound);
    if (input.clicked) this.turkey.jump(this.sound);
    this.turkey.update(input, dt);
    this.world.update(dt, this.speed);
    this.hazards.update(dt, this.speed, this.distance, Math.random);
    this.distance += this.speed * dt * 0.09;
    this.score += this.speed * dt * 0.09 * SCORE.perMetre;
    // haystack hiding: crouch inside one and the farmer searches it, losing ground
    const nearHay = this.hazards.list.some((h) => h.kind === 'hay' &&
      Math.abs((h.x + h.w / 2) - (this.turkey.x + this.turkey.w / 2)) < 60);
    this.turkey.hidden = this.turkey.hiding && nearHay;
    if (this.turkey.hidden && !this.farmer.searching) { this.farmer.search(); this.sound.spotted(); }
    this.farmer.update(dt, this.turkey.hidden, this.speed);
    const hit = this.hazards.collide(this.turkey);
    if (hit === 'hit') {
      this.lives -= 1; this.turkey.invuln = 90; this.sound.hit();
      this.farmer.stumble();
      if (this.lives <= 0) return this.endRun(false);
    } else if (hit === 'corn') { this.score += SCORE.corn; this.cornEaten += 1; this.sound.corn(); }
    else if (hit === 'golden') { this.score += SCORE.goldenCorn; this.cornEaten += 1; this.sound.golden(); }
    if (this.farmer.caught()) return this.endRun(false);
    if (this.distance >= ESCAPE_DISTANCE) return this.endRun(true);
  }
  endRun(escaped) {
    this.escaped = escaped;
    this.state = 'end';
    this.best = Math.max(this.best, Math.floor(this.score));
    if (escaped) this.sound.win(); else this.sound.lose();
  }
  draw() {
    this.world.draw(ctx, this.distance);
    this.hazards.draw(ctx);
    this.farmer.draw(ctx);
    this.turkey.draw(ctx);
    if (this.state === 'play' || this.state === 'paused') drawHUD(ctx, this);
    if (this.state === 'title') drawTitle(ctx);
    if (this.state === 'end') drawEnd(ctx, this);
    if (this.state === 'paused') drawPaused(ctx);
  }
  frame() {
    const input = this.input;
    if (input.wasPressed('KeyM')) { const m = this.sound.toggleMute(); if (!m) this.sound.click(); }
    if (this.state === 'title') {
      if (input.wasPressed('Space', 'Enter', 'ArrowUp') || input.clicked) this.start();
    } else if (this.state === 'end') {
      if (input.wasPressed('Space', 'Enter', 'KeyR') || input.clicked) this.start();
    } else if (this.state === 'play') {
      if (input.wasPressed('KeyP')) { this.state = 'paused'; this.sound.click(); }
      else if (input.wasPressed('KeyR')) this.start();
    } else if (this.state === 'paused') {
      if (input.wasPressed('KeyP', 'Space')) { this.state = 'play'; this.sound.click(); }
    }
    if (!this.shot) this.update(1);
    this.draw();
    input.consume();
    requestAnimationFrame(() => this.frame());
  }
}

const game = new Game();
window.__giblet = game; // debug hook: lets a play-tester read live state
requestAnimationFrame(() => game.frame());
