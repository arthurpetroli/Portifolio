import { Suspense, lazy } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei';

const ParticleField = lazy(() => import('./ParticleField').then(m => ({ default: m.ParticleField })));
const FloatingElements = lazy(() => 
  import('./FloatingElements').then(m => ({ 
    default: () => (
      <>
        <m.FloatingOrb position={[4, 1, -3]} color="#f97316" scale={0.8} />
        <m.FloatingOrb position={[-3, -1, -5]} color="#60a5fa" scale={0.5} speed={0.3} />
        <m.GlowRing radius={2.5} color="#f97316" />
        <m.GlowRing radius={3.5} color="#3b82f6" rotationSpeed={-0.3} />
      </>
    )
  }))
);

interface HeroSceneProps {
  className?: string;
  reducedMotion?: boolean;
}

export function HeroScene({ className = '', reducedMotion = false }: HeroSceneProps) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 2]}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance'
        }}
      >
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
        
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#f97316" />
        <pointLight position={[-10, -10, -10]} intensity={0.3} color="#3b82f6" />
        
        <Suspense fallback={null}>
          {!reducedMotion && (
            <>
              <ParticleField count={1500} spread={12} />
              <FloatingElements />
            </>
          )}
        </Suspense>
        
        <fog attach="fog" args={['#0a0a0b', 5, 25]} />
        <Preload all />
      </Canvas>
    </div>
  );
}
