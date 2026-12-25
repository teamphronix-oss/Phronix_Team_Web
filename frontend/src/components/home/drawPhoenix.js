import toneUrl from "../../assets/phoenix/phoenix-tone.webp";
import facetsUrl from "../../assets/phoenix/phoenix-facets.webp";

// Draws the open-winged phoenix with WebGL. The picture lies on a flexible
// sheet, so the wings can turn about the shoulders and the tail can trail.
// Positions inside the shaders are in units of the original 892 x 1022 artwork.

const SHEET = 72;

const VERTEX = `#version 300 es
in vec2 at;
out vec2 uv;
uniform vec2 canvas;
uniform float scale, rise, lower, bank, sway;

const vec2 ART = vec2(892., 1022.);
const vec2 LEFT = vec2(392., 384.);
const vec2 RIGHT = vec2(528., 386.);
const vec2 CHEST = vec2(462., 420.);

vec2 turn(vec2 p, vec2 centre, float angle) {
  float c = cos(angle), s = sin(angle);
  return centre + mat2(c, s, -s, c) * (p - centre);
}

void main() {
  uv = at;
  vec2 p = at * ART;

  // Wings: the tips swing a little further than the roots.
  float aboveTail = 1. - smoothstep(560., 640., p.y);
  float leftWing = smoothstep(14., -120., p.x - LEFT.x) * aboveTail;
  float rightWing = smoothstep(-14., 120., p.x - RIGHT.x) * aboveTail;
  float leftReach = .55 + .45 * smoothstep(0., 420., length(p - LEFT));
  float rightReach = .55 + .45 * smoothstep(0., 420., length(p - RIGHT));
  p = turn(p, LEFT, -(lower + bank * .6) * leftReach * leftWing);
  p = turn(p, RIGHT, (lower - bank * .6) * rightReach * rightWing);

  // Tail: trails behind the lean, most at its ends.
  float tail = smoothstep(560., 1000., p.y);
  p.x += tail * tail * sway * 46.;
  p.y -= tail * lower * 40.;

  p = turn(p, CHEST, bank * .16);
  vec2 pixel = (p - ART * .5) * scale + canvas * .5 + vec2(0., rise);
  gl_Position = vec4(pixel.x / canvas.x * 2. - 1., 1. - pixel.y / canvas.y * 2., 0., 1.);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D tones;   // brightness and outline
uniform sampler2D facets;  // which way each facet leans
uniform vec2 light;        // measured from the middle of the artwork
uniform float shine, visible;

vec3 flame(float t) {
  const int STEPS = 8;
  float at[STEPS] = float[STEPS](0., .14, .30, .44, .58, .72, .86, 1.);
  vec3 to[STEPS] = vec3[STEPS](
    vec3(30, 5, 8), vec3(72, 10, 14), vec3(142, 20, 20), vec3(214, 46, 18),
    vec3(255, 98, 16), vec3(255, 152, 36), vec3(255, 205, 96), vec3(255, 238, 190));
  vec3 c = to[0];
  for (int i = 1; i < STEPS; i++) c = mix(c, to[i], clamp((t - at[i - 1]) / (at[i] - at[i - 1]), 0., 1.));
  return c / 255.;
}

void main() {
  vec4 tone = texture(tones, uv);
  if (tone.a < .004) discard;
  vec2 lean = texture(facets, uv).xy * 2. - 1.;
  vec2 toLight = light - (uv - .5) * vec2(892., 1022.);
  float near = exp(-dot(toLight, toLight) / (2. * 230. * 230.));
  float caught = dot(lean, toLight / (length(toLight) + 120.));
  float t = tone.r + shine * (caught * .15 + max(caught, 0.) * near * .22 + near * .05);
  float alpha = tone.a * visible;
  color = vec4(flame(clamp(t, 0., 1.)) * alpha, alpha);
}`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

async function loadImage(url) {
  const image = new Image();
  image.src = url;
  await image.decode();
  return image;
}

let images;

// Returns null where WebGL 2 is missing, otherwise { ready, draw }.
export default function createPhoenix(canvas) {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;

  let uniforms = null;

  const setUp = (pictures) => {
    if (gl.isContextLost()) return;
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
    gl.bindAttribLocation(program, 0, "at");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);

    const corners = [];
    const triangles = [];
    for (let y = 0; y <= SHEET; y++) {
      for (let x = 0; x <= SHEET; x++) {
        corners.push(x / SHEET, y / SHEET);
        if (x === SHEET || y === SHEET) continue;
        const i = y * (SHEET + 1) + x;
        triangles.push(i, i + 1, i + SHEET + 1, i + 1, i + SHEET + 2, i + SHEET + 1);
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(corners), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(triangles), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    pictures.forEach((picture, unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    });

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    const names = ["canvas", "scale", "rise", "lower", "bank", "sway", "tones", "facets", "light", "shine", "visible"];
    uniforms = Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)]));
    gl.uniform1i(uniforms.tones, 0);
    gl.uniform1i(uniforms.facets, 1);
  };

  images ??= Promise.all([loadImage(toneUrl), loadImage(facetsUrl)]);
  const ready = images.then(setUp);

  // Browsers can take the graphics memory back, for example on a phone after
  // switching apps. Hide the blank canvas, then set everything up again when it
  // returns.
  let redraw = () => {};
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    uniforms = null;
    canvas.style.visibility = "hidden";
  });
  canvas.addEventListener("webglcontextrestored", async () => {
    setUp(await images);
    redraw();
    canvas.style.visibility = "";
  });

  const draw = ({ rise, lower, bank, sway, light, shine, visible }) => {
    redraw = () => draw({ rise, lower, bank, sway, light, shine, visible });
    if (!uniforms) return;
    const { width, height } = canvas;
    gl.viewport(0, 0, width, height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uniforms.canvas, width, height);
    gl.uniform1f(uniforms.scale, Math.min(width / 985, height / 1080));
    gl.uniform1f(uniforms.rise, rise * height);
    gl.uniform1f(uniforms.lower, lower);
    gl.uniform1f(uniforms.bank, bank);
    gl.uniform1f(uniforms.sway, sway);
    gl.uniform2f(uniforms.light, light[0], light[1]);
    gl.uniform1f(uniforms.shine, shine);
    gl.uniform1f(uniforms.visible, visible);
    gl.drawElements(gl.TRIANGLES, SHEET * SHEET * 6, gl.UNSIGNED_SHORT, 0);
  };

  return { ready, draw };
}
