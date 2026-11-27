// config.js — every tuning knob for Giblet's Great Escape in one place.
export const VIEW = { w: 960, h: 540, groundY: 470 };

export const STAGES = [
  { name: 'THE FARMYARD', from: 0,    sky: '#f7c873', hill: '#7fae4c', ground: '#c98f4a', accent: '#8a5a2b' },
  { name: 'THE BARN',     from: 400,  sky: '#e8a34c', hill: '#6d8f3e', ground: '#a9763d', accent: '#5e3d1e' },
  { name: 'THE KITCHEN',  from: 800,  sky: '#d97b3f', hill: '#54432e', ground: '#7d5a3a', accent: '#8c2f1d' },
];

export const ESCAPE_DISTANCE = 1200; // metres to the forest gate: reach it and you are free
export const PLAYER = { x: 180, w: 46, h: 40, jumpV: -15.5, gravity: 0.85, maxFall: 18 };
export const FARMER = { startX: -70, catchGap: 34, gainOnStumble: 78, searchLoss: 120 };
export const DIFFICULTY = { baseSpeed: 5.0, speedPerStage: 0.8, spawnMin: 62, spawnMax: 150 };
export const SCORE = { corn: 10, goldenCorn: 50, perMetre: 1 };
export const LIVES = 3;
