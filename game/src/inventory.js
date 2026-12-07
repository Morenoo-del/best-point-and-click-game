// inventory.js — the inventory strip along the bottom of the screen.
// Two objects live here: the Brass Key and the Oil Can. Click one to
// pick it up, then click a hotspot to use it there.

import { INVENTORY_Y } from './state.js';

export const SLOT_SIZE = 52;
export const SLOT_GAP = 14;

// Slot rectangles, computed from the strip layout.
export function inventorySlots(state) {
  const totalWidth = state.inventory.length * SLOT_SIZE
    + (state.inventory.length - 1) * SLOT_GAP;
  const startX = (1280 - totalWidth) / 2;
  return state.inventory.map((item, i) => ({
    item,
    x: startX + i * (SLOT_SIZE + SLOT_GAP),
    y: INVENTORY_Y,
    w: SLOT_SIZE,
    h: SLOT_SIZE,
  }));
}

export function slotAt(state, x, y) {
  for (const slot of inventorySlots(state)) {
    if (x >= slot.x && x <= slot.x + slot.w && y >= slot.y && y <= slot.y + slot.h) {
      return slot;
    }
  }
  return null;
}

function drawBrassKeyIcon(ctx, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.6);
  ctx.strokeStyle = '#8a6a12';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-10, 0, 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-3, 0);
  ctx.lineTo(16, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(11, 0);
  ctx.lineTo(11, 7);
  ctx.moveTo(16, 0);
  ctx.lineTo(16, 7);
  ctx.stroke();
  ctx.restore();
}

function drawOilCanIcon(ctx, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  // Can body.
  ctx.fillStyle = '#b8bcc2';
  ctx.beginPath();
  ctx.roundRect(-12, -6, 22, 18, 4);
  ctx.fill();
  ctx.strokeStyle = '#5a6068';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Spout.
  ctx.strokeStyle = '#8a9098';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(8, -2);
  ctx.lineTo(17, -12);
  ctx.stroke();
  // Handle.
  ctx.strokeStyle = '#5a6068';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(-2, -8, 7, Math.PI, 0);
  ctx.stroke();
  // A drop of oil.
  ctx.fillStyle = '#3a2f10';
  ctx.beginPath();
  ctx.moveTo(18, -14);
  ctx.quadraticCurveTo(22, -8, 18, -5);
  ctx.quadraticCurveTo(14, -8, 18, -14);
  ctx.fill();
  ctx.restore();
}

const ICON_DRAWERS = {
  'brass-key': drawBrassKeyIcon,
  'oil-can': drawOilCanIcon,
};

/** Draw the strip: a labelled bar with one slot per inventory object. */
export function drawInventoryStrip(ctx, state) {
  const stripY = INVENTORY_Y - 8;
  ctx.fillStyle = 'rgba(22, 16, 10, 0.92)';
  ctx.fillRect(0, stripY, 1280, 88);
  ctx.fillStyle = '#e8b93a';
  ctx.fillRect(0, stripY, 1280, 3);
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillStyle = '#d8cdb4';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('INVENTORY  ·  2 objects', 24, stripY + 44);
  ctx.font = '15px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(
    state.selectedItem
      ? `Holding: ${state.inventory.find((i) => i.id === state.selectedItem)?.name ?? ''} — click a glowing spot to use it`
      : 'Click an object, then click a glowing spot to use it there',
    1256,
    stripY + 44,
  );

  for (const slot of inventorySlots(state)) {
    const selected = state.selectedItem === slot.item.id;
    ctx.fillStyle = selected ? '#4a3a12' : '#2e2620';
    ctx.beginPath();
    ctx.roundRect(slot.x, slot.y, slot.w, slot.h, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffe9a8' : '#8a7a5a';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.stroke();
    const drawIcon = ICON_DRAWERS[slot.item.id];
    if (drawIcon) drawIcon(ctx, slot.x + slot.w / 2, slot.y + slot.h / 2);
    ctx.font = '12px Georgia, serif';
    ctx.fillStyle = '#f2e8d5';
    ctx.textAlign = 'center';
    ctx.fillText(slot.item.name, slot.x + slot.w / 2, slot.y + slot.h + 14);
  }
}
