"use client";

import React, { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SceneProps {
  isMobile: boolean;
}

const TERRAIN_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vWorldPos;

  float terrainHeight(vec2 p) {
    float h = 0.0;
    h += sin(p.x * 0.28 + 0.4) * cos(p.y * 0.24) * 1.15;
    h += sin(p.x * 0.58 - p.y * 0.42) * 0.48;
    h += cos(p.x * 1.05 + p.y * 0.85) * 0.16;
    return h;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;
    float elev = terrainHeight(pos.xy);
    pos.z += elev;
    vElevation = elev;

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const TERRAIN_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uScanPos;
  uniform vec2 uMouseWorld;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vWorldPos;

  void main() {
    float contourPhase = abs(fract(vElevation * 4.2) - 0.5);
    float contourLine = 1.0 - smoothstep(0.0, 0.055, contourPhase);

    float rowPhase = abs(fract(vWorldPos.x * 0.65 + sin(vWorldPos.z * 0.2) * 0.35) - 0.5);
    float rowLine = (1.0 - smoothstep(0.0, 0.035, rowPhase)) * 0.28;

    float distScan = distance(vWorldPos.xz, uScanPos);
    float scanFootprint = exp(-distScan * distScan * 0.18);
    float scanRing = exp(-pow(distScan - 2.35, 2.0) * 6.5);

    float distMouse = distance(vWorldPos.xz, uMouseWorld);
    float mouseGlow = exp(-distMouse * distMouse * 0.09) * 0.55;

    float radial = length(vUv - 0.5) * 2.0;
    float edgeFade = 1.0 - smoothstep(0.55, 1.0, radial);

    vec3 baseColor = vec3(0.02, 0.035, 0.068);
    vec3 deepBlue = vec3(0.118, 0.533, 0.898);
    vec3 aeroSky = vec3(0.220, 0.741, 0.973);
    vec3 agroAccent = vec3(0.063, 0.725, 0.506);

    vec3 color = baseColor;
    color += deepBlue * contourLine * (0.42 + scanFootprint * 0.65 + mouseGlow);
    color += aeroSky * rowLine * (0.35 + scanFootprint * 0.85);
    color += aeroSky * scanFootprint * 0.36;
    color += mix(aeroSky, agroAccent, 0.22) * scanRing * 0.75;

    float alpha = clamp((contourLine * 0.72 + rowLine * 0.35 + scanFootprint * 0.55 + scanRing * 0.65 + 0.06) * edgeFade, 0.0, 0.92);

    gl_FragColor = vec4(color, alpha);
  }
`;

function getTerrainElevation(x: number, z: number): number {
  const py = -z;
  let h = 0;
  h += Math.sin(x * 0.28 + 0.4) * Math.cos(py * 0.24) * 1.15;
  h += Math.sin(x * 0.58 - py * 0.42) * 0.48;
  h += Math.cos(x * 1.05 + py * 0.85) * 0.16;
  return h;
}

function seededUnit(index: number): number {
  const x = Math.sin(index * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function TopographicRig({ isMobile }: SceneProps) {
  const mouseRef = useRef({ x: 0, y: 0 });
  const smoothMouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  const shaderMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const droneGroupRef = useRef<THREE.Group>(null);
  const rotorRefs = useRef<(THREE.Mesh | null)[]>([]);
  const particlesRef = useRef<THREE.Points>(null);

  const initialUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScanPos: { value: new THREE.Vector2(0, 0) },
      uMouseWorld: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  const particleCount = isMobile ? 90 : 180;
  const { positions, seeds } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const seedArr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      seedArr[i * 3] = (seededUnit(i * 3 + 1) - 0.5) * 2.6;
      seedArr[i * 3 + 1] = seededUnit(i * 3 + 2);
      seedArr[i * 3 + 2] = (seededUnit(i * 3 + 3) - 0.5) * 2.6;

      pos[i * 3] = seedArr[i * 3];
      pos[i * 3 + 1] = -seedArr[i * 3 + 1] * 2.4;
      pos[i * 3 + 2] = seedArr[i * 3 + 2];
    }
    return { positions: pos, seeds: seedArr };
  }, [particleCount]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(window.innerHeight, 1);
      scrollRef.current = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1.2);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    smoothMouseRef.current.x = THREE.MathUtils.lerp(
      smoothMouseRef.current.x,
      mouseRef.current.x,
      Math.min(1, delta * 3.5)
    );
    smoothMouseRef.current.y = THREE.MathUtils.lerp(
      smoothMouseRef.current.y,
      mouseRef.current.y,
      Math.min(1, delta * 3.5)
    );

    const targetX =
      Math.sin(t * 0.34) * 5.2 + smoothMouseRef.current.x * 2.4;
    const targetZ =
      Math.cos(t * 0.22) * 3.4 - smoothMouseRef.current.y * 1.6;

    const groundY = getTerrainElevation(targetX, targetZ);
    const flightY = groundY + 2.35 + Math.sin(t * 1.8) * 0.08;

    const mat = shaderMaterialRef.current;
    if (mat) {
      mat.uniforms.uTime.value = t;
      (mat.uniforms.uScanPos.value as THREE.Vector2).set(targetX, targetZ);
      (mat.uniforms.uMouseWorld.value as THREE.Vector2).set(
        smoothMouseRef.current.x * 7.5,
        -smoothMouseRef.current.y * 5.5
      );
    }

    if (droneGroupRef.current) {
      const prevX = droneGroupRef.current.position.x;
      const prevZ = droneGroupRef.current.position.z;

      droneGroupRef.current.position.x = THREE.MathUtils.lerp(
        prevX,
        targetX,
        Math.min(1, delta * 2.4)
      );
      droneGroupRef.current.position.z = THREE.MathUtils.lerp(
        prevZ,
        targetZ,
        Math.min(1, delta * 2.4)
      );
      droneGroupRef.current.position.y = THREE.MathUtils.lerp(
        droneGroupRef.current.position.y,
        flightY,
        Math.min(1, delta * 3.2)
      );

      const vx = droneGroupRef.current.position.x - prevX;
      const vz = droneGroupRef.current.position.z - prevZ;
      droneGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        droneGroupRef.current.rotation.z,
        THREE.MathUtils.clamp(-vx * 2.4, -0.22, 0.22),
        Math.min(1, delta * 4)
      );
      droneGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        droneGroupRef.current.rotation.x,
        THREE.MathUtils.clamp(vz * 2.4, -0.22, 0.22),
        Math.min(1, delta * 4)
      );
      droneGroupRef.current.rotation.y = Math.sin(t * 0.34) * 0.35;
    }

    for (let i = 0; i < rotorRefs.current.length; i++) {
      const rotor = rotorRefs.current[i];
      if (rotor) {
        rotor.rotation.y += delta * (i % 2 === 0 ? 28 : -28);
      }
    }

    if (particlesRef.current) {
      const attr = particlesRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const life = (seeds[i * 3 + 1] + t * 0.85) % 1;
        const spread = 0.25 + life * 1.45;
        arr[i * 3] = seeds[i * 3] * spread;
        arr[i * 3 + 1] = -life * 2.25;
        arr[i * 3 + 2] = seeds[i * 3 + 2] * spread;
      }
      attr.needsUpdate = true;
    }

    const scrollProgress = scrollRef.current;
    const camTargetX = smoothMouseRef.current.x * 1.45 + 1.2;
    const camTargetY = 5.9 + scrollProgress * 3.2 - smoothMouseRef.current.y * 0.65;
    const camTargetZ = 11.4 - scrollProgress * 2.4;

    const cam = state.camera;
    cam.position.x = THREE.MathUtils.lerp(
      cam.position.x,
      camTargetX,
      Math.min(1, delta * 2.5)
    );
    cam.position.y = THREE.MathUtils.lerp(
      cam.position.y,
      camTargetY,
      Math.min(1, delta * 2.5)
    );
    cam.position.z = THREE.MathUtils.lerp(
      cam.position.z,
      camTargetZ,
      Math.min(1, delta * 2.5)
    );

    cam.lookAt(
      THREE.MathUtils.lerp(0, smoothMouseRef.current.x * 0.8, 0.5),
      0.2 - scrollProgress * 0.8,
      -0.6
    );
  });

  const segments = isMobile ? 64 : 112;

  return (
    <>
      <fog attach="fog" args={["#050911", 10, 26]} />
      <ambientLight intensity={0.45} color="#7CB8F8" />
      <directionalLight position={[6, 12, 8]} intensity={1.1} color="#38BDF8" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[28, 22, segments, segments]} />
        <shaderMaterial
          ref={shaderMaterialRef}
          vertexShader={TERRAIN_VERTEX_SHADER}
          fragmentShader={TERRAIN_FRAGMENT_SHADER}
          uniforms={initialUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {!isMobile ? (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.52, 0]}>
          <planeGeometry args={[28, 22, 34, 28]} />
          <meshBasicMaterial
            color="#1E88E5"
            wireframe
            transparent
            opacity={0.075}
          />
        </mesh>
      ) : null}

      <group ref={droneGroupRef} position={[0, 2.5, 0]}>
        <mesh>
          <boxGeometry args={[0.52, 0.14, 0.68]} />
          <meshStandardMaterial
            color="#0D192B"
            metalness={0.75}
            roughness={0.25}
          />
        </mesh>

        <mesh position={[0, 0.12, -0.1]}>
          <cylinderGeometry args={[0.09, 0.11, 0.08, 12]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#1E88E5"
            emissiveIntensity={0.9}
          />
        </mesh>

        <mesh rotation={[0, Math.PI / 4, 0]}>
          <boxGeometry args={[1.65, 0.04, 0.06]} />
          <meshStandardMaterial color="#1E2D42" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh rotation={[0, -Math.PI / 4, 0]}>
          <boxGeometry args={[1.65, 0.04, 0.06]} />
          <meshStandardMaterial color="#1E2D42" metalness={0.8} roughness={0.3} />
        </mesh>

        {[
          [0.58, 0.06, 0.58],
          [-0.58, 0.06, 0.58],
          [0.58, 0.06, -0.58],
          [-0.58, 0.06, -0.58],
        ].map(([rx, ry, rz], idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              rotorRefs.current[idx] = el;
            }}
            position={[rx, ry, rz]}
          >
            <cylinderGeometry args={[0.36, 0.36, 0.012, 16]} />
            <meshBasicMaterial
              color="#38BDF8"
              transparent
              opacity={0.22}
              wireframe
            />
          </mesh>
        ))}

        <mesh position={[0, -1.18, 0]}>
          <coneGeometry args={[1.75, 2.25, 28, 1, true]} />
          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={0.09}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[positions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#7DD3FC"
            size={isMobile ? 0.055 : 0.042}
            transparent
            opacity={0.72}
            depthWrite={false}
            sizeAttenuation
          />
        </points>
      </group>
    </>
  );
}

export default function HeroScene({ isMobile }: SceneProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [1.2, 5.9, 11.4], fov: 42, near: 0.1, far: 60 }}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full pointer-events-none"
    >
      <Suspense fallback={null}>
        <TopographicRig isMobile={isMobile} />
      </Suspense>
    </Canvas>
  );
}
