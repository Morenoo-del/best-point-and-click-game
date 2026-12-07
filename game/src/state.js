// state.js — the single source of truth for Wren & the Last Light.
// Everything the scene, the puzzles and the dialogue read lives here,
// so a saved or preset state is just a plain object.

export const SCENE_WIDTH = 1280;
export const SCENE_HEIGHT = 720;
export const GROUND_Y = 560;
export const INVENTORY_Y = 640;

export function createInitialState() {
  return {
    // Where Wren stands and where she is walking to (null = standing still).
    hero: { x: 640, y: GROUND_Y, targetX: null, facing: 1, walkPhase: 0 },
    // Story flags. Marlow the fisherman remembers what Wren has done.
    flags: {
      metMarlow: false,
      lanternLit: false,
      doorUnlocked: false,
      lightOn: false,
      gameWon: false,
    },
    // Inventory: exactly the two objects the strip shows.
    inventory: [
      { id: 'brass-key', name: 'Brass Key', taken: true },
      { id: 'oil-can', name: 'Oil Can', taken: true },
    ],
    selectedItem: null, // id of the inventory item the player picked up, or null
    // Dialogue currently on screen: { speaker, text } or null.
    dialogue: null,
    dialogueUntil: 0,
    // A one-line narration shown above the inventory strip.
    narration: 'Dusk settles over Gullhaven harbour. The lighthouse is dark.',
    // Hovered hotspot id, for the cursor and the label.
    hoveredHotspot: null,
    // Floating sparkles / feedback text, drawn over the scene.
    feedback: null,
    feedbackUntil: 0,
    // Seconds since the game started; drives the pulsing glints and the sea.
    time: 0,
    // The light beam sweep angle once the lighthouse is lit.
    beamAngle: -0.5,
    // Screenshot presets set this to label every hotspot at once.
    showAllLabels: false,
  };
}

export function inventoryItem(state, id) {
  return state.inventory.find((item) => item.id === id) ?? null;
}

export function hasItem(state, id) {
  const item = inventoryItem(state, id);
  return item !== null && item.taken;
}

export function setDialogue(state, speaker, text, seconds = 6) {
  state.dialogue = { speaker, text };
  state.dialogueUntil = state.time + seconds;
}

export function setNarration(state, text) {
  state.narration = text;
}

export function setFeedback(state, text, seconds = 2.5) {
  state.feedback = text;
  state.feedbackUntil = state.time + seconds;
}

export function clearExpiredOverlays(state) {
  if (state.dialogue && state.time > state.dialogueUntil) state.dialogue = null;
  if (state.feedback && state.time > state.feedbackUntil) state.feedback = null;
}
