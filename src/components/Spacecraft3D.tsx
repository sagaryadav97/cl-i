import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Spacecraft3DProps {
  position?: [number, number, number];
  scale?: number;
}

export const Spacecraft3D = ({ position = [0, 0, 0], scale = 1 }: Spacecraft3DProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const engineGlowRef1 = useRef<THREE.Mesh>(null);
  const engineGlowRef2 = useRef<THREE.Mesh>(null);

  // Spacecraft materials
  const hullMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#f0f0f0',
        metalness: 0.9,
        roughness: 0.15,
        emissive: '#1a1a1a',
        emissiveIntensity: 0.1,
      }),
    []
  );

  const windowMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#00ffff',
        metalness: 0.3,
        roughness: 0.1,
        emissive: '#00ffff',
        emissiveIntensity: 0.8,
        transparent: true,
        opacity: 0.9,
      }),
    []
  );

  const engineMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ff6600',
        metalness: 0.8,
        roughness: 0.2,
        emissive: '#ff3300',
        emissiveIntensity: 1.5,
      }),
    []
  );

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.003;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
      groupRef.current.position.z = position[2] + Math.sin(state.clock.elapsedTime * 0.4) * 0.2;
    }

    // Pulsing engine glow
    if (engineGlowRef1.current && engineGlowRef2.current) {
      const pulse = 0.5 + Math.sin(state.clock.elapsedTime * 5) * 0.5;
      engineGlowRef1.current.scale.set(1 + pulse * 0.3, 1 + pulse * 0.3, 1);
      engineGlowRef2.current.scale.set(1 + pulse * 0.3, 1 + pulse * 0.3, 1);
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Main hull - fuselage */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.4, 0.6, 3, 12]} />
        <primitive object={hullMaterial} attach="material" />
      </mesh>

      {/* Nose cone */}
      <mesh position={[1.8, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.4, 0.8, 12]} />
        <primitive object={hullMaterial} attach="material" />
      </mesh>

      {/* Cockpit windows */}
      <mesh position={[1.2, 0.3, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <primitive object={windowMaterial} attach="material" />
      </mesh>
      <mesh position={[1.2, -0.3, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <primitive object={windowMaterial} attach="material" />
      </mesh>

      {/* Wings */}
      <mesh position={[0, 0, 1.2]} rotation={[0, 0, 0]}>
        <boxGeometry args={[1.5, 0.1, 2]} />
        <meshStandardMaterial
          color="#d0d0d0"
          metalness={0.85}
          roughness={0.2}
          emissive="#0a0a0a"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Wing tips with lights */}
      <mesh position={[0, 0, 2.2]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial
          color="#00ff00"
          emissive="#00ff00"
          emissiveIntensity={2}
          transparent
          opacity={0.9}
        />
        <pointLight color="#00ff00" intensity={1} distance={3} />
      </mesh>
      <mesh position={[0, 0, -2.2]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial
          color="#ff0000"
          emissive="#ff0000"
          emissiveIntensity={2}
          transparent
          opacity={0.9}
        />
        <pointLight color="#ff0000" intensity={1} distance={3} />
      </mesh>

      {/* Tail fins */}
      <mesh position={[-1.2, 0.7, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.8, 0.1, 1.2]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Engine nacelles */}
      <mesh position={[-1.3, 0, 0.6]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.2, 0.25, 0.8, 12]} />
        <meshStandardMaterial color="#a0a0a0" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-1.3, 0, -0.6]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.2, 0.25, 0.8, 12]} />
        <meshStandardMaterial color="#a0a0a0" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Engine glow */}
      <mesh ref={engineGlowRef1} position={[-1.8, 0, 0.6]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.15, 0.3, 12]} />
        <primitive object={engineMaterial} attach="material" />
      </mesh>
      <mesh ref={engineGlowRef2} position={[-1.8, 0, -0.6]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.15, 0.3, 12]} />
        <primitive object={engineMaterial} attach="material" />
      </mesh>

      {/* Engine lights */}
      <pointLight position={[-1.8, 0, 0.6]} intensity={3} color="#ff6600" distance={5} />
      <pointLight position={[-1.8, 0, -0.6]} intensity={3} color="#ff6600" distance={5} />

      {/* Details - hull panels */}
      <mesh position={[0.5, 0.45, 0]}>
        <boxGeometry args={[0.8, 0.05, 0.6]} />
        <meshStandardMaterial color="#888888" metalness={0.7} roughness={0.4} />
      </mesh>
      <mesh position={[0.5, -0.45, 0]}>
        <boxGeometry args={[0.8, 0.05, 0.6]} />
        <meshStandardMaterial color="#888888" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Antenna */}
      <mesh position={[0.2, 0.7, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.5, 8]} />
        <meshStandardMaterial color="#ffffff" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0.2, 0.95, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={1.5}
          transparent
          opacity={0.8}
        />
        <pointLight color="#00ffff" intensity={0.5} distance={2} />
      </mesh>
    </group>
  );
};
