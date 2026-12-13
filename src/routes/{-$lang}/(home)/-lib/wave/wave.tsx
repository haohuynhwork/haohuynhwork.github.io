import { useEffect, useRef } from "react";
import "./wave.css";

// Animated color-wave background: a WebGL fragment shader draws flowing
// noise in the site palette, masked to a curved diagonal ribbon on the
// right so text on the left stays readable. Pauses when the tab is hidden
// and renders one still frame for prefers-reduced-motion.

const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 res;
uniform float t;
uniform float dark;
uniform float anchor;

// 2D simplex noise (Ashima Arts / Stefan Gustavson, MIT)
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 uv = gl_FragCoord.xy / res;           // 0..1, origin bottom-left
  vec2 p = vec2(uv.x * res.x / res.y, uv.y);  // aspect-corrected
  float s = t * 0.06;

  // Flow field: two warped noise layers
  float n1 = snoise(p * 1.1 + vec2(s, -s * 0.7));
  float n2 = snoise(p * 2.3 - vec2(s * 0.8, s * 0.5) + n1 * 0.6);
  float f = 0.5 + 0.5 * (0.65 * n1 + 0.35 * n2);

  // Palette: peach -> amber -> burnt orange -> coral -> rose
  vec3 c1 = vec3(0.969, 0.776, 0.639);
  vec3 c2 = vec3(0.953, 0.675, 0.325);
  vec3 c3 = vec3(0.831, 0.384, 0.102);
  vec3 c4 = vec3(0.910, 0.514, 0.227); // warm orange #E8833A
  vec3 c5 = vec3(0.722, 0.275, 0.059); // deep rust #B8460F
  vec3 col = mix(c1, c2, smoothstep(0.0, 0.3, f));
  col = mix(col, c3, smoothstep(0.3, 0.55, f));
  col = mix(col, c4, smoothstep(0.55, 0.75, f));
  col = mix(col, c5, smoothstep(0.75, 1.0, f));

  // Fine silky streaks along the flow
  float streak = sin((p.x * 1.4 + p.y) * 90.0 + n1 * 14.0);
  col += 0.008 * streak;

  // Ribbon: a band of fixed width (in viewport-height units) between two
  // gently waving diagonal edges, anchored to the content column's right side
  // so it looks the same on any screen width.
  vec2 q = gl_FragCoord.xy / res.y;
  float a = anchor / res.y;
  float d = q.x - (a - 0.55 + (1.0 - uv.y) * 0.5) + 0.06 * sin(uv.y * 3.0 + t * 0.25);
  float width = 1.05 + 0.1 * sin(uv.y * 2.2 - t * 0.2);
  float mask = smoothstep(0.0, 0.025, d) * (1.0 - smoothstep(width - 0.25, width, d));
  // fade toward the bottom so content below stays calm
  mask *= smoothstep(-0.05, 0.55, uv.y);

  float alpha = mask * mix(0.95, 0.55, dark);
  gl_FragColor = vec4(col * alpha, alpha); // premultiplied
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
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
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

    // Render at reduced resolution: the image is soft, so this is invisible and cheap.
    // Phones: lower still, and 30fps — the GPU is shared with scrolling.
    const touch = matchMedia("(hover: none)").matches;
    const scale = touch ? 0.75 : Math.min(window.devicePixelRatio || 1, 1.5);
    const minGap = touch ? 1000 / 30 - 2 : 0;
    const resize = () => {
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    addEventListener("resize", resize);

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now() - 20000; // start mid-flow
    let raf = 0;
    let last = 0;
    let visible = true;
    const running = () => !reduce && !document.hidden && visible;
    const frame = (now: number) => {
      if (now - last < minGap) {
        if (running()) raf = requestAnimationFrame(frame);
        return;
      }
      last = now;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uT, (now - start) / 1000);
      gl.uniform1f(
        uDark,
        document.documentElement.classList.contains("dark") ? 1 : 0,
      );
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
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="wave-canvas" />;
}
