import { useEffect, useRef } from "react";
import "./wave.css";

// Animated color-wave background: a WebGL fragment shader draws flowing
// rainbow waves in the site tints, masked to a curved diagonal ribbon on the
// right so text on the left stays readable. Pauses when the tab is hidden
// and renders one still frame for prefers-reduced-motion and on touch devices.

const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform highp vec2 res;
uniform highp float t;
uniform float dark;
uniform highp float anchor;
uniform float maxU;     // cap on the shape unit (1280px-wide hero), canvas px
uniform float strength; // 0.6 below lg, 0.95 from lg up

// 2D simplex noise (Ashima Arts / Stefan Gustavson, MIT)
highp vec3 permute(highp vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
highp float snoise(highp vec2 v) {
  const highp vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  highp vec2 i = floor(v + dot(v, C.yy));
  highp vec2 x0 = v - i + dot(i, C.xx);
  highp vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  highp vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  highp vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  highp vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  highp vec3 x = 2.0 * fract(p * C.www) - 1.0;
  highp vec3 h = abs(x) - 0.5;
  highp vec3 ox = floor(x + 0.5);
  highp vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  highp vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

vec3 palette(float h) {
  // Cyclic: violet -> blue -> teal -> amber -> orange -> rose -> fuchsia -> violet
  vec3 P[8];
  P[0] = vec3(0.655, 0.545, 0.980);
  P[1] = vec3(0.376, 0.647, 0.980);
  P[2] = vec3(0.176, 0.831, 0.749);
  P[3] = vec3(0.984, 0.749, 0.141);
  P[4] = vec3(0.984, 0.573, 0.235);
  P[5] = vec3(0.984, 0.443, 0.522);
  P[6] = vec3(0.910, 0.475, 0.976);
  P[7] = vec3(0.655, 0.545, 0.980);
  float k = fract(h) * 7.0;
  vec3 col = P[0];
  for (int i = 0; i < 7; i++) {
    float f = clamp(k - float(i), 0.0, 1.0);
    col = mix(col, P[i + 1], f * f * (3.0 - 2.0 * f));
  }
  return col;
}

float sdist(vec2 p, vec2 a, vec2 b) {
  // Signed distance from p to the line a->b (positive on the right of the direction a->b,
  // with y pointing down).
  vec2 d = b - a;
  return ((p.x - a.x) * d.y - (p.y - a.y) * d.x) / length(d);
}

highp float h1(highp float n) { return fract(sin(n * 127.1) * 43758.5453); }
float vn(float x) {
  float i = floor(x);
  float f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(h1(i), h1(i + 1.0), f);
}

float SF = 1.0; // strand density: 1 on desktop, lower on small screens so strands don't alias into dots
vec3 silk(float s, float hue, float y) {
  vec3 col = palette(hue);
  float l = dot(col, vec3(0.3, 0.59, 0.11));
  col = clamp(vec3(l) + (col - vec3(l)) * 1.45, 0.0, 1.0);   // richer, more saturated
  float n1 = s * 1800.0 * SF;
  float gap = abs(fract(n1) - 0.5) * 2.0;
  float fib = h1(floor(n1)) * 0.5 + h1(floor(s * 500.0 * SF) + 3.0) * 0.25
            + vn(s * 200.0 + y * 2.0) * 0.25 - 0.2 * clamp((gap - 0.75) / 0.25, 0.0, 1.0);
  return col * (0.86 + 0.14 * fib);                          // fine silk strands
}

void main() {
  vec2 uv = gl_FragCoord.xy / res;
  // Shape units scale with the hero's width (1 unit = 0.527 x width, i.e. the viewport height
  // of a 1920x1011 screen), x measured from the content column's right side, y down from the
  // top. Sizing by width keeps the composition the same on short and tall heroes.
  // Portrait (phones): size by height instead, so the river keeps desktop-like gentle curves
  // instead of squeezing many wiggles into a tall, narrow screen.
  float U = min(max(res.x * 0.527, res.y * 0.6), maxU);
  float narrow = clamp((res.y / res.x - 0.8) / 0.8, 0.0, 1.0);   // 0 landscape, 1 tall portrait
  highp vec2 p = vec2((gl_FragCoord.x - anchor) / U, (res.y - gl_FragCoord.y) / U);
  float py = p.y;

  // A rainbow river: one band meandering down from the top right, with no folds. Its
  // centerline slowly sways; colors run across it (violet bank -> amber -> rose bank) and
  // streaks drift along it, so it reads as flowing water.
  // Tall screens (phones): a cleaner shape, one gentle curve, no small wiggle or width bulge.
  float wig1 = mix(1.0, 0.45, narrow);
  float wig2 = 1.0 - narrow;
  float cx = -0.06 + 0.10 * narrow - 0.22 * py + wig1 * 0.07 * sin(py * 3.2 - t * 0.22) + wig2 * 0.03 * sin(py * 7.0 + t * 0.15);
  float w = mix(0.42, 0.34, narrow) + wig2 * 0.06 * sin(py * 2.3 + 1.0 + t * 0.1);          // half width, gently breathing          // half width, gently breathing
  // fewer strands when rendering at lower resolution (U = 1518 on a 1920px hero at 1.5x)
  SF = 0.1 * mix(1.0, 0.3, narrow) * min(1.0, U / 1518.0);   // a tenth of the strands: soft, broad fibers
  float slope = -0.22 + wig1 * 0.224 * cos(py * 3.2 - t * 0.22) + wig2 * 0.21 * cos(py * 7.0 + t * 0.15);
  float d = (p.x - cx) / sqrt(1.0 + slope * slope);                // distance across the flow
  float s = clamp(d / w * 0.5 + 0.5, 0.0, 1.0);                    // 0 left bank, 1 right bank
  // Rainbow-bridge beam: prismatic bands that shimmer along the flow, fast thin energy
  // streaks and a bright core.
  highp float along = py - t * 0.12;                                     // fast downstream rush
  float sh = 0.04 * snoise(vec2(s * 2.0, along * 1.5));
  // rose -> orange -> amber -> teal -> blue -> violet across the beam (violet only as the far edge)
  float hue = 0.70 - 0.66 * s + 0.04 * sin(along * 6.0 + s * 4.0) + sh;
  vec3 col = silk(s, hue, py);
  float l = dot(col, vec3(0.3, 0.59, 0.11));
  col = clamp(vec3(l) + (col - vec3(l)) * 1.25, 0.0, 1.0);

  // energy streaks: very thin, long, racing along the beam
  // Anti-aliased: ds = how much s changes per canvas pixel (narrower river or lower
  // resolution -> bigger). Each streak edge is softened by about one pixel's worth of
  // noise change, and streaks too thin to draw cleanly fade out instead of stair-stepping.
  float ds = 1.0 / (2.0 * w * U);                                // d is a true distance, so this holds on bends too
  float px1 = 90.0 * ds * 1.5;                                   // noise change per pixel (approx)
  float px2 = 35.0 * ds * 1.5;
  float st = snoise(vec2(s * 90.0, along * 1.2));
  float st2 = snoise(vec2(s * 35.0 + 7.0, along * 2.0 + 3.0));
  float streak = smoothstep(0.6 - px1, 0.8 + px1, st) * (1.0 - smoothstep(0.3, 0.6, px1))
               + 0.6 * smoothstep(0.65 - px2, 0.85 + px2, st2) * (1.0 - smoothstep(0.3, 0.6, px2));
  col += (1.0 - col) * 0.45 * clamp(streak, 0.0, 1.0);

  // bright core
  float core = exp(-pow((s - 0.5) / 0.09, 2.0));
  col += (1.0 - col) * 0.55 * core * (0.8 + 0.2 * sin(along * 20.0));


  float edge = 1.0 - abs(s * 2.0 - 1.0);                           // 1 mid, 0 at banks
  float acc = smoothstep(0.0, 0.06, edge) * step(abs(d), w);   // crisp banks
  acc *= smoothstep(-0.15, 0.1, py);
  float mask = acc * smoothstep(0.0, 0.3, uv.y);    // fade toward the bottom of the hero

  if (dark > 0.5) {
    // Dark: glow over the near-black page.
    float alpha = mask * strength;
    gl_FragColor = vec4(col * alpha, alpha); // premultiplied
  } else {
    // Light: "multiply" the page's white (--canvas) by the wave, so the band stays
    // saturated instead of washing out. Done here because the
    // hero is \`isolate\`, so CSS mix-blend-mode would have no backdrop to blend with.
    vec3 bg = vec3(1.0);
    vec3 tint = bg * mix(vec3(1.0), col, strength);
    gl_FragColor = vec4(tint * mask, mask); // premultiplied
  }
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS))
    throw new Error(gl.getShaderInfoLog(sh) ?? "shader");
  return sh;
}

export function Wave() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", {
      premultipliedAlpha: true,
      antialias: false,
    });
    if (!gl) {
      canvas.dataset.fallback = "";
      return;
    }

    let prog: WebGLProgram;
    try {
      prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
      // Phones: medium precision by default (much faster on many mobile GPUs); the hash,
      // noise, time and position math is marked highp in the shader so it stays stable.
      const frag = matchMedia("(hover: none)").matches
        ? FRAG.replace("precision highp float;", "precision mediump float;")
        : FRAG;
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, frag));
      gl.linkProgram(prog);
      gl.useProgram(prog);
    } catch (e) {
      console.warn("wave shader:", e);
      canvas.dataset.fallback = "";
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "res");
    const uT = gl.getUniformLocation(prog, "t");
    const uDark = gl.getUniformLocation(prog, "dark");
    const uAnchor = gl.getUniformLocation(prog, "anchor");
    const uStrength = gl.getUniformLocation(prog, "strength");
    const uMaxU = gl.getUniformLocation(prog, "maxU");
    // Softer below lg, where the full-width headline sits on the ribbon.
    const desktop = matchMedia("(min-width: 1024px)");

    // Render at reduced resolution: the image is soft, so this is invisible and cheap.
    // Phones: lower still, and 30fps — the GPU is shared with scrolling.
    const touch = matchMedia("(hover: none)").matches;
    const scale = touch ? 0.75 : 1;
    const minGap = touch ? 1000 / 30 - 2 : 0;
    // One still frame instead of animating: reduced motion, and touch devices (phones and
    // tablets), where the GPU is better spent on scrolling.
    const reduce =
      matchMedia("(prefers-reduced-motion: reduce)").matches || touch;
    let started = false; // frame() exists only after setup below
    const resize = () => {
      const w = Math.round(canvas.clientWidth * scale);
      const h = Math.round(canvas.clientHeight * scale);
      // Mobile browsers fire resize when the address bar slides in/out; skip if nothing changed.
      if (started && w === canvas.width && h === canvas.height) return;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (reduce && started) requestAnimationFrame(frame); // resizing clears the still frame
    };
    resize();
    addEventListener("resize", resize);

    const start = performance.now() - 20000; // start mid-flow
    let raf = 0;
    started = true;
    let last = 0;
    let visible = true;
    // Touch: pause while the page scrolls, so scrolling gets the whole GPU; resume shortly after.
    let scrolling = false;
    let scrollTimer = 0;
    const running = () => !reduce && !document.hidden && visible && !scrolling;
    const frame = (now: number) => {
      if (now - last < minGap) {
        if (running()) raf = requestAnimationFrame(frame);
        return;
      }
      last = now;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      // Still mode: always the same moment, so a redraw (resize, theme) shows the same shape.
      gl.uniform1f(uT, reduce ? 20 : (now - start) / 1000);
      gl.uniform1f(
        uDark,
        document.documentElement.classList.contains("dark") ? 1 : 0,
      );
      // Shape stops growing past a 1280px-wide hero: same proportions as laptops up to there,
      // a fixed size (more empty space around it) on bigger desktops.
      gl.uniform1f(uMaxU, 1280 * 0.527 * scale);
      gl.uniform1f(uStrength, desktop.matches ? 0.95 : 0.6);
      // right edge of the max-w-7xl (1280px) content column, in canvas pixels
      const cw = canvas.clientWidth;
      gl.uniform1f(uAnchor, (cw / 2 + Math.min(640, cw / 2 - 16)) * scale);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (running()) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (running()) raf = requestAnimationFrame(frame);
    };
    // Stop drawing once the hero is scrolled out of view.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      onVis();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", onVis);
    const onScroll = () => {
      if (!scrolling) {
        scrolling = true;
        cancelAnimationFrame(raf);
      }
      clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrolling = false;
        onVis();
      }, 150);
    };
    if (touch) addEventListener("scroll", onScroll, { passive: true });
    // Redraw once on theme change when not animating
    const mo = new MutationObserver(() => {
      if (reduce) requestAnimationFrame(frame);
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      removeEventListener("scroll", onScroll);
      clearTimeout(scrollTimer);
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="wave-canvas" />;
}
