import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import Ola from "ola";
import { PauseIcon, PlayIcon } from "./Icons";

export interface OrbitalProject { id: string; group: 0 | 1 | 2 | 3; }

interface HeroCanvasProps {
  theme: "dark" | "light";
  projects: OrbitalProject[];
  hoveredId: string | null;
  activeGroup: number | "all";
}

const RING_RADII = [1.45, 2.05, 2.65, 3.25];
const RING_COLORS = [0x38bdf8, 0xe87856, 0x34d399, 0xa78bfa];

export function HeroCanvas({ theme, projects, hoveredId, activeGroup }: HeroCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [failed, setFailed] = useState(false);
  const stRef = useRef({ paused, theme, hoveredId, activeGroup });
  stRef.current = { paused, theme, hoveredId, activeGroup };

  useEffect(() => {
    const wrap = wrapRef.current; const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
    catch { setFailed(true); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const w = wrap.clientWidth || 520; const h = wrap.clientHeight || 360;
    renderer.setSize(w, h, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 60);
    camera.position.set(0, 3.4, 8.6);
    camera.lookAt(0, 0, 0);

    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    const key = new THREE.DirectionalLight(0xfff1e6, 1.35); key.position.set(6, 8, 6);
    const rim = new THREE.DirectionalLight(0xe87856, 0.7); rim.position.set(-6, -2, 3);
    scene.add(ambient, key, rim);

    const rig = new THREE.Group(); scene.add(rig);

    // Central hub anchor
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshStandardMaterial({ color: 0xe87856, metalness: 0.45, roughness: 0.28 })
    );
    core.name = "hubCore";
    rig.add(core);

    // 4 orbital guide rings
    const ringGroups: THREE.Group[] = [];
    RING_RADII.forEach((rad, rIdx) => {
      const rg = new THREE.Group();
      rg.name = `ring${rIdx}`;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * rad, 0, Math.sin(a) * rad));
      }
      rg.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: RING_COLORS[rIdx], transparent: true, opacity: 0.35 })));
      rig.add(rg);
      ringGroups.push(rg);
    });

    // Project nodes
    const nodeEntries: { id: string; group: number; mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial }[] = [];
    const counts = [0, 0, 0, 0];
    const totals = [0, 0, 0, 0];
    projects.forEach((p) => totals[p.group]++);

    projects.forEach((p) => {
      const idxInGroup = counts[p.group]++;
      const angle = (idxInGroup / Math.max(totals[p.group], 1)) * Math.PI * 2 + p.group * 0.65;
      const rad = RING_RADII[p.group];
      const mat = new THREE.MeshStandardMaterial({ color: RING_COLORS[p.group], metalness: 0.35, roughness: 0.28, transparent: true, opacity: 0.92 });
      const geo = p.group === 0 ? new THREE.SphereGeometry(0.18, 16, 16) : p.group === 1 ? new THREE.BoxGeometry(0.28, 0.28, 0.28) : p.group === 2 ? new THREE.TetrahedronGeometry(0.22) : new THREE.OctahedronGeometry(0.2, 0);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(Math.cos(angle) * rad, (p.group % 2 === 0 ? 1 : -1) * 0.08, Math.sin(angle) * rad);
      ringGroups[p.group].add(mesh);
      nodeEntries.push({ id: p.id, group: p.group, mesh, mat });
    });

    // Keyframe animations for ring orbits
    const tracks: THREE.KeyframeTrack[] = [];
    RING_RADII.forEach((_, rIdx) => {
      const dir = rIdx % 2 === 0 ? 1 : -1;
      const q0 = new THREE.Quaternion();
      const q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, dir * Math.PI, 0));
      const q2 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, dir * Math.PI * 2, 0));
      tracks.push(new THREE.QuaternionKeyframeTrack(`ring${rIdx}.quaternion`, [0, 7 + rIdx * 2, 14 + rIdx * 4], [q0.x, q0.y, q0.z, q0.w, q1.x, q1.y, q1.z, q1.w, q2.x, q2.y, q2.z, q2.w]));
    });
    const mixer = new THREE.AnimationMixer(rig);
    mixer.clipAction(new THREE.AnimationClip("archipelago", 26, tracks)).play();
    mixer.update(2.4);

    const pointer = Ola({ x: 0, y: 0 }, 240);
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      pointer.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(r.width, 1)) * 2 - 1));
      pointer.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / Math.max(r.height, 1)) * 2 - 1));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    let inView = true;
    const io = new IntersectionObserver((es) => { inView = es[0]?.isIntersecting ?? true; }, { threshold: 0.05 });
    io.observe(wrap);

    const clock = new THREE.Clock();
    const loop = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const st = stRef.current;
      ambient.intensity = st.theme === "dark" ? 0.72 : 1.08;
      nodeEntries.forEach((n) => {
        const isHover = st.hoveredId === n.id;
        const groupMatch = st.activeGroup === "all" || st.activeGroup === n.group;
        n.mat.opacity = isHover ? 1 : groupMatch ? 0.88 : 0.2;
        const targetScale = isHover ? 1.55 : groupMatch ? 1 : 0.72;
        n.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.16);
      });
      if (!st.paused && inView && !document.hidden) {
        mixer.update(dt);
        rig.rotation.y = pointer.x * 0.22;
        rig.rotation.x = pointer.y * -0.1;
      }
      renderer.render(scene, camera);
    };
    renderer.render(scene, camera);
    if (!document.hidden) renderer.setAnimationLoop(loop);
    const onVis = () => { if (document.hidden) renderer.setAnimationLoop(null); else { clock.getDelta(); renderer.setAnimationLoop(loop); } };
    document.addEventListener("visibilitychange", onVis);
    const fitCamera = (cw: number, ch: number) => {
      const aspect = cw / Math.max(ch, 1);
      camera.aspect = aspect;
      camera.position.z = aspect < 1.35 ? 8.6 * (1.35 / Math.max(aspect, 0.78)) : 8.6;
      camera.position.y = aspect < 1.35 ? 3.9 : 3.4;
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch, false);
    };
    fitCamera(w, h);
    const ro = new ResizeObserver(() => {
      const nw = wrap.clientWidth || 520; const nh = wrap.clientHeight || 360;
      fitCamera(nw, nh); renderer.render(scene, camera);
    });
    ro.observe(wrap);
    return () => { renderer.setAnimationLoop(null); document.removeEventListener("visibilitychange", onVis); window.removeEventListener("pointermove", onMove); io.disconnect(); ro.disconnect(); mixer.stopAllAction(); renderer.dispose(); };
  }, [projects]);

  return (
    <div ref={wrapRef} className="scene-stage" aria-label={`3D orbital map of ${projects.length} public projects grouped into four rings`}>
      {failed ? <div className="scene-fallback"><p>3D preview unavailable.</p></div> : <canvas ref={canvasRef} className="scene-canvas" />}
      <div className="scene-controls">
        <span className="scene-legend tabular-nums">{projects.length} projects / 4 orbits</span>
        <button type="button" className="scene-toggle-btn" data-scene-toggle aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
          {paused ? <PlayIcon size={14} /> : <PauseIcon size={14} />}
          <span>{paused ? "Play 3D scene" : "Pause 3D scene"}</span>
        </button>
      </div>
    </div>
  );
}
