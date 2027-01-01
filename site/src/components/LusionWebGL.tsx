import { useEffect, useRef, useState } from "react";

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const HERO_FRAG_SRC = `
precision highp float;
varying vec2 v_uv;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_click;
uniform float u_dark;

mat2 rot(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c, -s, s, c);
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float sdRoundBox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

float sdCrossJack(vec3 p, float size, float thick, float rad) {
  float bx = sdRoundBox(p, vec3(size, thick, thick), rad);
  float by = sdRoundBox(p, vec3(thick, size, thick), rad);
  float bz = sdRoundBox(p, vec3(thick, thick, size), rad);
  return smin(smin(bx, by, 0.14), bz, 0.14);
}

vec2 mapScene(vec3 p) {
  float t = u_time;
  float mx = (u_mouse.x - 0.5) * 1.1;
  float my = (u_mouse.y - 0.5) * 0.8;
  float pulse = sin(u_click * 3.14159) * 0.12;

  // 1: Center cobalt glossy cross-jack (material 1)
  vec3 p1 = p - vec3(sin(t * 0.45) * 0.18 + mx * 0.35, cos(t * 0.55) * 0.14 + my * 0.28, 0.0);
  p1.xz *= rot(t * 0.32 + mx * 0.65);
  p1.xy *= rot(t * 0.24 - my * 0.55);
  float d1 = sdCrossJack(p1, 0.92 + pulse, 0.24, 0.16);
  vec2 res = vec2(d1, 1.0);

  // 2: Left porcelain white jack (material 2)
  vec3 p2 = p - vec3(-1.85 + cos(t * 0.4) * 0.22 + mx * 0.18, 0.42 + sin(t * 0.5) * 0.28 - my * 0.14, -0.45 + sin(t * 0.3) * 0.3);
  p2.yz *= rot(t * 0.28 + 0.8);
  p2.xz *= rot(-t * 0.22 + 0.4);
  float d2 = sdCrossJack(p2, 0.72, 0.2, 0.13);
  if (d2 < res.x) res = vec2(d2, 2.0);

  // 3: Right satin obsidian jack (material 3)
  vec3 p3 = p - vec3(1.88 + sin(t * 0.36 + 1.2) * 0.2 - mx * 0.2, -0.35 + cos(t * 0.48) * 0.26 + my * 0.16, -0.35);
  p3.xy *= rot(-t * 0.3 + 0.5);
  p3.yz *= rot(t * 0.22 - 0.6);
  float d3 = sdCrossJack(p3, 0.74, 0.2, 0.13);
  if (d3 < res.x) res = vec2(d3, 3.0);

  // 4: Orbiting ceramic white sphere
  vec3 s1 = p - vec3(-0.78 + sin(t * 0.62) * 0.55, -0.92 + cos(t * 0.52) * 0.22, 0.58 + cos(t * 0.62) * 0.25);
  float d4 = length(s1) - (0.34 + pulse * 0.4);
  if (d4 < res.x) res = vec2(d4, 2.0);

  // 5: Orbiting cobalt bead
  vec3 s2 = p - vec3(0.95 + cos(t * 0.58) * 0.42, 0.92 + sin(t * 0.65) * 0.2, 0.42);
  float d5 = length(s2) - 0.28;
  if (d5 < res.x) res = vec2(d5, 1.0);

  // 6: Subtle rear matte dark sphere
  vec3 s3 = p - vec3(0.15 - mx * 0.25, -0.1 + my * 0.18, -1.65);
  float d6 = length(s3) - 0.65;
  if (d6 < res.x) res = vec2(d6, 3.0);

  return res;
}

vec3 calcNormal(vec3 p) {
  const vec2 e = vec2(0.0022, -0.0022);
  return normalize(
    e.xyy * mapScene(p + e.xyy).x +
    e.yyx * mapScene(p + e.yyx).x +
    e.yxy * mapScene(p + e.yxy).x +
    e.xxx * mapScene(p + e.xxx).x
  );
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
  float aspect = u_res.x / max(u_res.y, 1.0);
  float camZ = aspect < 1.65 ? mix(7.1, 5.4, clamp((aspect - 1.0) / 0.65, 0.0, 1.0)) : 5.1;
  vec3 ro = vec3(0.0, 0.0, camZ);
  vec3 rd = normalize(vec3(uv, -1.48));

  // Clean studio background gradient matching #E8EAF8 (light) or #090B14 (dark)
  vec3 bgLight = mix(vec3(0.86, 0.88, 0.96), vec3(0.95, 0.96, 0.99), clamp(1.0 - length(uv) * 0.72, 0.0, 1.0));
  bgLight += vec3(0.04, 0.06, 0.14) * exp(-length(uv - vec2(0.45, -0.25)) * 2.2) * 0.35;
  vec3 bgDark = mix(vec3(0.025, 0.032, 0.075), vec3(0.07, 0.09, 0.20), clamp(1.0 - length(uv) * 0.85, 0.0, 1.0));
  vec3 col = mix(bgLight, bgDark, u_dark);

  float t = 0.0;
  float mat = 0.0;
  bool hit = false;
  for (int i = 0; i < 64; i++) {
    vec3 p = ro + rd * t;
    vec2 h = mapScene(p);
    if (h.x < 0.003) {
      mat = h.y;
      hit = true;
      break;
    }
    if (t > 12.0) break;
    t += h.x;
  }

  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p);
    vec3 v = -rd;

    vec3 l1 = normalize(vec3(0.65, 0.82, 0.92));
    vec3 l2 = normalize(vec3(-0.85, -0.35, 0.45));
    vec3 h1 = normalize(l1 + v);

    float diff1 = max(dot(n, l1), 0.0);
    float diff2 = max(dot(n, l2), 0.0);
    float spec = pow(max(dot(n, h1), 0.0), 48.0);
    float fres = pow(1.0 - max(dot(n, v), 0.0), 3.4);

    // Simple 2-step soft AO
    float ao = clamp(0.55 + 0.45 * (mapScene(p + n * 0.22).x / 0.22), 0.25, 1.0);

    vec3 albedo = vec3(0.102, 0.184, 0.984); // #1A2FFB cobalt
    float specAmt = 0.95;
    vec3 rimCol = vec3(0.62, 0.72, 1.0);

    if (mat > 1.5 && mat < 2.5) {
      albedo = vec3(0.955, 0.962, 0.995); // porcelain white
      specAmt = 0.85;
      rimCol = vec3(0.24, 0.36, 1.0);
    } else if (mat >= 2.5) {
      albedo = vec3(0.08, 0.095, 0.145); // satin obsidian
      specAmt = 1.05;
      rimCol = vec3(0.35, 0.46, 1.0);
    }

    vec3 shade = albedo * (0.24 + 0.72 * diff1 + 0.24 * diff2 * vec3(0.75, 0.8, 1.0)) * ao;
    shade += vec3(1.0, 1.0, 1.0) * spec * specAmt;
    shade += rimCol * fres * (mat >= 2.5 ? 0.58 : 0.38);

    // Gentle distance fog into studio ground
    float fog = smoothstep(5.2, 10.5, t);
    col = mix(shade, col, fog * 0.42);
  }

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

const PORTAL_FRAG_SRC = `
precision highp float;
varying vec2 v_uv;
uniform vec2 u_res;
uniform float u_time;
uniform float u_progress;
uniform vec2 u_mouse;

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
  vec2 offset = (u_mouse - 0.5) * 0.22;
  vec2 p = uv - offset;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);

  float depth = 0.72 / r + u_time * 0.35 + u_progress * 3.8;
  float ring = abs(sin(depth * 2.8));
  float rays = 0.5 + 0.5 * cos(a * 6.0 + depth * 0.45);

  float glow = smoothstep(0.92, 0.0, ring) * smoothstep(0.02, 0.42, r) * (1.0 - smoothstep(0.55, 1.35, r));
  vec3 cBlue = vec3(0.102, 0.184, 0.984);
  vec3 cViolet = vec3(0.533, 0.196, 0.969);
  vec3 cCyan = vec3(0.15, 0.72, 1.0);

  vec3 ringCol = mix(cBlue, cViolet, 0.5 + 0.5 * sin(depth * 0.7 + a));
  ringCol = mix(ringCol, cCyan, rays * 0.28);

  vec3 col = vec3(0.0);
  col += ringCol * glow * 0.58;
  col += cBlue * exp(-r * 3.4) * 0.22;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function compileProgram(gl: WebGLRenderingContext, fragSrc: string): WebGLProgram | null {
  const vs = gl.createShader(gl.VERTEX_SHADER);
  const fs = gl.createShader(gl.FRAGMENT_SHADER);
  if (!vs || !fs) return null;

  gl.shaderSource(vs, VERT_SRC);
  gl.compileShader(vs);
  if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.shaderSource(fs, fragSrc);
  gl.compileShader(fs);
  if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

interface HeroCanvasProps {
  paused: boolean;
  dark: boolean;
}

export function LusionHeroCanvas({ paused, dark }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);
  const pausedRef = useRef(paused);
  const darkRef = useRef(dark);
  pausedRef.current = paused;
  darkRef.current = dark;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl = canvas.getContext("webgl", { antialias: true, powerPreference: "high-performance" });
    if (!gl) {
      setFallback(true);
      return undefined;
    }

    const prog = compileProgram(gl, HERO_FRAG_SRC);
    if (!prog) {
      setFallback(true);
      return undefined;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, "a_pos");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uClick = gl.getUniformLocation(prog, "u_click");
    const uDark = gl.getUniformLocation(prog, "u_dark");

    let targetMx = 0.5;
    let targetMy = 0.5;
    let mx = 0.5;
    let my = 0.5;
    let clickPulse = 0;
    let elapsed = 1.4;
    let lastTs = performance.now();
    let inView = true;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const draw = () => {
      resize();
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform1f(uClick, clickPulse);
      gl.uniform1f(uDark, darkRef.current ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const tick = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      if (inView) {
        if (!pausedRef.current) {
          elapsed += dt;
        }
        mx += (targetMx - mx) * 0.07;
        my += (targetMy - my) * 0.07;
        clickPulse = Math.max(0, clickPulse - dt * 1.6);
        draw();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetMx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      targetMy = Math.max(0, Math.min(1, 1 - (e.clientY - rect.top) / rect.height));
    };

    const onDown = () => {
      clickPulse = 1.0;
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.01 }
    );
    obs.observe(canvas);

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("resize", draw);

    draw();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      obs.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", draw);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, []);

  if (fallback) {
    return (
      <div
        className={`lusion-webgl-fallback${dark ? " is-dark" : ""}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="lusion-hero-canvas"
      aria-label="Interactive 3D studio sculpture cluster in cobalt blue, porcelain white, and obsidian"
      role="img"
    />
  );
}

interface PortalCanvasProps {
  paused: boolean;
  progress: number;
}

export function LusionPortalCanvas({ paused, progress }: PortalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const progRef = useRef(progress);
  pausedRef.current = paused;
  progRef.current = progress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!gl) return undefined;

    const prog = compileProgram(gl, PORTAL_FRAG_SRC);
    if (!prog) return undefined;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, "a_pos");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uProgress = gl.getUniformLocation(prog, "u_progress");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    let elapsed = 0;
    let lastTs = performance.now();
    let inView = false;
    let mx = 0.5;
    let my = 0.5;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = 0.75; // Soft volumetric glow stays razor-fast on all GPUs
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const draw = () => {
      resize();
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uProgress, progRef.current);
      gl.uniform2f(uMouse, mx, my);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const tick = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      if (inView) {
        if (!pausedRef.current) elapsed += dt;
        draw();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      mx = Math.max(0, Math.min(1, e.clientX / Math.max(1, window.innerWidth)));
      my = Math.max(0, Math.min(1, 1 - e.clientY / Math.max(1, window.innerHeight)));
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.01 }
    );
    obs.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", draw);

    draw();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", draw);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, []);

  return <canvas ref={canvasRef} className="lusion-portal-canvas" aria-hidden="true" />;
}

interface WaveCanvasProps {
  active: boolean;
  inverted: boolean;
}

export function WaveCanvas({ active, inverted }: WaveCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const invRef = useRef(inverted);
  activeRef.current = active;
  invRef.current = inverted;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 22;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    let phase = 0;
    let amp = activeRef.current ? 4.8 : 0;
    let rafId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      const targetAmp = activeRef.current ? 4.8 : 0;
      amp += (targetAmp - amp) * 0.14;
      if (activeRef.current) phase += 0.12;

      ctx.strokeStyle = invRef.current ? "#FFFFFF" : "#0B0D17";
      ctx.lineWidth = 1.65;
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let x = 2; x <= size - 2; x += 1) {
        const norm = (x - 2) / (size - 4);
        const env = Math.sin(norm * Math.PI);
        const y = size / 2 + Math.sin(norm * Math.PI * 2.5 - phase) * amp * env;
        if (x === 2) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return <canvas ref={ref} className="wave-icon-canvas" width={22} height={22} aria-hidden="true" />;
}
