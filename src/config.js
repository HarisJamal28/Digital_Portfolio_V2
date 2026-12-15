// =============================================================================
//  config.js — asset helper + the puppet's motion tuning.
// =============================================================================

// BASE_URL is './' (see vite.config.js), so these paths work on GitHub Pages.
const BASE = import.meta.env.BASE_URL
export const asset = (path) => `${BASE}${path}`

// 3x3 gaze sheet: rows top→bottom, columns left→right.
export const GAZE_SHEET = asset('textures/gaze-grid.png')

export const TUNING = {
  gazeSmoothing: 5,      // higher = snappier eyes/head
  cursorReach: 0.55,     // fraction of the screen the cursor must travel from the head to hit a grid edge
  gridSharpness: 1.0,    // 1 = hard switch to nearest frame, 0 = cross-fade
  sharpen: 0.6,          // unsharp mask strength
  tiltY: 0.12,
  tiltX: 0.08,
  shiftX: 0.10,
  shiftY: 0.06,
  breathing: 0.006,
  slide: 3.4,            // how fast he crosses the screen between left and right
  heightDesktop: 0.84,    // sprite height as a fraction of the screen
  heightNarrow: 0.34,
  narrowBreakpoint: 860, // px
}

// GitHub account used for the live repository numbers.
export const GITHUB_USER = 'HarisJamal28'
