"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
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

function Structure({ progress, pointer }: { progress: MutableRefObject<number>; pointer: MutableRefObject<{ x: number; y: number }> }) {
  const pillars = useRef<THREE.InstancedMesh>(null);
  const slabs = useRef<THREE.InstancedMesh>(null);
  const ticks = useRef<THREE.InstancedMesh>(null);
  const line = useRef<THREE.Mesh>(null);
  const labelAnchor = useRef<THREE.Group>(null);
  const labelEl = useRef<HTMLDivElement>(null);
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
    const f = smooth.current * FLOORS;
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
    if (labelAnchor.current) labelAnchor.current.position.y = SLAB_T + h;
    if (labelEl.current) {
      const txt = fmt(Math.floor(h / FLOOR_H + 0.02) * FLOOR_H);
      if (txt !== lastLabel.current) {
        labelEl.current.textContent = txt;
        lastLabel.current = txt;
      }
    }

    // câmera: órbita lenta + reação sutil ao ponteiro
    const t = state.clock.elapsedTime;
    const aspect = state.size.width / state.size.height;
    const radius = aspect > 1 ? 34 : 46;
    const ang = 0.78 + smooth.current * 0.7 + Math.sin(t * 0.12) * 0.18 + pointer.current.x * 0.14;
    const cy = 9 + h * 0.42 + pointer.current.y * 1.2;
    state.camera.position.set(Math.sin(ang) * radius, cy, Math.cos(ang) * radius);
    state.camera.lookAt(0, h * 0.48 + 1.5, 0);

    // continua desenhando enquanto a posição suavizada não alcança o alvo ou a câmera está em órbita
    invalidate();
  });

  const cotaX = -(PLAN / 2 + 1.6);
  const cotaZ = PLAN / 2 + 1.6;

  return (
    <>
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#ECECE8", "#15181B", 0.5]} />
      <directionalLight position={[16, 28, 12]} intensity={2.1} />
      <directionalLight position={[-18, 10, -14]} intensity={0.7} color="#B8C4CE" />

      <gridHelper args={[70, 35, "#3A4249", "#242b31"]} position={[0, -0.01, 0]} />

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
        <group ref={labelAnchor}>
          <Html position={[-0.4, 0, 0]} style={{ pointerEvents: "none", transform: "translate(-100%, -50%)" }} zIndexRange={[5, 0]}>
            <div
              ref={labelEl}
              style={{
                fontFamily: "var(--font-plex-mono), monospace",
                fontSize: 13,
                letterSpacing: "0.04em",
                color: BRASS,
                whiteSpace: "nowrap",
                background: "rgba(21,24,27,0.6)",
                padding: "2px 6px",
              }}
            >
              + 0,00
            </div>
          </Html>
        </group>
      </group>
    </>
  );
}

export default function BuildingScene({
  progress,
  active,
  onReady,
}: {
  progress: MutableRefObject<number>;
  active: boolean;
  onReady?: () => void;
}) {
  const pointer = useRef({ x: 0, y: 0 });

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
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ fov: 32, near: 0.5, far: 200, position: [20, 12, 30] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={() => onReady?.()}
      aria-hidden="true"
    >
      <fog attach="fog" args={["#15181B", 38, 90]} />
      <Structure progress={progress} pointer={pointer} />
    </Canvas>
  );
}
