import * as THREE from 'three'

// Treats the 3x3 sheet as a lookup table. `uGaze` is a continuous position 0..2
// on both axes (x: column, y: row from top).
//   uSharp >= 0.5  -> hard switch to the nearest frame (crisp, no fading)
//   uSharp <  0.5  -> bilinear cross-fade between the four nearest frames
// A light unsharp mask (uSharpen) counteracts the softness of upscaling.
const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  uniform sampler2D uSheet;
  uniform vec2 uGaze;       // 0..2
  uniform float uSharp;     // 1 = nearest frame, 0 = smooth blend
  uniform float uSharpen;   // unsharp-mask strength (0 = off)
  uniform vec2 uTexel;      // one texel, in cell-local uv units
  varying vec2 vUv;

  const float INSET = 0.004; // keep samples inside the cell so neighbours never bleed in

  vec2 cellUv(vec2 uv) { return clamp(uv, vec2(INSET), vec2(1.0 - INSET)); }

  // col/row counted from the TOP-left.
  vec4 cell(float col, float row, vec2 uv) {
    vec2 u = cellUv(uv);
    return texture2D(uSheet, vec2((col + u.x) / 3.0, (2.0 - row + u.y) / 3.0));
  }

  void main() {
    vec2 uv = mix(vec2(INSET), vec2(1.0 - INSET), vUv);
    vec4 col;

    if (uSharp >= 0.5) {
      vec2 idx = clamp(floor(uGaze + 0.5), 0.0, 2.0);
      col = cell(idx.x, idx.y, uv);
      // unsharp mask from 4 neighbours
      vec3 blur = (
        cell(idx.x, idx.y, uv + vec2( uTexel.x, 0.0)).rgb +
        cell(idx.x, idx.y, uv + vec2(-uTexel.x, 0.0)).rgb +
        cell(idx.x, idx.y, uv + vec2(0.0,  uTexel.y)).rgb +
        cell(idx.x, idx.y, uv + vec2(0.0, -uTexel.y)).rgb) * 0.25;
      col.rgb = clamp(col.rgb + (col.rgb - blur) * uSharpen, 0.0, 1.0);
    } else {
      vec2 base = clamp(floor(uGaze), 0.0, 1.0);
      vec2 f = clamp(uGaze - base, 0.0, 1.0);
      vec4 a = cell(base.x,       base.y,       uv);
      vec4 b = cell(base.x + 1.0, base.y,       uv);
      vec4 c = cell(base.x,       base.y + 1.0, uv);
      vec4 d = cell(base.x + 1.0, base.y + 1.0, uv);
      a.rgb *= a.a; b.rgb *= b.a; c.rgb *= c.a; d.rgb *= d.a;   // premultiplied blend
      col = mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      col.rgb /= max(col.a, 0.0001);
    }

    gl_FragColor = col;
    #include <colorspace_fragment>
  }
`

export function createGazeMaterial(texture, sharpen = 0.6) {
  const img = texture.image
  return new THREE.ShaderMaterial({
    uniforms: {
      uSheet: { value: texture },
      uGaze: { value: new THREE.Vector2(1, 1) },
      uSharp: { value: 1 },
      uSharpen: { value: sharpen },
      // one texel in cell-local uv units (a cell is 1/3 of the sheet)
      uTexel: { value: new THREE.Vector2(3 / img.width, 3 / img.height) },
    },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
  })
}
