import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import Ola from "ola";
import { PauseIcon, PlayIcon } from "./Icons";

export interface OrbitalWork {
  id: string;
  group: 0 | 1 | 2 | 3 | 4;
}

interface HeroCanvasProps {
  theme: "dark" | "light";
  works: OrbitalWork[];
  hoveredId: string | null;
  activeGroup: number | "all";
}

const RING_RADII = [1.32, 1.86, 2.4, 2.94, 3.48];
const RING_COLORS = [0x6495b8, 0xe65532, 0x5ca47a, 0xd49a47, 0x9b9286];

export function HeroCanvas({ theme, works, hoveredId, activeGroup }: HeroCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [failed, setFailed] = useState(false);
  const stRef = useRef({ paused, theme, hoveredId, activeGroup });
  stRef.current = { paused, theme, hoveredId, activeGroup };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const w = wrap.clientWidth || 520;
    const h = wrap.clientHeight || 400;
    renderer.setSize(w, h, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 60);
    camera.position.set(0, 3.6, 9.2);
    camera.lookAt(0, 0, 0);

    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    const key = new THREE.DirectionalLight(0xfff4e6, 1.4);
    key.position.set(6, 8, 6);
    const rim = new THREE.DirectionalLight(0xe65532, 0.78);
    rim.position.set(-6, -2, 3);
    scene.add(ambient, key, rim);

    const rig = new THREE.Group();
    scene.add(rig);

    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshStandardMaterial({ color: 0xe65532, metalness: 0.48, roughness: 0.3 })
    );
    core.name = "studioCore";
    rig.add(core);

    const ringGroups: THREE.Group[] = [];
    RING_RADII.forEach((rad, rIdx) => {
      const rg = new THREE.Group();
      rg.name = `ring${rIdx}`;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * rad, 0, Math.sin(a) * rad));
      }
      rg.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(pts),
          new THREE.LineBasicMaterial({ color: RING_COLORS[rIdx], transparent: true, opacity: 0.38 })
        )
      );
      rig.add(rg);
      ringGroups.push(rg);
    });

    const nodeEntries: { id: string; group: number; mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial }[] = [];
    const counts = [0, 0, 0, 0, 0];
    const totals = [0, 0, 0, 0, 0];
    works.forEach((item) => totals[item.group]++);

    works.forEach((item) => {
      const idxInGroup = counts[item.group]++;
      const angle = (idxInGroup / Math.max(totals[item.group], 1)) * Math.PI * 2 + item.group * 0.58;
      const rad = RING_RADII[item.group];
      const mat = new THREE.MeshStandardMaterial({
        color: RING_COLORS[item.group],
        metalness: 0.34,
        roughness: 0.32,
        transparent: true,
        opacity: 0.92,
      });
      const geo =
        item.group === 0
          ? new THREE.SphereGeometry(0.17, 16, 16)
          : item.group === 1
          ? new THREE.BoxGeometry(0.26, 0.26, 0.26)
          : item.group === 2
          ? new THREE.TetrahedronGeometry(0.21)
          : item.group === 3
          ? new THREE.OctahedronGeometry(0.2, 0)
          : new THREE.CylinderGeometry(0.14, 0.14, 0.28, 6);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(Math.cos(angle) * rad, (item.group % 2 === 0 ? 1 : -1) * 0.08, Math.sin(angle) * rad);
      ringGroups[item.group].add(mesh);
      nodeEntries.push({ id: item.id, group: item.group, mesh, mat });
    });

    const tracks: THREE.KeyframeTrack[] = [];
    RING_RADII.forEach((_, rIdx) => {
      const dir = rIdx % 2 === 0 ? 1 : -1;
      const q0 = new THREE.Quaternion();
      const q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, dir * Math.PI, 0));
      const q2 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, dir * Math.PI * 2, 0));
      tracks.push(
        new THREE.QuaternionKeyframeTrack(
          `ring${rIdx}.quaternion`,
          [0, 8 + rIdx * 2, 16 + rIdx * 4],
          [q0.x, q0.y, q0.z, q0.w, q1.x, q1.y, q1.z, q1.w, q2.x, q2.y, q2.z, q2.w]
        )
      );
    });
    const mixer = new THREE.AnimationMixer(rig);
    mixer.clipAction(new THREE.AnimationClip("studioOrbits", 32, tracks)).play();
    mixer.update(2.8);

    const pointer = Ola({ x: 0, y: 0 }, 240);
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      pointer.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(r.width, 1)) * 2 - 1));
      pointer.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / Math.max(r.height, 1)) * 2 - 1));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    let inView = true;
    const io = new IntersectionObserver((es) => {
      inView = es[0]?.isIntersecting ?? true;
    }, { threshold: 0.05 });
    io.observe(wrap);

    const clock = new THREE.Clock();
    const loop = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const st = stRef.current;
      ambient.intensity = st.theme === "dark" ? 0.72 : 1.05;
      nodeEntries.forEach((n) => {
        const isHover = st.hoveredId === n.id;
        const groupMatch = st.activeGroup === "all" || st.activeGroup === n.group;
        n.mat.opacity = isHover ? 1 : groupMatch ? 0.9 : 0.22;
        const targetScale = isHover ? 1.55 : groupMatch ? 1 : 0.74;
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
    const onVis = () => {
      if (document.hidden) renderer.setAnimationLoop(null);
      else {
        clock.getDelta();
        renderer.setAnimationLoop(loop);
      }
    };
    document.addEventListener("visibilitychange", onVis);

    const fitCamera = (cw: number, ch: number) => {
      const aspect = cw / Math.max(ch, 1);
      camera.aspect = aspect;
      camera.position.z = aspect < 1.35 ? 9.2 * (1.35 / Math.max(aspect, 0.78)) : 9.2;
      camera.position.y = aspect < 1.35 ? 4.2 : 3.6;
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch, false);
    };
    fitCamera(w, h);
    const ro = new ResizeObserver(() => {
      const nw = wrap.clientWidth || 520;
      const nh = wrap.clientHeight || 400;
      fitCamera(nw, nh);
      renderer.render(scene, camera);
    });
    ro.observe(wrap);

    return () => {
      renderer.setAnimationLoop(null);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      ro.disconnect();
      mixer.stopAllAction();
      renderer.dispose();
    };
  }, [works]);

  return (
    <div
      ref={wrapRef}
      className="scene-stage"
      aria-label={`Interactive 3D map of ${works.length} studio works across five disciplines`}
    >
      {failed ? (
        <div className="scene-fallback">
          <p>3D discipline map unavailable on this browser.</p>
        </div>
      ) : (
        <canvas ref={canvasRef} className="scene-canvas" />
      )}
      <div className="scene-controls">
        <span className="scene-legend tabular-nums">{works.length} works | 5 rings</span>
        <button
          type="button"
          className="scene-toggle-btn"
          data-scene-toggle
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? <PlayIcon size={14} /> : <PauseIcon size={14} />}
          <span>{paused ? "Play 3D" : "Pause 3D"}</span>
        </button>
      </div>
    </div>
  );
}
