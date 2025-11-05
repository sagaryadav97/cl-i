import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Satellite3DProps {
  position?: [number, number, number];
  scale?: number;
}

export const Satellite3D = ({ position = [0, 0, 0], scale = 1 }: Satellite3DProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const solarPanelRef1 = useRef<THREE.Mesh>(null);
  const solarPanelRef2 = useRef<THREE.Mesh>(null);

  // Satellite body geometry
  const bodyGeometry = useMemo(() => new THREE.BoxGeometry(1, 1, 2), []);
  const antennaGeometry = useMemo(() => new THREE.CylinderGeometry(0.05, 0.05, 2, 8), []);
  const dishGeometry = useMemo(() => new THREE.ConeGeometry(0.5, 0.3, 32), []);
  const solarPanelGeometry = useMemo(() => new THREE.BoxGeometry(2, 0.05, 1), []);

  // Materials with metallic look
  const bodyMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#e0e0e0',
        metalness: 0.9,
        roughness: 0.2,
        emissive: '#1a1a1a',
        emissiveIntensity: 0.1,
      }),
    []
  );

  const goldMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ffd700',
        metalness: 0.8,
        roughness: 0.3,
        emissive: '#664400',
        emissiveIntensity: 0.2,
      }),
    []
  );

  const blueMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0066cc',
        metalness: 0.7,
        roughness: 0.4,
        emissive: '#001a33',
        emissiveIntensity: 0.3,
      }),
    []
  );

  const dishMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ffffff',
        metalness: 0.95,
        roughness: 0.1,
        side: THREE.DoubleSide,
      }),
    []
  );

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }

    if (solarPanelRef1.current && solarPanelRef2.current) {
      const angle = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      solarPanelRef1.current.rotation.z = angle;
      solarPanelRef2.current.rotation.z = angle;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Main body */}
      <mesh geometry={bodyGeometry} material={bodyMaterial}>
        <meshStandardMaterial
          color="#c0c0c0"
          metalness={0.9}
          roughness={0.2}
          emissive="#0a0a0a"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Gold foil panels */}
      <mesh position={[0, 0.5, 0.5]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.8, 0.8, 0.1]} />
        <primitive object={goldMaterial} attach="material" />
      </mesh>
      <mesh position={[0, -0.5, 0.5]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.8, 0.8, 0.1]} />
        <primitive object={goldMaterial} attach="material" />
      </mesh>

      {/* Solar Panels */}
      <mesh ref={solarPanelRef1} position={[-1.5, 0, 0]} rotation={[0, 0, 0]}>
        <primitive object={solarPanelGeometry} attach="geometry" />
        <primitive object={blueMaterial} attach="material" />
      </mesh>
      <mesh ref={solarPanelRef2} position={[1.5, 0, 0]} rotation={[0, 0, 0]}>
        <primitive object={solarPanelGeometry} attach="geometry" />
        <primitive object={blueMaterial} attach="material" />
      </mesh>

      {/* Antenna */}
      <mesh position={[0, 0, 1.5]} rotation={[0, 0, 0]}>
        <primitive object={antennaGeometry} attach="geometry" />
        <primitive object={bodyMaterial} attach="material" />
      </mesh>

      {/* Communication dish */}
      <mesh position={[0, 0, 2.6]} rotation={[Math.PI, 0, 0]}>
        <primitive object={dishGeometry} attach="geometry" />
        <primitive object={dishMaterial} attach="material" />
      </mesh>

      {/* Small details - thrusters */}
      <mesh position={[0.3, 0.3, -1]}>
        <cylinderGeometry args={[0.08, 0.06, 0.2, 8]} />
        <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[-0.3, 0.3, -1]}>
        <cylinderGeometry args={[0.08, 0.06, 0.2, 8]} />
        <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0.3, -0.3, -1]}>
        <cylinderGeometry args={[0.08, 0.06, 0.2, 8]} />
        <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[-0.3, -0.3, -1]}>
        <cylinderGeometry args={[0.08, 0.06, 0.2, 8]} />
        <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Point lights for glow effect */}
      <pointLight position={[0, 0, 1]} intensity={0.5} color="#00ff88" distance={3} />
    </group>
  );
};
