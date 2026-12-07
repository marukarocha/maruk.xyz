import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PresentationControls, RoundedBox, useTexture } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

type WorkCardProps = {
  src: string;
  width: number;
  height: number;
  position: [number, number, number];
  rotation: [number, number, number];
  frameColor: string;
  index: number;
};

const cards: Array<Omit<WorkCardProps, 'index'>> = [
  {
    src: '/port/motodiario/telas/motodiario_combustivel.jpeg',
    width: 1.25,
    height: 1.85,
    position: [-1.9, 0.1, -0.35],
    rotation: [0.02, 0.23, -0.02],
    frameColor: '#171714',
  },
  {
    src: '/portfolio/vertica/vertica-home.webp',
    width: 2.35,
    height: 1.47,
    position: [0.28, 0.62, 0.18],
    rotation: [0.01, -0.04, 0.01],
    frameColor: '#B7E82E',
  },
  {
    src: '/port/3d/Craby-22.webp',
    width: 1.7,
    height: 1.16,
    position: [1.65, -0.62, 0.05],
    rotation: [0.02, -0.22, 0.02],
    frameColor: '#F3EFE6',
  },
];

function WorkCard({
  src,
  width,
  height,
  position,
  rotation,
  frameColor,
  index,
}: WorkCardProps) {
  const texture = useTexture(src);

  const coverTexture = useMemo(() => {
    const clone = texture.clone();
    clone.colorSpace = THREE.SRGBColorSpace;
    clone.needsUpdate = true;

    const image = clone.image as { width?: number; height?: number; naturalWidth?: number; naturalHeight?: number };
    const imageWidth = image?.naturalWidth ?? image?.width ?? 1;
    const imageHeight = image?.naturalHeight ?? image?.height ?? 1;
    const imageAspect = imageWidth / imageHeight;
    const cardAspect = width / height;

    if (imageAspect > cardAspect) {
      const repeatX = cardAspect / imageAspect;
      clone.repeat.set(repeatX, 1);
      clone.offset.set((1 - repeatX) / 2, 0);
    } else {
      const repeatY = imageAspect / cardAspect;
      clone.repeat.set(1, repeatY);
      clone.offset.set(0, (1 - repeatY) / 2);
    }

    return clone;
  }, [height, texture, width]);

  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={[width + 0.12, height + 0.12, 0.08]} radius={0.045} smoothness={4}>
        <meshStandardMaterial color={frameColor} roughness={0.42} metalness={0.08} />
      </RoundedBox>
      <mesh position={[0, 0, 0.052]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={coverTexture} toneMapped={false} />
      </mesh>
      <mesh position={[0, -height / 2 - 0.12, 0.02]}>
        <boxGeometry args={[width * 0.28, 0.16, 0.02]} />
        <meshBasicMaterial color={index === 1 ? '#171714' : '#B7E82E'} />
      </mesh>
    </group>
  );
}

function IdleComposition({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);
  const reduceMotion = useReducedMotion();

  useFrame((state) => {
    if (!groupRef.current || reduceMotion) return;
    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(time * 0.22) * 0.035;
    groupRef.current.position.y = Math.sin(time * 0.32) * 0.055;
  });

  return <group ref={groupRef}>{children}</group>;
}

export const HeroWorkShowcase3D = () => (
  <Canvas
    camera={{ position: [0, 0.55, 7.9], fov: 37 }}
    dpr={[1, 1.75]}
    gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
    style={{ touchAction: 'pan-y' }}
  >
    <ambientLight intensity={1.5} />
    <directionalLight position={[5, 7, 6]} intensity={2.2} color="#fff7e8" />
    <pointLight position={[-4, 2, 3]} intensity={1.3} color="#B7E82E" />

    <Suspense fallback={null}>
      <PresentationControls
        global={false}
        snap
        speed={1.1}
        zoom={1}
        rotation={[0, 0, 0]}
        polar={[-0.12, 0.12]}
        azimuth={[-0.22, 0.22]}
      >
        <Float speed={1.15} rotationIntensity={0.08} floatIntensity={0.16}>
          <IdleComposition>
            <group scale={1.18}>
              {cards.map((card, index) => (
                <WorkCard key={card.src} {...card} index={index} />
              ))}
            </group>
          </IdleComposition>
        </Float>
      </PresentationControls>
    </Suspense>
  </Canvas>
);
