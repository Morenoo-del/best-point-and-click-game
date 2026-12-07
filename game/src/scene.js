// scene.js — paints the harbour at dusk, entirely with canvas shapes.
// Original art: a striped lighthouse on a rocky point, a wooden pier,
// a lantern post, a fisherman by his boat, gulls, and a restless sea.

import { GROUND_Y, SCENE_HEIGHT, SCENE_WIDTH } from './state.js';

function skyGradient(ctx, time) {
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  g.addColorStop(0, '#2c355e');
  g.addColorStop(0.45, '#7a5a7e');
  g.addColorStop(0.75, '#e08a5a');
  g.addColorStop(1, '#f2b879');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE_WIDTH, 430);
  // Early stars pricking through the dusk in the upper sky.
  ctx.fillStyle = 'rgba(255, 244, 214, 0.85)';
  const stars = [[90, 46], [210, 90], [430, 40], [640, 70], [760, 34], [1090, 60], [1190, 130], [330, 130]];
  for (const [sx, sy] of stars) {
    const twinkle = 0.5 + Math.sin(time * 2 + sx) * 0.35;
    ctx.globalAlpha = twinkle;
    ctx.beginPath();
    ctx.arc(sx, sy, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Low sun, half sunk behind the sea.
  const sunY = 392 + Math.sin(time * 0.1) * 2;
  const sg = ctx.createRadialGradient(1020, sunY, 8, 1020, sunY, 130);
  sg.addColorStop(0, 'rgba(255, 236, 180, 0.95)');
  sg.addColorStop(0.35, 'rgba(255, 190, 110, 0.55)');
  sg.addColorStop(1, 'rgba(255, 170, 90, 0)');
  ctx.fillStyle = sg;
  ctx.fillRect(860, 220, 320, 220);
  ctx.fillStyle = '#ffe9b0';
  ctx.beginPath();
  ctx.arc(1020, sunY, 34, 0, Math.PI * 2);
  ctx.fill();
}

function drawClouds(ctx, time) {
  ctx.fillStyle = 'rgba(58, 48, 84, 0.75)';
  const clouds = [
    [180, 90, 150], [520, 60, 190], [880, 120, 130], [300, 170, 110],
  ];
  for (const [cx, cy, w] of clouds) {
    const x = ((cx + time * 4) % (SCENE_WIDTH + 260)) - 130;
    ctx.beginPath();
    ctx.ellipse(x, cy, w / 2, 16, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 40, cy + 8, w / 3, 12, 0, 0, Math.PI * 2);
    ctx.ellipse(x - 45, cy + 9, w / 3.5, 11, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawGulls(ctx, time) {
  ctx.strokeStyle = 'rgba(30, 28, 50, 0.85)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const x = ((240 + i * 260 + time * 12) % (SCENE_WIDTH + 120)) - 60;
    const y = 120 + i * 26 + Math.sin(time * 1.4 + i * 2) * 8;
    const flap = Math.sin(time * 6 + i * 1.7) * 6;
    ctx.beginPath();
    ctx.moveTo(x - 12, y - flap);
    ctx.quadraticCurveTo(x, y + 3, x, y);
    ctx.quadraticCurveTo(x, y + 3, x + 12, y - flap);
    ctx.stroke();
  }
}

function drawSea(ctx, time) {
  const g = ctx.createLinearGradient(0, 400, 0, 560);
  g.addColorStop(0, '#c97e52');
  g.addColorStop(0.4, '#4d6d8a');
  g.addColorStop(1, '#27435f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 400, SCENE_WIDTH, 165);
  // Sun glitter on the water.
  ctx.fillStyle = 'rgba(255, 214, 140, 0.5)';
  for (let i = 0; i < 14; i++) {
    const y = 415 + i * 9;
    const w = 60 + Math.sin(time * 2 + i) * 26 + i * 4;
    ctx.fillRect(1020 - w / 2, y, w, 3);
  }
  // Rolling wave lines.
  ctx.strokeStyle = 'rgba(220, 235, 245, 0.28)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    const y = 435 + row * 30;
    ctx.beginPath();
    for (let x = 0; x <= SCENE_WIDTH; x += 16) {
      const yy = y + Math.sin(x * 0.02 + time * 1.6 + row * 1.3) * 4;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
}

function drawRockyPoint(ctx) {
  // The rocky point the lighthouse stands on, left of the pier.
  ctx.fillStyle = '#4a3f3a';
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.lineTo(0, 470);
  ctx.quadraticCurveTo(90, 430, 190, 448);
  ctx.quadraticCurveTo(300, 462, 360, 500);
  ctx.quadraticCurveTo(400, 530, 380, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5d4f45';
  ctx.beginPath();
  ctx.moveTo(40, 560);
  ctx.lineTo(60, 480);
  ctx.quadraticCurveTo(140, 452, 220, 468);
  ctx.quadraticCurveTo(300, 482, 330, 560);
  ctx.closePath();
  ctx.fill();
  // Tufts of sea grass on the rock.
  ctx.strokeStyle = '#6f7d4a';
  ctx.lineWidth = 3;
  for (const [x, y] of [[70, 470], [150, 458], [235, 466], [310, 492]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 6, y - 18);
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 22);
    ctx.moveTo(x, y);
    ctx.lineTo(x + 7, y - 16);
    ctx.stroke();
  }
}

function drawLighthouse(ctx, state) {
  const lit = state.flags.lanternLit || state.flags.lightOn;
  // Tower: warm cream with coral-red bands, a clear focal point.
  ctx.fillStyle = '#f3e3c2';
  ctx.beginPath();
  ctx.moveTo(96, 470);
  ctx.lineTo(112, 210);
  ctx.lineTo(196, 210);
  ctx.lineTo(212, 470);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c65a4a';
  for (const [y0, y1] of [[268, 300], [352, 384]]) {
    ctx.beginPath();
    ctx.moveTo(102 + (y0 - 470) * -0.06, y0);
    ctx.lineTo(206 - (y0 - 470) * -0.06, y0);
    ctx.lineTo(206 - (y1 - 470) * -0.06, y1);
    ctx.lineTo(102 + (y1 - 470) * -0.06, y1);
    ctx.closePath();
    ctx.fill();
  }
  // Gallery and lamp room.
  ctx.fillStyle = '#3a2f22';
  ctx.fillRect(100, 196, 108, 16);
  ctx.fillStyle = lit ? '#ffe9a8' : '#2e3a4a';
  ctx.fillRect(122, 158, 64, 38);
  ctx.strokeStyle = '#3a2f22';
  ctx.lineWidth = 4;
  ctx.strokeRect(122, 158, 64, 38);
  ctx.beginPath();
  ctx.moveTo(122, 158);
  ctx.lineTo(122, 196);
  ctx.moveTo(154, 158);
  ctx.lineTo(154, 196);
  ctx.moveTo(186, 158);
  ctx.lineTo(186, 196);
  ctx.stroke();
  // Dome roof.
  ctx.fillStyle = '#8a3b32';
  ctx.beginPath();
  ctx.moveTo(116, 158);
  ctx.quadraticCurveTo(154, 118, 192, 158);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath();
  ctx.arc(154, 122, 5, 0, Math.PI * 2);
  ctx.fill();
  // The sweeping beam once the light is on.
  if (state.flags.lightOn) {
    const angle = state.beamAngle;
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.moveTo(154, 178);
    const bx = 154 + Math.cos(angle) * 900;
    const by = 178 + Math.sin(angle) * 900;
    const spread = 0.14;
    ctx.lineTo(154 + Math.cos(angle - spread) * 900, 178 + Math.sin(angle - spread) * 900);
    ctx.lineTo(bx, by);
    ctx.lineTo(154 + Math.cos(angle + spread) * 900, 178 + Math.sin(angle + spread) * 900);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // Door at the foot of the tower — hotspot 1.
  const doorOpen = state.flags.doorUnlocked;
  ctx.fillStyle = doorOpen ? '#241a10' : '#5a3a22';
  ctx.beginPath();
  ctx.moveTo(138, 470);
  ctx.lineTo(138, 420);
  ctx.quadraticCurveTo(154, 404, 170, 420);
  ctx.lineTo(170, 470);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3a2f22';
  ctx.lineWidth = 3;
  ctx.stroke();
  if (!doorOpen) {
    ctx.fillStyle = '#ffd76a';
    ctx.beginPath();
    ctx.arc(164, 448, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(255, 233, 168, 0.85)';
    ctx.beginPath();
    ctx.moveTo(138, 470);
    ctx.lineTo(138, 420);
    ctx.quadraticCurveTo(154, 404, 170, 420);
    ctx.lineTo(170, 470);
    ctx.closePath();
    ctx.fill();
  }
  // A small round window above the door.
  ctx.fillStyle = lit ? '#ffe9a8' : '#31404f';
  ctx.beginPath();
  ctx.arc(154, 330, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3a2f22';
  ctx.lineWidth = 3;
  ctx.stroke();
}

function drawPier(ctx, state) {
  // Wooden pier planks from the rock across the lower scene.
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(360, 540, 920, 22);
  ctx.fillStyle = '#7d5a38';
  for (let x = 360; x < 1280; x += 46) {
    ctx.fillRect(x, 540, 40, 22);
    ctx.fillStyle = '#5a3a22';
    ctx.fillRect(x, 540, 2, 22);
    ctx.fillStyle = '#7d5a38';
  }
  // Pier posts.
  ctx.fillStyle = '#4a3220';
  for (const x of [420, 640, 860, 1080, 1240]) {
    ctx.fillRect(x - 8, 556, 16, 40);
  }
  // Coiled rope on the pier.
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(700, 540, 14, 0, Math.PI * 2);
  ctx.arc(700, 540, 8, 0, Math.PI * 2);
  ctx.stroke();
  // Lantern post — hotspot 2 — near the end of the pier.
  const lit = state.flags.lanternLit;
  ctx.fillStyle = '#2e2a24';
  ctx.fillRect(952, 470, 10, 72);
  ctx.fillStyle = '#2e2a24';
  ctx.beginPath();
  ctx.moveTo(940, 472);
  ctx.lineTo(974, 472);
  ctx.lineTo(968, 458);
  ctx.lineTo(946, 458);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = lit ? '#ffe9a8' : '#8a94a0';
  ctx.beginPath();
  ctx.moveTo(944, 500);
  ctx.lineTo(970, 500);
  ctx.lineTo(966, 472);
  ctx.lineTo(948, 472);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2e2a24';
  ctx.lineWidth = 3;
  ctx.stroke();
  if (lit) {
    const glow = ctx.createRadialGradient(957, 486, 4, 957, 486, 70);
    glow.addColorStop(0, 'rgba(255, 220, 120, 0.55)');
    glow.addColorStop(1, 'rgba(255, 220, 120, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(880, 410, 160, 150);
  }
}

function drawBoat(ctx, time) {
  // Marlow's little rowing boat, bobbing in the water by the pier's end.
  const bob = Math.sin(time * 1.2) * 3;
  ctx.save();
  ctx.translate(1120, 520 + bob);
  ctx.fillStyle = '#7a4a30';
  ctx.beginPath();
  ctx.moveTo(-70, 0);
  ctx.quadraticCurveTo(-60, 26, 0, 26);
  ctx.quadraticCurveTo(60, 26, 70, 0);
  ctx.lineTo(52, -6);
  ctx.lineTo(-52, -6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5a3620';
  ctx.fillRect(-52, -6, 104, 6);
  ctx.strokeStyle = '#3a2f22';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-30, -6);
  ctx.lineTo(-30, -46);
  ctx.moveTo(30, -6);
  ctx.lineTo(30, -46);
  ctx.stroke();
  ctx.restore();
}

function drawGround(ctx) {
  // Foreground shore strip under the pier, in front of the sea.
  ctx.fillStyle = '#3d2f24';
  ctx.fillRect(0, 560, SCENE_WIDTH, 80);
  ctx.fillStyle = '#4d3d2c';
  ctx.fillRect(0, 560, SCENE_WIDTH, 8);
  ctx.fillStyle = '#5d4a33';
  for (let i = 0; i < 24; i++) {
    const x = (i * 53 + 17) % SCENE_WIDTH;
    ctx.beginPath();
    ctx.ellipse(x, 606 + (i % 3) * 10, 9, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Paint the whole backdrop: sky, sea, rock, lighthouse, pier, boat, shore. */
export function drawScene(ctx, state) {
  skyGradient(ctx, state.time);
  drawClouds(ctx, state.time);
  drawGulls(ctx, state.time);
  drawSea(ctx, state.time);
  drawRockyPoint(ctx);
  drawLighthouse(ctx, state);
  drawPier(ctx, state);
  drawBoat(ctx, state.time);
  drawGround(ctx);
}
