import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const SpaceEnvironment = () => {
  const starsRef = useRef<THREE.Points>(null);
  const planetRef = useRef<THREE.Mesh>(null);
  const moonRef = useRef<THREE.Mesh>(null);

  // Create stars
  const starsGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const starCount = 5000;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const sizes = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;

      // Random positions in a sphere
      const radius = 50 + Math.random() * 50;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      // Random colors (white to blue tint)
      const colorChoice = Math.random();
      if (colorChoice > 0.7) {
        colors[i3] = 0.6 + Math.random() * 0.4;
        colors[i3 + 1] = 0.8 + Math.random() * 0.2;
        colors[i3 + 2] = 1.0;
      } else {
        colors[i3] = 0.9 + Math.random() * 0.1;
        colors[i3 + 1] = 0.9 + Math.random() * 0.1;
        colors[i3 + 2] = 0.9 + Math.random() * 0.1;
      }

      sizes[i] = Math.random() * 2 + 0.5;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    return geometry;
  }, []);

  const starsMaterial = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: 0.1,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  useFrame((state) => {
    if (starsRef.current) {
      starsRef.current.rotation.y += 0.0001;
      starsRef.current.rotation.x += 0.00005;
    }

    if (planetRef.current) {
      planetRef.current.rotation.y += 0.001;
    }

    if (moonRef.current) {
      moonRef.current.rotation.y += 0.003;
      const time = state.clock.elapsedTime;
      moonRef.current.position.x = 12 + Math.cos(time * 0.3) * 2;
      moonRef.current.position.z = -25 + Math.sin(time * 0.3) * 2;
    }
  });

  return (
    <group>
      {/* Stars */}
      <points ref={starsRef} geometry={starsGeometry} material={starsMaterial} />

      {/* Distant planet */}
      <mesh ref={planetRef} position={[-15, -5, -30]}>
        <sphereGeometry args={[4, 64, 64]} />
        <meshStandardMaterial
          color="#4a90e2"
          metalness={0.3}
          roughness={0.7}
          emissive="#1a3a5a"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Planet rings */}
      <mesh position={[-15, -5, -30]} rotation={[Math.PI / 3, 0, Math.PI / 6]}>
        <torusGeometry args={[5.5, 0.3, 16, 100]} />
        <meshStandardMaterial
          color="#6ba3d8"
          metalness={0.4}
          roughness={0.6}
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Small moon */}
      <mesh ref={moonRef} position={[12, 3, -25]}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshStandardMaterial
          color="#cccccc"
          metalness={0.2}
          roughness={0.8}
          emissive="#1a1a1a"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Nebula-like glow effects */}
      <pointLight position={[-15, -5, -30]} intensity={2} color="#4a90e2" distance={20} />
      <pointLight position={[12, 3, -25]} intensity={0.5} color="#ffffff" distance={10} />

      {/* Ambient space lighting */}
      <ambientLight intensity={0.1} color="#1a1a2e" />
      <directionalLight position={[10, 10, 5]} intensity={0.5} color="#ffffff" />
      <directionalLight position={[-10, -10, -5]} intensity={0.2} color="#4a90e2" />
    </group>
  );
};
