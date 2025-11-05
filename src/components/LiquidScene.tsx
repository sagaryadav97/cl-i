import { Canvas } from '@react-three/fiber';
import AdvancedLiquidDistortion from './AdvancedLiquidDistortion';
import LiquidBlob from './LiquidBlob';
import * as THREE from 'three';

interface LiquidSceneProps {
  scrollProgress: number;
  intensity?: number;
  showBlobs?: boolean;
}

export default function LiquidScene({ scrollProgress, intensity = 1.0, showBlobs = true }: LiquidSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 75 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <AdvancedLiquidDistortion scrollProgress={scrollProgress} intensity={intensity} />

      {showBlobs && (
        <>
          <LiquidBlob
            position={[-3, 2, -2]}
            scale={1.5}
            color1={new THREE.Color(0.4, 0.1, 0.9)}
            color2={new THREE.Color(0.9, 0.2, 0.6)}
            speed={0.8}
            opacity={0.4}
          />
          <LiquidBlob
            position={[3, -1, -1]}
            scale={2}
            color1={new THREE.Color(0.1, 0.5, 1.0)}
            color2={new THREE.Color(0.3, 0.9, 0.9)}
            speed={0.6}
            opacity={0.35}
          />
          <LiquidBlob
            position={[0, -3, -3]}
            scale={1.8}
            color1={new THREE.Color(0.9, 0.3, 0.9)}
            color2={new THREE.Color(0.5, 0.2, 0.9)}
            speed={1.2}
            opacity={0.3}
          />
          <LiquidBlob
            position={[-2, -2, -2.5]}
            scale={1.2}
            color1={new THREE.Color(1.0, 0.3, 0.5)}
            color2={new THREE.Color(0.8, 0.5, 0.9)}
            speed={0.9}
            opacity={0.38}
          />
          <LiquidBlob
            position={[2.5, 1, -1.5]}
            scale={1.6}
            color1={new THREE.Color(0.2, 0.8, 0.9)}
            color2={new THREE.Color(0.5, 0.4, 1.0)}
            speed={0.7}
            opacity={0.32}
          />
        </>
      )}
    </Canvas>
  );
}
