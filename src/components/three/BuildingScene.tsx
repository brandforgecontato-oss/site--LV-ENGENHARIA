"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/** 1 unidade = 1 metro. */
const FLOORS = 6;
const FLOOR_H = 3;
const SPAN = 5; // distância entre eixos de pilares
const COLS = [-SPAN, 0, SPAN];
const SLAB_T = 0.28;
const PLAN = SPAN * 2 + 1.6;
const BRASS = "#B8945A";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function fmt(m: number) {
  return `+ ${m.toFixed(2).replace(".", ",")}`;
}

/** Projeto do prédio inteiro em linhas finas: o planejamento antes da execução. */
function Blueprint() {
  const geo = useMemo(() => {
    const pts: number[] = [];
    const seg = (a: number[], b: number[]) => pts.push(...a, ...b);
    const half = PLAN / 2;
    for (let i = 1; i <= FLOORS; i++) {
      const y = SLAB_T + i * FLOOR_H;
      const c = [[-half, -half], [half, -half], [half, half], [-half, half]];
      for (let k = 0; k < 4; k++) {
        const [x1, z1] = c[k];
        const [x2, z2] = c[(k + 1) % 4];
        seg([x1, y, z1], [x2, y, z2]);
        seg([x1, y - SLAB_T, z1], [x2, y - SLAB_T, z2]);
      }
    }
    for (const x of COLS) for (const z of COLS) seg([x, SLAB_T, z], [x, SLAB_T + FLOORS * FLOOR_H, z]);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color="#5b6670" transparent opacity={0.45} />
    </lineSegments>
  );
}

const cotaX = -(PLAN / 2 + 1.6);
const cotaZ = PLAN / 2 + 1.6;

function Structure({
  progress,
  pointer,
  labelEl,
}: {
  progress: MutableRefObject<number>;
  pointer: MutableRefObject<{ x: number; y: number }>;
  labelEl: MutableRefObject<HTMLDivElement | null>;
}) {
  const pillars = useRef<THREE.InstancedMesh>(null);
  const slabs = useRef<THREE.InstancedMesh>(null);
  const ticks = useRef<THREE.InstancedMesh>(null);
  const line = useRef<THREE.Mesh>(null);
  const labelPos = useMemo(() => new THREE.Vector3(), []);
  const smooth = useRef(0);
  const lastLabel = useRef("");
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const { camera, size, invalidate } = useThree();

  // Enquadramento: no desktop a estrutura fica à direita (texto à esquerda); no celular, na metade de cima.
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const wide = size.width / size.height > 1;
    if (wide) cam.setViewOffset(size.width, size.height, -size.width * 0.2, 0, size.width, size.height);
    else cam.setViewOffset(size.width, size.height, 0, size.height * 0.16, size.width, size.height);
    cam.updateProjectionMatrix();
    invalidate();
    return () => cam.clearViewOffset();
  }, [camera, size, invalidate]);

  useFrame((state, dt) => {
    smooth.current += (progress.current - smooth.current) * Math.min(1, dt * 4);
    // o primeiro pavimento já começa erguido; a rolagem constrói os demais
    const f = 1 + smooth.current * (FLOORS - 1);
    let built = 0; // altura de pilares erguida, em metros

    for (let i = 0; i < FLOORS; i++) {
      const p = clamp(f - i);
      const grow = easeOut(clamp(p / 0.62));
      const drop = easeOut(clamp((p - 0.45) / 0.55));
      const baseY = SLAB_T + i * FLOOR_H;
      built += grow * FLOOR_H;

      let n = 0;
      for (const x of COLS) {
        for (const z of COLS) {
          const h = Math.max(0.0001, FLOOR_H * grow);
          dummy.position.set(x, baseY + h / 2, z);
          dummy.scale.set(0.5, h, 0.5);
          dummy.updateMatrix();
          pillars.current?.setMatrixAt(i * 9 + n++, dummy.matrix);
        }
      }

      // laje: desliza de lado e cai até o lugar
      const y = (i + 1) * FLOOR_H + SLAB_T / 2 + (1 - drop) * 3.2;
      const s = drop > 0 ? 1 : 0.0001;
      dummy.position.set((1 - drop) * 5, y, 0);
      dummy.scale.set(PLAN * s, SLAB_T * s, PLAN * s);
      dummy.updateMatrix();
      slabs.current?.setMatrixAt(i + 1, dummy.matrix);
    }

    // fundação
    dummy.position.set(0, SLAB_T / 2, 0);
    dummy.scale.set(PLAN + 1, SLAB_T, PLAN + 1);
    dummy.updateMatrix();
    slabs.current?.setMatrixAt(0, dummy.matrix);

    if (pillars.current) pillars.current.instanceMatrix.needsUpdate = true;
    if (slabs.current) slabs.current.instanceMatrix.needsUpdate = true;

    // cota
    const h = built;
    if (line.current) {
      line.current.scale.y = Math.max(0.0001, h);
      line.current.position.y = SLAB_T + h / 2;
    }
    for (let i = 0; i <= FLOORS; i++) {
      const on = i * FLOOR_H <= h + 0.01;
      dummy.position.set(0, SLAB_T + i * FLOOR_H, 0);
      dummy.scale.setScalar(on ? 1 : 0.0001);
      dummy.updateMatrix();
      ticks.current?.setMatrixAt(i, dummy.matrix);
    }
    if (ticks.current) ticks.current.instanceMatrix.needsUpdate = true;
    if (labelEl.current) {
      // rótulo HTML fora do Canvas, posicionado pela projeção do topo da cota
      labelPos.set(cotaX - 0.4, SLAB_T + h, cotaZ).project(state.camera);
      const sx = ((labelPos.x + 1) / 2) * state.size.width;
      const sy = ((1 - labelPos.y) / 2) * state.size.height;
      labelEl.current.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-100%, -50%)`;
      const txt = fmt(Math.floor(h / FLOOR_H + 0.02) * FLOOR_H);
      if (txt !== lastLabel.current) {
        labelEl.current.textContent = txt;
        lastLabel.current = txt;
      }
    }

    // câmera: órbita lenta + reação sutil ao ponteiro
    const t = state.clock.elapsedTime;
    const aspect = state.size.width / state.size.height;
    const radius = (aspect > 1 ? 34 : 46) + h * 0.6;
    const ang = 0.78 + smooth.current * 0.7 + Math.sin(t * 0.12) * 0.18 + pointer.current.x * 0.14;
    const cy = 8 + h * 0.5 + pointer.current.y * 1.2;
    state.camera.position.set(Math.sin(ang) * radius, cy, Math.cos(ang) * radius);
    state.camera.lookAt(0, h * 0.5 + 1, 0);

    // continua desenhando enquanto a posição suavizada não alcança o alvo ou a câmera está em órbita
    invalidate();
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#ECECE8", "#15181B", 0.5]} />
      <directionalLight position={[16, 28, 12]} intensity={2.1} />
      <directionalLight position={[-18, 10, -14]} intensity={0.7} color="#B8C4CE" />

      <gridHelper args={[70, 35, "#3A4249", "#242b31"]} position={[0, -0.01, 0]} />
      <Blueprint />

      <instancedMesh ref={pillars} args={[undefined, undefined, FLOORS * 9]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#6f7a83" roughness={0.55} metalness={0.35} />
      </instancedMesh>
      <instancedMesh ref={slabs} args={[undefined, undefined, FLOORS + 1]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#b5b2ab" roughness={0.9} metalness={0} />
      </instancedMesh>

      <group position={[cotaX, 0, cotaZ]}>
        <mesh ref={line}>
          <boxGeometry args={[0.07, 1, 0.07]} />
          <meshBasicMaterial color={BRASS} />
        </mesh>
        <instancedMesh ref={ticks} args={[undefined, undefined, FLOORS + 1]} frustumCulled={false}>
          <boxGeometry args={[1.1, 0.06, 0.06]} />
          <meshBasicMaterial color={BRASS} />
        </instancedMesh>
      </group>
    </>
  );
}

export default function BuildingScene({
  progress,
  active,
  onReady,
  onLost,
}: {
  progress: MutableRefObject<number>;
  active: boolean;
  onReady?: () => void;
  onLost?: () => void;
}) {
  const pointer = useRef({ x: 0, y: 0 });
  const labelEl = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div className="relative h-full w-full">
      <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ fov: 32, near: 0.5, far: 200, position: [20, 12, 30] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          "webglcontextlost",
          (e) => {
            e.preventDefault();
            onLost?.();
          },
          { once: true },
        );
        onReady?.();
      }}
      aria-hidden="true"
    >
      <fog attach="fog" args={["#15181B", 38, 90]} />
      <Structure progress={progress} pointer={pointer} labelEl={labelEl} />
      </Canvas>
      <div
        ref={labelEl}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 whitespace-nowrap bg-grafite/60 px-1.5 py-0.5 font-mono text-[13px] tracking-[0.04em] text-latao will-change-transform"
      >
        + 3,00
      </div>
    </div>
  );
}
