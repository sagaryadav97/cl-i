import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Satellite3D } from './Satellite3D';
import { Spacecraft3D } from './Spacecraft3D';
import { SpaceEnvironment } from './SpaceEnvironment';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

export const MissionControlScene = () => {
  return (
    <div className="mission-control-scene">
      <Canvas
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
      >
        <PerspectiveCamera makeDefault position={[0, 2, 10]} fov={60} />

        {/* Space environment */}
        <SpaceEnvironment />

        {/* Main spacecraft */}
        <Spacecraft3D position={[0, 0, 0]} scale={1.2} />

        {/* Satellites */}
        <Satellite3D position={[6, 2, -5]} scale={0.8} />
        <Satellite3D position={[-7, -1, -8]} scale={0.6} />
        <Satellite3D position={[4, -2, -12]} scale={0.7} />

        {/* Lighting */}
        <ambientLight intensity={0.2} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
        <directionalLight position={[-10, -10, -5]} intensity={0.3} color="#4a90e2" />
        <pointLight position={[0, 0, 0]} intensity={0.5} color="#00ffff" distance={20} />

        {/* Post-processing effects */}
        <EffectComposer>
          <Bloom
            intensity={0.5}
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
            height={300}
          />
        </EffectComposer>

        {/* Interactive controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={5}
          maxDistance={20}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
};
