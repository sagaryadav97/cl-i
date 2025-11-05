import { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import vertexShader from '../shaders/advancedLiquidVertex.glsl?raw';
import fragmentShader from '../shaders/advancedLiquidFragment.glsl?raw';

interface AdvancedLiquidDistortionProps {
  scrollProgress?: number;
  intensity?: number;
}

export default function AdvancedLiquidDistortion({
  scrollProgress = 0,
  intensity = 1.0,
}: AdvancedLiquidDistortionProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const mousePos = useRef({ x: 0.5, y: 0.5 });
  const targetMouse = useRef({ x: 0.5, y: 0.5 });
  const { size, camera } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uScrollProgress: { value: 0 },
      uIntensity: { value: intensity },
      cameraPosition: { value: camera.position },
    }),
    [size, intensity, camera]
  );

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      targetMouse.current = {
        x: event.clientX / window.innerWidth,
        y: 1.0 - event.clientY / window.innerHeight,
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;

      // Update time with slight variation
      material.uniforms.uTime.value = state.clock.elapsedTime;

      // Smooth mouse interpolation for fluid movement
      mousePos.current.x += (targetMouse.current.x - mousePos.current.x) * 0.02;
      mousePos.current.y += (targetMouse.current.y - mousePos.current.y) * 0.02;

      material.uniforms.uMouse.value.x = mousePos.current.x;
      material.uniforms.uMouse.value.y = mousePos.current.y;

      // Smooth scroll progress
      material.uniforms.uScrollProgress.value += (scrollProgress - material.uniforms.uScrollProgress.value) * 0.05;

      material.uniforms.uResolution.value.set(size.width, size.height);
      material.uniforms.cameraPosition.value = camera.position;
    }
  });

  return (
    <mesh ref={meshRef} scale={[size.width / 80, size.height / 80, 1]}>
      <planeGeometry args={[1, 1, 128, 128]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
