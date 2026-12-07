// puzzle.js — the story puzzle: what happens when Wren uses an
// inventory object on a hotspot, and how the game is won.
// The puzzle follows the story, not brute-force combining: oil feeds
// the lantern, the key opens the lighthouse, and only in that order
// does the light come back.

import { setDialogue, setFeedback, setNarration } from './state.js';
import { talkToMarlow, wrenLooksAtDoor, wrenLooksAtLantern } from './dialogue.js';

function lightTheLantern(state) {
  state.flags.lanternLit = true;
  setDialogue(state, 'Wren', 'There — the pier lantern drinks the oil and wakes up. Warm light spills across the planks.', 6);
  setNarration(state, 'The pier lantern burns. Now the lighthouse door — and the key in your pocket.');
  setFeedback(state, 'The lantern is lit!');
}

function unlockTheDoor(state) {
  state.flags.doorUnlocked = true;
  setDialogue(state, 'Wren', 'The brass key turns with a deep, happy clunk. The lighthouse door swings open.', 6);
  setNarration(state, 'The door stands open. Climb to the lamp room and light the great lamp!');
  setFeedback(state, 'The lighthouse door is unlocked!');
}

function lightTheGreatLamp(state) {
  state.flags.lightOn = true;
  state.flags.gameWon = true;
  setDialogue(state, 'Wren', 'The great lamp catches — and the beam sweeps out over the black water, turning night into a road home. The light is lit!', 8);
  setNarration(state, 'The light is lit! Gullhaven harbour is safe tonight. You win — thank you for playing.');
  setFeedback(state, '★ The light is lit! ★');
}

/** Use the selected inventory item on a hotspot. Returns true if it did something. */
export function useItemOnHotspot(state, itemId, hotspotId) {
  if (itemId === 'oil-can' && hotspotId === 'lantern-post') {
    if (state.flags.lanternLit) {
      setDialogue(state, 'Wren', 'The lantern already burns bright. No more oil needed.', 4);
      return true;
    }
    lightTheLantern(state);
    return true;
  }
  if (itemId === 'brass-key' && hotspotId === 'lighthouse-door') {
    if (state.flags.doorUnlocked) {
      setDialogue(state, 'Wren', 'The door is already unlocked — it stands open.', 4);
      return true;
    }
    if (!state.flags.lanternLit) {
      setDialogue(state, 'Wren', 'The key fits, but the lock is stiff with cold and dark. The pier lantern should burn first — light finds the way.', 7);
      setNarration(state, 'The lock will not turn in the dark. Light the pier lantern first.');
      return true;
    }
    unlockTheDoor(state);
    return true;
  }
  if (itemId === 'brass-key' && hotspotId === 'lantern-post') {
    setDialogue(state, 'Wren', 'The lantern has no keyhole — it needs oil, not a key.', 5);
    return true;
  }
  if (itemId === 'oil-can' && hotspotId === 'lighthouse-door') {
    setDialogue(state, 'Wren', 'Oil on the hinges? The door needs its key, not grease.', 5);
    return true;
  }
  if (hotspotId === 'old-marlow') {
    setDialogue(state, 'Old Marlow', 'Keep your treasures, Wren — I have all I need: a boat, a rod, and a harbour that remembers.', 6);
    return true;
  }
  setDialogue(state, 'Wren', 'That does nothing here.', 3);
  return true;
}

/** What happens when Wren clicks a hotspot with empty hands. */
export function inspectHotspot(state, hotspotId) {
  if (hotspotId === 'lighthouse-door') {
    if (state.flags.doorUnlocked && !state.flags.gameWon) {
      lightTheGreatLamp(state);
      return;
    }
    wrenLooksAtDoor(state);
    return;
  }
  if (hotspotId === 'lantern-post') {
    wrenLooksAtLantern(state);
    return;
  }
  if (hotspotId === 'old-marlow') {
    talkToMarlow(state);
  }
}
