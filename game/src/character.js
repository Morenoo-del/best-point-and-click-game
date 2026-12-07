// character.js — Wren, the lighthouse keeper's apprentice.
// She reads by silhouette: a yellow oilskin coat, a red scarf, a
// brass-buttoned cap, and a walk cycle of two swinging legs.

import { GROUND_Y } from './state.js';

const WALK_SPEED = 260; // pixels per second

/** Move Wren toward her target; returns true while she is still walking. */
export function updateHeroWalk(state, dt) {
  const hero = state.hero;
  if (hero.targetX === null) return false;
  const dx = hero.targetX - hero.x;
  const step = WALK_SPEED * dt;
  if (Math.abs(dx) <= step) {
    hero.x = hero.targetX;
    hero.targetX = null;
    hero.walkPhase = 0;
    return false;
  }
  hero.facing = dx > 0 ? 1 : -1;
  hero.x += Math.sign(dx) * step;
  hero.walkPhase += dt * 11;
  return true;
}

export function sendHeroTo(state, x) {
  state.hero.targetX = Math.max(60, Math.min(1220, x));
}

/** Draw Wren standing on the ground at her current x. */
export function drawHero(ctx, state) {
  const hero = state.hero;
  const x = hero.x;
  const y = GROUND_Y;
  const walking = hero.targetX !== null;
  const swing = walking ? Math.sin(hero.walkPhase) * 9 : 0;
  const bob = walking ? Math.abs(Math.sin(hero.walkPhase)) * 2 : 0;
  const dir = hero.facing;

  ctx.save();
  ctx.translate(x, y - bob);

  // Soft shadow on the ground.
  ctx.fillStyle = 'rgba(20, 14, 8, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, bob + 2, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs: dark boots and trousers, swinging while she walks.
  ctx.strokeStyle = '#2e2a26';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4, -34);
  ctx.lineTo(-4 + swing, 0);
  ctx.moveTo(5, -34);
  ctx.lineTo(5 - swing, 0);
  ctx.stroke();

  // Yellow oilskin coat, flared at the hem.
  ctx.fillStyle = '#e8b93a';
  ctx.beginPath();
  ctx.moveTo(-13, -78);
  ctx.quadraticCurveTo(0, -84, 13, -78);
  ctx.lineTo(19, -32);
  ctx.quadraticCurveTo(0, -26, -19, -32);
  ctx.closePath();
  ctx.fill();
  // Coat buttons.
  ctx.fillStyle = '#6b4a12';
  for (const by of [-70, -58, -46]) {
    ctx.beginPath();
    ctx.arc(dir * 2, by, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Arms, one swinging with the walk.
  ctx.strokeStyle = '#d9a92e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-12, -72);
  ctx.lineTo(-17, -48 - swing * 0.6);
  ctx.moveTo(12, -72);
  ctx.lineTo(17, -48 + swing * 0.6);
  ctx.stroke();

  // Head and red scarf.
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(0, -90, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c65a4a';
  ctx.fillRect(-11, -80, 22, 6);
  ctx.beginPath();
  ctx.moveTo(-8, -74);
  ctx.lineTo(-14, -62 + swing * 0.5);
  ctx.lineTo(-6, -62);
  ctx.closePath();
  ctx.fill();

  // Cap with a brass button.
  ctx.fillStyle = '#3a5a7a';
  ctx.beginPath();
  ctx.arc(0, -94, 11, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-11, -96, 22, 4);
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath();
  ctx.arc(0, -102, 2.6, 0, Math.PI * 2);
  ctx.fill();

  // Face: one eye and a smile, turned the way she faces.
  ctx.fillStyle = '#241a10';
  ctx.beginPath();
  ctx.arc(dir * 4, -90, 1.8, 0, Math.PI * 2);
  ctx.fill();
  // A freckle, for good luck on night shifts.
  ctx.fillStyle = '#c98a5a';
  ctx.beginPath();
  ctx.arc(dir * 6, -86, 1, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a4a30';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(dir * 4, -86, 4, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  ctx.restore();
}
