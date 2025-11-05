import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import vertexShader from '../shaders/blobVertex.glsl?raw';
import fragmentShader from '../shaders/blobFragment.glsl?raw';

interface LiquidBlobProps {
  position: [number, number, number];
  scale?: number;
  color1?: THREE.Color;
  color2?: THREE.Color;
  speed?: number;
  opacity?: number;
}

export default function LiquidBlob({
  position,
  scale = 1,
  color1 = new THREE.Color(0.4, 0.2, 0.9),
  color2 = new THREE.Color(0.9, 0.3, 0.8),
  speed = 1,
  opacity = 0.6,
}: LiquidBlobProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const uniforms = {
    uTime: { value: 0 },
    uColor1: { value: color1 },
    uColor2: { value: color2 },
    uOpacity: { value: opacity },
  };

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      material.uniforms.uTime.value = state.clock.elapsedTime * speed;

      // Float animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.5;
      meshRef.current.rotation.z += 0.001 * speed;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[1, 64, 64]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}
