import { Canvas } from '@react-three/fiber';
import { memo } from 'react';
import OptimizedLiquidBg from './OptimizedLiquidBg';

interface OptimizedLiquidSceneProps {
  scrollProgress: number;
}

const OptimizedLiquidScene = memo(({ scrollProgress }: OptimizedLiquidSceneProps) => {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 75 }}
      dpr={Math.min(window.devicePixelRatio, 2)} // Limit pixel ratio for performance
      gl={{
        antialias: false, // Disable antialiasing for better performance
        alpha: true,
        powerPreference: 'high-performance',
      }}
      frameloop="always"
    >
      <OptimizedLiquidBg scrollProgress={scrollProgress} />
    </Canvas>
  );
});

OptimizedLiquidScene.displayName = 'OptimizedLiquidScene';

export default OptimizedLiquidScene;
