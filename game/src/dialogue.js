// dialogue.js — what Wren and Old Marlow say, and how Marlow
// remembers what Wren has already done. The story is told in the
// dialogue box at the bottom of the screen.

import { setDialogue, setNarration } from './state.js';

/** Marlow's line depends on what Wren has done — he remembers. */
export function marlowLine(state) {
  const f = state.flags;
  if (f.gameWon) {
    return 'There she burns, Wren! Gullhaven can see its way home again. Your gran would be proud of you tonight.';
  }
  if (f.doorUnlocked) {
    return 'The door stands open and the lamp is lit — go on up, Wren. The light is yours to keep now.';
  }
  if (f.lanternLit) {
    return 'Aye, the pier lantern burns again! That is the first light this harbour has seen in weeks. Now the lighthouse door, Wren — your key should fit it.';
  }
  if (f.metMarlow) {
    return 'Still here? The pier lantern is dry as a bone — it needs oil before it will burn. And the lighthouse door is locked tight, mind.';
  }
  return 'Evening, Wren. Your gran kept this light for forty years, and tonight it sits dark. The pier lantern needs oil, and the lighthouse door needs its key. You have both on you — I saw you pack them.';
}

export function talkToMarlow(state) {
  const firstMeeting = !state.flags.metMarlow;
  state.flags.metMarlow = true;
  setDialogue(state, 'Old Marlow', marlowLine(state), 7);
  if (firstMeeting) {
    setNarration(state, 'Marlow remembers everything you do — and so does this harbour.');
  }
}

export function wrenLooksAtDoor(state) {
  const f = state.flags;
  if (f.gameWon) {
    setDialogue(state, 'Wren', 'The light turns above us, and every boat out there can find its way home. Gran, we did it.', 6);
  } else if (f.doorUnlocked) {
    setDialogue(state, 'Wren', 'The door is open. The lamp room is just up those stairs — the great lamp is waiting.', 5);
  } else if (f.lanternLit) {
    setDialogue(state, 'Wren', 'The lighthouse door is locked, but the pier lantern burns now. The brass key in my pocket should turn this lock.', 6);
  } else {
    setDialogue(state, 'Wren', 'The lighthouse door is locked. The brass key in my pocket should fit — if I use it here.', 6);
  }
}

export function wrenLooksAtLantern(state) {
  const f = state.flags;
  if (f.lanternLit) {
    setDialogue(state, 'Wren', 'The pier lantern burns warm and steady. One light back in the harbour.', 5);
  } else {
    setDialogue(state, 'Wren', 'The pier lantern is cold and dry. It needs oil before it will burn again.', 6);
  }
}

/** Draw the dialogue box and the narration line above the inventory. */
export function drawDialogueBox(ctx, state) {
  // Narration line, always visible.
  ctx.font = 'italic 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(24, 18, 10, 0.72)';
  const nw = ctx.measureText(state.narration).width + 28;
  ctx.beginPath();
  ctx.roundRect((1280 - nw) / 2, 596, nw, 30, 8);
  ctx.fill();
  ctx.fillStyle = '#f2e8d5';
  ctx.fillText(state.narration, 640, 612);

  if (!state.dialogue) return;
  // The box sits high under the title ribbon, so Wren and Marlow stay
  // visible on the ground while they speak — the cover screenshot needs
  // the character, the hotspots, the dialogue and the inventory at once.
  const boxX = 230;
  const boxY = 80;
  const boxW = 820;
  const boxH = 104;
  ctx.fillStyle = 'rgba(22, 16, 10, 0.92)';
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 10);
  ctx.fill();
  ctx.strokeStyle = '#e8b93a';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  // Speaker name tag.
  ctx.font = 'bold 16px Georgia, serif';
  const nameW = ctx.measureText(state.dialogue.speaker).width + 24;
  ctx.fillStyle = '#e8b93a';
  ctx.beginPath();
  ctx.roundRect(boxX + 18, boxY - 14, nameW, 28, 6);
  ctx.fill();
  ctx.fillStyle = '#241a10';
  ctx.textAlign = 'center';
  ctx.fillText(state.dialogue.speaker, boxX + 18 + nameW / 2, boxY + 1);
  // The line itself, wrapped to the box.
  ctx.font = '19px Georgia, serif';
  ctx.fillStyle = '#f7efdd';
  ctx.textAlign = 'left';
  wrapText(ctx, state.dialogue.text, boxX + 26, boxY + 34, boxW - 52, 27);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line !== '') ctx.fillText(line, x, cy);
}
