// main.js — boots Wren & the Last Light: the game loop, mouse and
// keyboard input, and the draw order (scene, NPC, hero, hotspots,
// dialogue, inventory). Everything is drawn on one canvas.

import { createInitialState, clearExpiredOverlays, GROUND_Y } from './state.js';
import { drawScene } from './scene.js';
import { drawHero, updateHeroWalk, sendHeroTo } from './character.js';
import { drawMarlow, drawHotspotGlints, hotspotAt, HOTSPOTS } from './hotspots.js';
import { drawDialogueBox } from './dialogue.js';
import { drawInventoryStrip, slotAt } from './inventory.js';
import { useItemOnHotspot, inspectHotspot } from './puzzle.js';
import { playClick, playSuccessChime, playThud, playGreeting } from './audio.js';
import { applyShotPreset } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createInitialState();

// A queued action runs once Wren finishes walking to the hotspot.
let pendingAction = null;

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 1280,
    y: ((event.clientY - rect.top) / rect.height) * 720,
  };
}

function queueHotspotAction(spot) {
  sendHeroTo(state, spot.standX);
  pendingAction = () => {
    if (state.selectedItem) {
      const itemId = state.selectedItem;
      state.selectedItem = null;
      const before = { ...state.flags };
      useItemOnHotspot(state, itemId, spot.id);
      if (state.flags.lanternLit !== before.lanternLit
        || state.flags.doorUnlocked !== before.doorUnlocked
        || state.flags.gameWon !== before.gameWon) {
        playSuccessChime();
      } else {
        playThud();
      }
    } else {
      playClick();
      if (spot.id === 'old-marlow') playGreeting();
      inspectHotspot(state, spot.id);
    }
  };
}

function handleClick(event) {
  const { x, y } = canvasPoint(event);
  const slot = slotAt(state, x, y);
  if (slot) {
    state.selectedItem = state.selectedItem === slot.item.id ? null : slot.item.id;
    playClick();
    return;
  }
  const spot = hotspotAt(x, y);
  if (spot) {
    queueHotspotAction(spot);
    return;
  }
  if (y > GROUND_Y - 40 && y < 640) {
    // Clicked the walkable ground: Wren walks there.
    pendingAction = null;
    sendHeroTo(state, x);
    playClick();
  }
}

function handleMove(event) {
  const { x, y } = canvasPoint(event);
  const spot = hotspotAt(x, y);
  state.hoveredHotspot = spot ? spot.id : null;
  const slot = slotAt(state, x, y);
  canvas.style.cursor = spot || slot ? 'pointer' : 'default';
}

function handleKey(event) {
  if (event.key === 'Escape') {
    state.selectedItem = null;
    state.dialogue = null;
  }
  if (event.key >= '1' && event.key <= String(HOTSPOTS.length)) {
    const spot = HOTSPOTS[Number(event.key) - 1];
    if (spot) queueHotspotAction(spot);
  }
}

function draw() {
  drawScene(ctx, state);
  drawMarlow(ctx, state);
  drawHero(ctx, state);
  drawHotspotGlints(ctx, state, Boolean(state.showAllLabels));
  drawDialogueBox(ctx, state);
  drawInventoryStrip(ctx, state);
  // Floating feedback text, e.g. "The lantern is lit!".
  if (state.feedback) {
    ctx.font = 'bold 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(24, 18, 10, 0.8)';
    const w = ctx.measureText(state.feedback).width + 36;
    ctx.beginPath();
    ctx.roundRect((1280 - w) / 2, 210, w, 44, 10);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.fillText(state.feedback, 640, 233);
  }
  // Title ribbon and win banner.
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(24, 18, 10, 0.72)';
  ctx.beginPath();
  ctx.roundRect(16, 14, 430, 40, 8);
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText('Wren & the Last Light', 30, 35);
  if (state.flags.gameWon) {
    ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(24, 18, 10, 0.78)';
    ctx.beginPath();
    ctx.roundRect(390, 240, 500, 56, 12);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.fillText('★ THE LIGHT IS LIT ★', 640, 269);
  }
}

let lastTime = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  state.time += dt;
  if (state.flags.lightOn) state.beamAngle += dt * 0.45;
  const stillWalking = updateHeroWalk(state, dt);
  if (!stillWalking && pendingAction) {
    const action = pendingAction;
    pendingAction = null;
    action();
  }
  clearExpiredOverlays(state);
  draw();
  requestAnimationFrame(frame);
}

// Screenshot presets (?shot=cover|lantern|talk|ending) set a real game
// state before the first frame, so the maker's screenshots are renders
// of this same code. Plain play ignores the parameter.
const params = new URLSearchParams(window.location.search);
applyShotPreset(state, params.get('shot'));

canvas.addEventListener('click', handleClick);
canvas.addEventListener('mousemove', handleMove);
canvas.addEventListener('mouseleave', () => { state.hoveredHotspot = null; });
window.addEventListener('keydown', handleKey);
requestAnimationFrame(frame);
