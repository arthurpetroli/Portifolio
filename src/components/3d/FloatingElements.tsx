import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface FloatingOrbProps {
  position?: [number, number, number];
  color?: string;
  scale?: number;
  speed?: number;
  distort?: number;
}

export function FloatingOrb({
  position = [0, 0, 0],
  color = '#f97316',
  scale = 1,
  speed = 0.5,
  distort = 0.3
}: FloatingOrbProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime * speed;
    meshRef.current.position.y = position[1] + Math.sin(time) * 0.2;
    meshRef.current.rotation.z = Math.sin(time * 0.5) * 0.1;
  });

  return (
    <Sphere ref={meshRef} position={position} args={[1, 64, 64]} scale={scale}>
      <MeshDistortMaterial
        color={color}
        transparent
        opacity={0.8}
        distort={distort}
        speed={2}
        roughness={0.1}
        metalness={0.8}
      />
    </Sphere>
  );
}

interface GlowRingProps {
  radius?: number;
  tube?: number;
  color?: string;
  rotationSpeed?: number;
}

export function GlowRing({
  radius = 3,
  tube = 0.02,
  color = '#f97316',
  rotationSpeed = 0.5
}: GlowRingProps) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ringRef.current) return;
    const time = state.clock.elapsedTime * rotationSpeed;
    ringRef.current.rotation.x = Math.sin(time) * 0.2 + Math.PI * 0.3;
    ringRef.current.rotation.y = time;
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[radius, tube, 16, 100]} />
      <meshBasicMaterial 
        color={color} 
        transparent 
        opacity={0.6}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

interface FloatingGridProps {
  size?: number;
  divisions?: number;
  color1?: string;
  color2?: string;
}

export function FloatingGrid({
  size = 30,
  divisions = 30,
  color1 = '#1e293b',
  color2 = '#0f172a'
}: FloatingGridProps) {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame(() => {
    if (!gridRef.current) return;
    gridRef.current.position.z = (gridRef.current.position.z + 0.01) % 1;
  });

  return (
    <gridHelper
      ref={gridRef}
      args={[size, divisions, color1, color2]}
      position={[0, -3, 0]}
      rotation={[0, 0, 0]}
    />
  );
}

interface DataStreamProps {
  count?: number;
  length?: number;
  color?: string;
}

export function DataStream({ count = 50, length = 20, color = '#f97316' }: DataStreamProps) {
  const linesRef = useRef<THREE.Group>(null);
  
  const lines = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        Math.random() * length - length / 2
      ] as [number, number, number],
      speed: 0.01 + Math.random() * 0.03,
      length: 0.5 + Math.random() * 1.5
    }));
  }, [count, length]);

  useFrame(() => {
    if (!linesRef.current) return;
    linesRef.current.children.forEach((line, i) => {
      line.position.z += lines[i].speed;
      if (line.position.z > length / 2) {
        line.position.z = -length / 2;
      }
    });
  });

  return (
    <group ref={linesRef}>
      {lines.map((line, index) => (
        <mesh key={index} position={line.position}>
          <boxGeometry args={[0.02, 0.02, line.length]} />
          <meshBasicMaterial color={color} transparent opacity={0.3} />
        </mesh>
      ))}
    </group>
  );
}
