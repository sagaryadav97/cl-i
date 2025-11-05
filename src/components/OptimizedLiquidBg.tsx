import { useRef, useMemo, useCallback, memo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import vertexShader from '../shaders/optimizedLiquidVertex.glsl?raw';
import fragmentShader from '../shaders/optimizedLiquidFragment.glsl?raw';

interface OptimizedLiquidBgProps {
  scrollProgress?: number;
}

const OptimizedLiquidBg = memo(({ scrollProgress = 0 }: OptimizedLiquidBgProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const mousePos = useRef({ x: 0.5, y: 0.5 });
  const targetMouse = useRef({ x: 0.5, y: 0.5 });
  const { size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uScrollProgress: { value: 0 },
    }),
    [size.width, size.height]
  );

  // Throttled mouse handler
  const handleMouseMove = useCallback((event: MouseEvent) => {
    targetMouse.current = {
      x: event.clientX / window.innerWidth,
      y: 1.0 - event.clientY / window.innerHeight,
    };
  }, []);

  useMemo(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  useFrame((state) => {
    if (!meshRef.current) return;

    const material = meshRef.current.material as THREE.ShaderMaterial;

    // Update time
    material.uniforms.uTime.value = state.clock.elapsedTime;

    // Smooth mouse interpolation
    mousePos.current.x += (targetMouse.current.x - mousePos.current.x) * 0.05;
    mousePos.current.y += (targetMouse.current.y - mousePos.current.y) * 0.05;

    material.uniforms.uMouse.value.set(mousePos.current.x, mousePos.current.y);
    material.uniforms.uScrollProgress.value = scrollProgress;
  });

  return (
    <mesh ref={meshRef} scale={[size.width / 100, size.height / 100, 1]}>
      <planeGeometry args={[1, 1, 64, 64]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
});

OptimizedLiquidBg.displayName = 'OptimizedLiquidBg';

export default OptimizedLiquidBg;
