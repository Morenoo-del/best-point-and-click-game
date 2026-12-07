// hotspots.js — the three clickable spots in the scene, and the
// fisherman who lives at one of them. A hotspot answers with a glow,
// a label, and a pointer cursor, so it always looks usable.

import { GROUND_Y } from './state.js';

// Each hotspot: where it is, what it is called, and where Wren walks to.
export const HOTSPOTS = [
  {
    id: 'lighthouse-door',
    name: 'Lighthouse Door',
    x: 154, y: 440, radius: 46,
    standX: 230, standY: GROUND_Y,
  },
  {
    id: 'lantern-post',
    name: 'Pier Lantern',
    x: 957, y: 484, radius: 44,
    standX: 880, standY: GROUND_Y,
  },
  {
    id: 'old-marlow',
    name: 'Old Marlow',
    x: 815, y: 512, radius: 52,
    standX: 745, standY: GROUND_Y,
  },
];

export function hotspotAt(x, y) {
  for (const spot of HOTSPOTS) {
    const dx = x - spot.x;
    const dy = y - spot.y;
    if (dx * dx + dy * dy <= spot.radius * spot.radius) return spot;
  }
  return null;
}

/** Draw Old Marlow, the fisherman NPC, standing by his catch basket. */
export function drawMarlow(ctx, state) {
  const x = 815;
  const y = GROUND_Y;
  const talkBob = state.dialogue && state.dialogue.speaker === 'Old Marlow'
    ? Math.sin(state.time * 8) * 1.5
    : 0;
  ctx.save();
  ctx.translate(x, y - talkBob);

  // Shadow.
  ctx.fillStyle = 'rgba(20, 14, 8, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, talkBob + 2, 24, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs and boots.
  ctx.strokeStyle = '#3a332c';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-5, -30);
  ctx.lineTo(-7, 0);
  ctx.moveTo(5, -30);
  ctx.lineTo(8, 0);
  ctx.stroke();

  // Long grey-blue fisherman's coat.
  ctx.fillStyle = '#5a6d7a';
  ctx.beginPath();
  ctx.moveTo(-14, -72);
  ctx.quadraticCurveTo(0, -78, 14, -72);
  ctx.lineTo(18, -28);
  ctx.quadraticCurveTo(0, -22, -18, -28);
  ctx.closePath();
  ctx.fill();

  // White beard and weathered face.
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath();
  ctx.arc(0, -84, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.moveTo(-9, -80);
  ctx.quadraticCurveTo(0, -62, 9, -80);
  ctx.quadraticCurveTo(4, -70, 0, -70);
  ctx.quadraticCurveTo(-4, -70, -9, -80);
  ctx.closePath();
  ctx.fill();

  // Wide-brimmed hat.
  ctx.fillStyle = '#6b4a2f';
  ctx.beginPath();
  ctx.ellipse(0, -92, 17, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -94, 9, Math.PI, 0);
  ctx.fill();

  // Fishing rod leaning on his shoulder.
  ctx.strokeStyle = '#8a6a3a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(16, -60);
  ctx.lineTo(34, -118);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(240, 240, 240, 0.7)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(34, -118);
  ctx.quadraticCurveTo(44, -90, 40, -58);
  ctx.stroke();

  ctx.restore();

  // Basket of the morning's catch beside him.
  ctx.fillStyle = '#8a6a3a';
  ctx.beginPath();
  ctx.ellipse(862, GROUND_Y - 4, 18, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b8c8d0';
  ctx.beginPath();
  ctx.ellipse(858, GROUND_Y - 12, 8, 4, -0.4, 0, Math.PI * 2);
  ctx.ellipse(868, GROUND_Y - 11, 7, 4, 0.3, 0, Math.PI * 2);
  ctx.fill();
}

/** Draw the pulsing glint ring and label over every hotspot. */
export function drawHotspotGlints(ctx, state, showLabels) {
  const pulse = 0.55 + Math.sin(state.time * 2.4) * 0.3;
  for (const spot of HOTSPOTS) {
    const hovered = state.hoveredHotspot === spot.id;
    const r = spot.radius * (hovered ? 1.06 : 0.94 + Math.sin(state.time * 2.4) * 0.03);
    ctx.save();
    ctx.globalAlpha = hovered ? 0.95 : pulse;
    ctx.strokeStyle = '#ffe9a8';
    ctx.lineWidth = hovered ? 3.5 : 2.5;
    ctx.setLineDash([10, 7]);
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // A small four-point sparkle at the top of the ring.
    const sx = spot.x;
    const sy = spot.y - r - 6;
    ctx.fillStyle = '#fff3c8';
    ctx.beginPath();
    ctx.moveTo(sx, sy - 8);
    ctx.quadraticCurveTo(sx + 2, sy - 2, sx + 8, sy);
    ctx.quadraticCurveTo(sx + 2, sy + 2, sx, sy + 8);
    ctx.quadraticCurveTo(sx - 2, sy + 2, sx - 8, sy);
    ctx.quadraticCurveTo(sx - 2, sy - 2, sx, sy - 8);
    ctx.fill();
    ctx.restore();

    if (hovered || showLabels) {
      // A small "use" hint rides under the name when an item is held.
      const label = spot.name + (state.selectedItem && hovered ? ' — use item here' : '');
      ctx.font = 'bold 17px Georgia, serif';
      const w = ctx.measureText(label).width + 20;
      const lx = Math.max(8, Math.min(1280 - w - 8, spot.x - w / 2));
      const ly = spot.y - spot.radius - 34;
      ctx.fillStyle = 'rgba(24, 18, 10, 0.88)';
      ctx.beginPath();
      ctx.roundRect(lx, ly, w, 26, 6);
      ctx.fill();
      ctx.strokeStyle = '#ffe9a8';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#ffe9a8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, lx + w / 2, ly + 14);
    }
  }
}
