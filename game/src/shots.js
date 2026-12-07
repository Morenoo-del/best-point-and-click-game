// shots.js — deterministic states for the maker's screenshots.
// ?shot=cover shows the opening scene with every hotspot labelled.
// ?shot=lantern shows the pier lantern lit. ?shot=talk shows Marlow
// mid-conversation. ?shot=ending shows the lighthouse beam sweeping
// after the win. These are real states of the same game code.

import { setDialogue, setNarration } from './state.js';
import { marlowLine } from './dialogue.js';

export function applyShotPreset(state, shot) {
  if (!shot) return false;
  if (shot === 'cover') {
    state.showAllLabels = true;
    setDialogue(state, 'Old Marlow', 'Evening, Wren. Your gran kept this light for forty years, and tonight it sits dark. The pier lantern needs oil, and the lighthouse door needs its key.', 3600);
    return true;
  }
  if (shot === 'lantern') {
    state.flags.lanternLit = true;
    state.flags.metMarlow = true;
    state.hero.x = 880;
    state.hero.facing = 1;
    setDialogue(state, 'Wren', 'There — the pier lantern drinks the oil and wakes up. Warm light spills across the planks.', 3600);
    setNarration(state, 'The pier lantern burns. Now the lighthouse door — and the key in your pocket.');
    return true;
  }
  if (shot === 'talk') {
    state.flags.metMarlow = true;
    state.flags.lanternLit = true;
    state.hero.x = 700;
    state.hero.facing = 1;
    // Marlow mid-story, remembering the lantern Wren just lit.
    setDialogue(state, 'Old Marlow', marlowLine(state), 3600);
    setNarration(state, 'Marlow remembers everything you do — and so does this harbour.');
    return true;
  }
  if (shot === 'ending') {
    state.flags.metMarlow = true;
    state.flags.lanternLit = true;
    state.flags.doorUnlocked = true;
    state.flags.lightOn = true;
    state.flags.gameWon = true;
    state.hero.x = 300;
    state.hero.facing = 1;
    setDialogue(state, 'Wren', 'The great lamp catches — and the beam sweeps out over the black water, turning night into a road home. The light is lit!', 3600);
    setNarration(state, 'The light is lit! Gullhaven harbour is safe tonight. You win — thank you for playing.');
    return true;
  }
  return false;
}
