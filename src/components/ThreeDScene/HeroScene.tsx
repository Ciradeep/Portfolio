import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { HERO_TECH } from '../../data/skills';
import { useIsCompact, usePrefersReducedMotion } from '../../lib/hooks';

type Tech = (typeof HERO_TECH)[number];

/* ---------------------------------------------------------------------------
   Face texture for a tech token, drawn once onto a 2D canvas.
--------------------------------------------------------------------------- */
const makeFaceTexture = (tech: Tech) => {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d')!;
  const glow = ctx.createRadialGradient(size / 2, size / 2.3, 10, size / 2, size / 2, size / 1.6);
  glow.addColorStop(0, 'rgba(255,255,255,0.16)');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(255,255,255,0.85)';
  ctx.shadowBlur = 16;
  ctx.fillStyle = '#ffffff';
  const len = tech.glyph.length;
  ctx.font = `800 ${len >= 3 ? 72 : 98}px "Inter", sans-serif`;
  ctx.fillText(tech.glyph, size / 2, size / 2 - 14);

  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(179,179,179,0.95)';
  ctx.font = '500 26px "JetBrains Mono", monospace';
  ctx.fillText(tech.label.toUpperCase(), size / 2, size - 44);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
};

/* ---------------------------------------------------------------------------
   A floating, bevelled tech token. Hover: lifts, spins and glows.
--------------------------------------------------------------------------- */
const TechToken: React.FC<{ tech: Tech; position: [number, number, number]; index: number; animate: boolean }> = ({
  tech,
  position,
  index,
  animate,
}) => {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const texture = useMemo(() => makeFaceTexture(tech), [tech]);
  useEffect(() => () => texture.dispose(), [texture]);


  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    const t = state.clock.elapsedTime + index;
    const targetScale = hovered ? 1.22 : 1;
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, targetScale, 1 - Math.pow(0.001, delta)));
    if (animate) {
      g.rotation.y += delta * (hovered ? 2.4 : 0.25);
      g.rotation.x = Math.sin(t * 0.6) * 0.18;
    }
  });

  return (
    <Float speed={animate ? 1.6 : 0} rotationIntensity={0.35} floatIntensity={0.9} floatingRange={[-0.12, 0.12]}>
      <group
        ref={ref}
        position={position}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = '';
        }}
      >
        <RoundedBox args={[0.95, 0.95, 0.22]} radius={0.14} smoothness={4}>
          <meshPhysicalMaterial
            color="#161616"
            metalness={0.75}
            roughness={0.28}
            clearcoat={1}
            clearcoatRoughness={0.12}
            emissive="#ffffff"
            emissiveIntensity={hovered ? 0.16 : 0.015}
          />
        </RoundedBox>
        {[0.112, -0.112].map((z) => (
          <mesh key={z} position={[0, 0, z]} rotation={[0, z < 0 ? Math.PI : 0, 0]}>
            <planeGeometry args={[0.86, 0.86]} />
            <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
          </mesh>
        ))}
      </group>
    </Float>
  );
};

/* ---------------------------------------------------------------------------
   Central "code core": a distorted crystal inside a wireframe shell, ringed by
   two orbits. Represents software development itself.
--------------------------------------------------------------------------- */
const Core: React.FC<{ animate: boolean }> = ({ animate }) => {
  const shell = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!animate) return;
    if (shell.current) {
      shell.current.rotation.y += delta * 0.15;
      shell.current.rotation.x += delta * 0.07;
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.4;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.28;
  });

  return (
    <group>
      <mesh>
        <icosahedronGeometry args={[1.05, 6]} />
        <MeshDistortMaterial
          color="#9c9c9c"
          emissive="#ffffff"
          emissiveIntensity={0.06}
          roughness={0.12}
          metalness={0.95}
          distort={animate ? 0.38 : 0}
          speed={animate ? 1.6 : 0}
        />
      </mesh>
      <mesh ref={shell} scale={1.55}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.14} />
      </mesh>
      <mesh ref={ringA} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[2.05, 0.012, 8, 160]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.6} toneMapped={false} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 1.8, -0.5, 0.4]}>
        <torusGeometry args={[2.45, 0.008, 8, 160]} />
        <meshBasicMaterial color="#8a8a8a" transparent opacity={0.45} toneMapped={false} />
      </mesh>
    </group>
  );
};

/* ---------------------------------------------------------------------------
   Rig: offsets the whole composition and eases it toward the pointer.
--------------------------------------------------------------------------- */
const Rig: React.FC<{ children: React.ReactNode; compact: boolean; animate: boolean }> = ({ children, compact, animate }) => {
  const ref = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const wide = viewport.aspect > 1.15;
  const scale = compact ? 0.62 : wide ? Math.min(0.82, viewport.width / 14.5) : 0.8;
  const x = wide && !compact ? viewport.width * 0.24 : 0;
  const y = wide && !compact ? 0 : compact ? -0.6 : -0.4;

  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    const k = 1 - Math.pow(0.02, delta);
    const tx = animate ? state.pointer.y * -0.25 : 0;
    const ty = animate ? state.pointer.x * 0.45 + state.clock.elapsedTime * 0.06 : 0;
    g.rotation.x += (tx - g.rotation.x) * k;
    g.rotation.y += (ty - g.rotation.y) * k;
    g.position.x += (x + (animate ? state.pointer.x * 0.3 : 0) - g.position.x) * k;
    g.position.y += (y + (animate ? state.pointer.y * 0.2 : 0) - g.position.y) * k;
  });

  return (
    <group ref={ref} scale={scale} position={[x, y, 0]}>
      {children}
    </group>
  );
};

const ORBIT_POSITIONS: [number, number, number][] = [
  [-2.6, 1.3, 0.4],
  [2.5, 1.6, -0.6],
  [-3.0, -0.7, -0.8],
  [2.9, -0.4, 0.6],
  [-1.2, 2.5, -1.0],
  [1.0, -2.3, 0.8],
  [-1.9, -2.1, 0.9],
  [1.6, 2.6, 0.9],
];

/**
 * Hero 3D scene. Loaded lazily; renders only while visible, disposes all GPU
 * resources on unmount (handled by R3F for JSX-declared objects, and by the
 * token effect for canvas textures).
 */
const HeroScene: React.FC = () => {
  const compact = useIsCompact();
  const reduced = usePrefersReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [fontsReady, setFontsReady] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.01 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let alive = true;
    Promise.all([document.fonts.load('800 80px "Inter"'), document.fonts.load('500 26px "JetBrains Mono"')])
      .catch(() => undefined)
      .finally(() => alive && setFontsReady(true));
    return () => {
      alive = false;
    };
  }, []);

  const animate = !reduced;
  const techs = compact ? HERO_TECH.slice(0, 6) : HERO_TECH;

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, compact ? 1.25 : 1.75]}
        camera={{ position: [0, 0, 8.5], fov: 45 }}
        gl={{ antialias: !compact, alpha: true, powerPreference: 'high-performance' }}
        frameloop={visible && animate ? 'always' : 'demand'}
        style={{ touchAction: 'pan-y' }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[4, 3, 5]} intensity={70} color="#ffffff" />
        <pointLight position={[-5, -2, 3]} intensity={30} color="#bdbdbd" />
        <directionalLight position={[0, 5, 5]} intensity={1.1} />
        <directionalLight position={[-4, -3, -4]} intensity={0.6} color="#ffffff" />
        <Suspense fallback={null}>
          <Rig compact={compact} animate={animate}>
            <Core animate={animate} />
            {fontsReady &&
              techs.map((tech, i) => <TechToken key={tech.label} tech={tech} index={i} position={ORBIT_POSITIONS[i]} animate={animate} />)}
            <Sparkles count={compact ? 30 : 70} scale={[9, 6, 4]} size={2.2} speed={animate ? 0.35 : 0} color="#ffffff" opacity={0.55} />
          </Rig>
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroScene;
