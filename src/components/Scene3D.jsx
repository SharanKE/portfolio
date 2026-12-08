import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  RoundedBox,
  Sparkles,
  useTexture,
} from '@react-three/drei';
import * as THREE from 'three';
import { SKILL_CATEGORIES, STATIONS } from '../data/portfolioData';
import SceneErrorBoundary from './SceneErrorBoundary';

function CameraSplineRig({ scrollRef, reducedMotion }) {
  const { camera, size } = useThree();
  const isMobile = size.width < 960;
  const smoothT = useRef(0);
  const targetLook = useRef(new THREE.Vector3(1.15, 0, 0));
  const currentLook = useRef(new THREE.Vector3(1.15, 0, 0));

  const { camCurve, lookCurve } = useMemo(() => {
    const camPts = STATIONS.map((s) => new THREE.Vector3(...(isMobile ? s.mobileCamPos : s.camPos)));
    const lookPts = STATIONS.map((s) => new THREE.Vector3(...(isMobile ? s.mobileLookAt : s.lookAt)));
    return {
      camCurve: new THREE.CatmullRomCurve3(camPts, false, 'catmullrom', 0.35),
      lookCurve: new THREE.CatmullRomCurve3(lookPts, false, 'catmullrom', 0.35),
    };
  }, [isMobile]);

  useFrame((state, delta) => {
    const targetT = THREE.MathUtils.clamp(scrollRef.current, 0, 1);
    const damp = reducedMotion ? 1 : 1 - Math.exp(-5.5 * delta);
    smoothT.current = THREE.MathUtils.lerp(smoothT.current, targetT, damp);

    const pos = camCurve.getPointAt(smoothT.current);
    const look = lookCurve.getPointAt(smoothT.current);

    const px = reducedMotion ? 0 : state.pointer.x * (isMobile ? 0.08 : 0.24);
    const py = reducedMotion ? 0 : state.pointer.y * (isMobile ? 0.06 : 0.15);

    camera.position.set(pos.x + px, pos.y + py, pos.z);
    targetLook.current.set(look.x + px * 0.35, look.y + py * 0.35, look.z);
    currentLook.current.lerp(targetLook.current, damp);
    camera.lookAt(currentLook.current);
  });

  return null;
}

function HeroSculpture({ reducedMotion }) {
  const groupRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y += delta * 0.28;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      state.pointer.y * 0.25 + Math.sin(t * 0.7) * 0.08,
      0.06
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -state.pointer.x * 0.2,
      0.06
    );
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.35;
    }
  });

  return (
    <group position={[2.25, 0, 0]}>
      <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.2} floatIntensity={0.35}>
        <group ref={groupRef}>
          <mesh castShadow receiveShadow>
            <torusKnotGeometry args={[0.92, 0.28, 160, 28]} />
            <meshPhysicalMaterial
              color="#eef2ff"
              roughness={0.18}
              metalness={0.08}
              clearcoat={0.9}
              clearcoatRoughness={0.12}
            />
          </mesh>

          <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
            <torusGeometry args={[1.65, 0.032, 20, 96]} />
            <meshStandardMaterial color="#6344f5" metalness={0.65} roughness={0.22} />
          </mesh>

          <mesh rotation={[-Math.PI / 4, -0.4, 0.3]}>
            <torusGeometry args={[1.95, 0.018, 16, 96]} />
            <meshStandardMaterial color="#0ea5e9" metalness={0.5} roughness={0.25} />
          </mesh>

          {[
            [1.65, 0.2, 0.3, '#6344f5'],
            [-1.35, -0.9, 0.5, '#10b981'],
            [0.4, 1.55, -0.4, '#0ea5e9'],
          ].map(([x, y, z, col], i) => (
            <mesh key={i} position={[x, y, z]}>
              <sphereGeometry args={[0.11, 24, 24]} />
              <meshStandardMaterial color={col} roughness={0.18} metalness={0.25} />
            </mesh>
          ))}
        </group>
      </Float>
      <ContactShadows position={[0, -2.05, 0]} opacity={0.28} scale={8} blur={2.4} far={4} />
    </group>
  );
}

function PortraitPlane() {
  const texture = useTexture('./sharan-profile.jpg');
  texture.colorSpace = THREE.SRGBColorSpace;
  return (
    <mesh position={[0, 0, 0.085]}>
      <planeGeometry args={[2.06, 2.66]} />
      <meshStandardMaterial map={texture} roughness={0.35} metalness={0.04} />
    </mesh>
  );
}

function PortraitGlassSlab({ reducedMotion }) {
  const slabRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!slabRef.current || reducedMotion) return;
    const targetRY = state.pointer.x * (hovered ? 0.42 : 0.22);
    const targetRX = -state.pointer.y * (hovered ? 0.34 : 0.16);
    slabRef.current.rotation.y = THREE.MathUtils.lerp(slabRef.current.rotation.y, targetRY, 0.08);
    slabRef.current.rotation.x = THREE.MathUtils.lerp(slabRef.current.rotation.x, targetRX, 0.08);
  });

  return (
    <group
      position={[-2.2, -5.8, -1.0]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <Float speed={reducedMotion ? 0 : 1.4} rotationIntensity={0.08} floatIntensity={0.22}>
        <group ref={slabRef}>
          {/* Studio backplate */}
          <RoundedBox args={[2.28, 2.9, 0.14]} radius={0.14} smoothness={4} castShadow receiveShadow>
            <meshPhysicalMaterial
              color="#ffffff"
              roughness={0.2}
              metalness={0.12}
              clearcoat={0.85}
            />
          </RoundedBox>

          {/* Outer indigo rim accent */}
          <RoundedBox args={[2.34, 2.96, 0.06]} radius={0.16} smoothness={4} position={[0, 0, -0.05]}>
            <meshStandardMaterial color="#6344f5" metalness={0.45} roughness={0.3} />
          </RoundedBox>

          {/* Portrait image plane */}
          <SceneErrorBoundary
            fallback={
              <mesh position={[0, 0, 0.085]}>
                <planeGeometry args={[2.06, 2.66]} />
                <meshStandardMaterial color="#e2e8f0" />
              </mesh>
            }
          >
            <Suspense fallback={null}>
              <PortraitPlane />
            </Suspense>
          </SceneErrorBoundary>

          {/* Floating Z-depth corner accents */}
          <RoundedBox args={[0.72, 0.22, 0.05]} radius={0.08} position={[-0.78, 1.32, 0.22]}>
            <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.2} />
          </RoundedBox>
          <RoundedBox args={[0.64, 0.22, 0.05]} radius={0.08} position={[0.82, -1.32, 0.24]}>
            <meshStandardMaterial color="#10b981" roughness={0.25} metalness={0.2} />
          </RoundedBox>
        </group>
      </Float>
      <ContactShadows position={[0, -2.0, 0]} opacity={0.26} scale={7} blur={2.4} far={4} />
    </group>
  );
}

function SkillsOrbitalCore({ activeCategory, reducedMotion }) {
  const clusterRef = useRef();

  useFrame((state, delta) => {
    if (!clusterRef.current || reducedMotion) return;
    clusterRef.current.rotation.y += delta * 0.22;
    clusterRef.current.rotation.x = THREE.MathUtils.lerp(
      clusterRef.current.rotation.x,
      state.pointer.y * 0.2,
      0.06
    );
  });

  const activeObj = SKILL_CATEGORIES.find((c) => c.id === activeCategory) || SKILL_CATEGORIES[0];

  return (
    <group position={[2.25, -11.6, -0.5]}>
      <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={0.28}>
        <group ref={clusterRef}>
          <mesh castShadow>
            <icosahedronGeometry args={[0.62, 1]} />
            <meshPhysicalMaterial
              color={activeObj.color}
              roughness={0.18}
              metalness={0.2}
              clearcoat={0.9}
            />
          </mesh>

          {SKILL_CATEGORIES.map((cat, idx) => {
            const isActive = cat.id === activeCategory;
            const radius = 1.05 + idx * 0.26;
            return (
              <group
                key={cat.id}
                rotation={[0.45 * idx, 0.65 * idx, 0.3 * idx]}
              >
                <mesh>
                  <torusGeometry args={[radius, isActive ? 0.036 : 0.016, 16, 84]} />
                  <meshStandardMaterial
                    color={cat.color}
                    metalness={0.5}
                    roughness={0.25}
                    transparent
                    opacity={isActive ? 1 : 0.4}
                  />
                </mesh>
                <mesh position={[radius, 0, 0]}>
                  <sphereGeometry args={[isActive ? 0.13 : 0.075, 20, 20]} />
                  <meshStandardMaterial color={cat.color} roughness={0.2} metalness={0.25} />
                </mesh>
              </group>
            );
          })}
        </group>
      </Float>
      <ContactShadows position={[0, -2.1, 0]} opacity={0.25} scale={8} blur={2.4} far={4} />
    </group>
  );
}

function ProjectsPedestal({ activeProjectId, exploded, setExploded, reducedMotion }) {
  const stackRef = useRef();
  const tierRefs = useRef([]);

  useFrame((state, delta) => {
    if (!stackRef.current) return;
    if (!reducedMotion) {
      stackRef.current.rotation.y = THREE.MathUtils.lerp(
        stackRef.current.rotation.y,
        state.pointer.x * 0.32 + Math.sin(state.clock.elapsedTime * 0.45) * 0.14,
        0.05
      );
    }

    const gap = exploded ? 0.66 : 0.34;
    tierRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const targetY = (idx - 1.5) * gap;
      mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, 1 - Math.exp(-8 * delta));
    });
  });

  const vetaiColors = ['#f59e0b', '#10b981', '#0ea5e9', '#6344f5'];

  return (
    <group
      position={[-2.25, -17.6, -0.8]}
      onPointerOver={() => setExploded(true)}
      onPointerOut={() => setExploded(false)}
    >
      <Float speed={reducedMotion ? 0 : 1.3} floatIntensity={0.22}>
        <group ref={stackRef}>
          {activeProjectId === 'vetai360' &&
            vetaiColors.map((col, idx) => (
              <group
                key={col}
                ref={(el) => {
                  tierRefs.current[idx] = el;
                }}
                position={[0, (idx - 1.5) * 0.34, 0]}
              >
                <RoundedBox args={[2.1 - idx * 0.12, 0.22, 1.55 - idx * 0.08]} radius={0.07} castShadow>
                  <meshPhysicalMaterial
                    color="#ffffff"
                    roughness={0.2}
                    metalness={0.08}
                    clearcoat={0.85}
                  />
                </RoundedBox>
                <RoundedBox
                  args={[2.14 - idx * 0.12, 0.06, 1.59 - idx * 0.08]}
                  radius={0.03}
                  position={[0, -0.07, 0]}
                >
                  <meshStandardMaterial color={col} roughness={0.25} metalness={0.35} />
                </RoundedBox>
                <mesh position={[0.75 - idx * 0.05, 0.14, 0.48]}>
                  <sphereGeometry args={[0.065, 16, 16]} />
                  <meshStandardMaterial color={col} roughness={0.2} />
                </mesh>
              </group>
            ))}

          {activeProjectId === 'pharmaflow' && (
            <group>
              <mesh rotation={[0.3, 0.2, 0.6]} castShadow>
                <capsuleGeometry args={[0.48, 1.15, 16, 32]} />
                <meshPhysicalMaterial color="#f59e0b" roughness={0.2} clearcoat={0.9} />
              </mesh>
              <RoundedBox args={[1.9, 0.2, 1.4]} radius={0.08} position={[0, -0.9, 0]} castShadow>
                <meshStandardMaterial color="#ffffff" roughness={0.25} />
              </RoundedBox>
              <mesh position={[0.7, 0.6, 0.3]}>
                <octahedronGeometry args={[0.25]} />
                <meshStandardMaterial color="#0ea5e9" roughness={0.2} metalness={0.3} />
              </mesh>
            </group>
          )}

          {activeProjectId === 'qr-attendance' && (
            <group rotation={[0.25, 0.3, 0]}>
              <RoundedBox args={[2.0, 2.0, 0.18]} radius={0.1} castShadow>
                <meshStandardMaterial color="#ffffff" roughness={0.25} />
              </RoundedBox>
              {[
                [-0.55, 0.55],
                [0.55, 0.55],
                [-0.55, -0.55],
                [0.12, 0.12],
                [0.52, -0.15],
                [-0.1, -0.52],
              ].map(([x, y], i) => (
                <RoundedBox
                  key={i}
                  args={[0.42, 0.42, 0.16]}
                  radius={0.05}
                  position={[x, y, 0.14]}
                  castShadow
                >
                  <meshStandardMaterial
                    color={i < 3 ? '#6344f5' : '#0f172a'}
                    roughness={0.25}
                    metalness={0.2}
                  />
                </RoundedBox>
              ))}
            </group>
          )}
        </group>
      </Float>
      <ContactShadows position={[0, -2.0, 0]} opacity={0.28} scale={7.5} blur={2.4} far={4} />
    </group>
  );
}

function EducationSpine({ reducedMotion }) {
  const spineRef = useRef();

  useFrame((state, delta) => {
    if (!spineRef.current || reducedMotion) return;
    spineRef.current.rotation.y += delta * 0.25;
  });

  return (
    <group position={[2.25, -23.4, -0.6]}>
      <Float speed={reducedMotion ? 0 : 1.4} floatIntensity={0.2}>
        <group ref={spineRef}>
          <mesh castShadow>
            <cylinderGeometry args={[0.045, 0.045, 2.7, 24]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.25} />
          </mesh>
          {[
            [-0.95, 0.45, '#0ea5e9'],
            [0.0, 0.62, '#10b981'],
            [0.95, 0.8, '#6344f5'],
          ].map(([y, radius, col], idx) => (
            <group key={idx} position={[0, y, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[radius, radius, 0.14, 36]} />
                <meshPhysicalMaterial color="#ffffff" roughness={0.2} clearcoat={0.9} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[radius + 0.14, 0.022, 16, 64]} />
                <meshStandardMaterial color={col} metalness={0.45} roughness={0.25} />
              </mesh>
            </group>
          ))}
        </group>
      </Float>
      <ContactShadows position={[0, -2.0, 0]} opacity={0.24} scale={7} blur={2.4} far={4} />
    </group>
  );
}

function ContactBeacon({ reducedMotion }) {
  const crystalRef = useRef();

  useFrame((state, delta) => {
    if (!crystalRef.current || reducedMotion) return;
    crystalRef.current.rotation.y += delta * 0.38;
    crystalRef.current.rotation.x = THREE.MathUtils.lerp(
      crystalRef.current.rotation.x,
      state.pointer.y * 0.25,
      0.06
    );
  });

  return (
    <group position={[-2.2, -29.2, -0.5]}>
      <Float speed={reducedMotion ? 0 : 1.7} floatIntensity={0.35}>
        <group ref={crystalRef}>
          <mesh castShadow>
            <octahedronGeometry args={[0.92, 0]} />
            <meshPhysicalMaterial
              color="#eef2ff"
              roughness={0.14}
              metalness={0.1}
              clearcoat={1}
              clearcoatRoughness={0.08}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
            <torusGeometry args={[1.38, 0.025, 16, 80]} />
            <meshStandardMaterial color="#10b981" metalness={0.55} roughness={0.2} />
          </mesh>
        </group>
      </Float>
      <RoundedBox args={[1.6, 0.16, 1.6]} radius={0.06} position={[0, -1.65, 0]} receiveShadow>
        <meshStandardMaterial color="#ffffff" roughness={0.35} />
      </RoundedBox>
      <ContactShadows position={[0, -1.56, 0]} opacity={0.25} scale={6} blur={2.2} far={3} />
    </group>
  );
}

export default function Scene3D({
  scrollRef,
  activeSkillCategory,
  activeProjectId,
  exploded,
  setExploded,
  reducedMotion,
}) {
  return (
    <div className="canvas-backdrop" aria-hidden="true">
      <SceneErrorBoundary fallback={null}>
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [0.3, 0.35, 6.2], fov: 42, near: 0.1, far: 60 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#f3f6fc']} />
          <fog attach="fog" args={['#f3f6fc', 11, 24]} />

          <ambientLight intensity={0.75} />
          <directionalLight
            position={[5, 8, 6]}
            intensity={1.15}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight position={[-5, 3, -4]} intensity={0.45} color="#c7d2fe" />

          {/* Procedural studio reflections — zero external HDR fetches */}
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 4, 0, 0]}>
              <Lightformer form="rect" intensity={2.2} color="#ffffff" scale={[10, 6, 1]} position={[0, 5, 4]} />
              <Lightformer form="circle" intensity={1.4} color="#a5b4fc" scale={4} position={[-6, 2, -2]} />
              <Lightformer form="circle" intensity={1.2} color="#bae6fd" scale={4} position={[6, -1, 2]} />
            </group>
          </Environment>

          {!reducedMotion && (
            <Sparkles
              count={65}
              scale={[12, 36, 8]}
              position={[0, -14, -2]}
              size={1.8}
              speed={0.25}
              opacity={0.35}
              color="#6344f5"
            />
          )}

          <CameraSplineRig scrollRef={scrollRef} reducedMotion={reducedMotion} />

          <HeroSculpture reducedMotion={reducedMotion} />
          <PortraitGlassSlab reducedMotion={reducedMotion} />
          <SkillsOrbitalCore activeCategory={activeSkillCategory} reducedMotion={reducedMotion} />
          <ProjectsPedestal
            activeProjectId={activeProjectId}
            exploded={exploded}
            setExploded={setExploded}
            reducedMotion={reducedMotion}
          />
          <EducationSpine reducedMotion={reducedMotion} />
          <ContactBeacon reducedMotion={reducedMotion} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
