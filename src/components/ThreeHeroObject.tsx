import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useRef } from 'react';
import type { Group } from 'three';

type ThreeHeroObjectProps = {
  active: boolean;
};

function RotatingRing({ active }: ThreeHeroObjectProps) {
  const group = useRef<Group>(null);

  useFrame((_, delta: number) => {
    if (!active || !group.current) {
      return;
    }

    group.current.rotation.x += delta * .12;
    group.current.rotation.y += delta * .2;
    group.current.rotation.z += delta * .06;
  });

  return (
    <group ref={group} rotation={[.35, -.4, .2]}>
      <mesh>
        <torusGeometry args={[1.05, .16, 32, 96]} />
        <meshStandardMaterial color="#f6f5f1" metalness={.78} roughness={.2} />
      </mesh>
      <mesh rotation={[.8, .25, .45]} scale={.72}>
        <torusGeometry args={[1.05, .1, 24, 72]} />
        <meshStandardMaterial color="#141414" metalness={.7} roughness={.28} />
      </mesh>
    </group>
  );
}

export default function ThreeHeroObject({ active }: ThreeHeroObjectProps) {
  return (
    <Canvas
      camera={{ fov: 35, position: [0, 0, 4] }}
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, powerPreference: 'low-power' }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight intensity={2.4} position={[2, 3, 4]} />
      <pointLight color="#f6f5f1" intensity={.8} position={[-2, 1, 2]} />
      <Float floatIntensity={.2} rotationIntensity={.15} speed={.35} enabled={active}>
        <RotatingRing active={active} />
      </Float>
    </Canvas>
  );
}
