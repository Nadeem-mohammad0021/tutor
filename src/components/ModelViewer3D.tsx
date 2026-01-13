'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, useGLTF, Html, useProgress, useAnimations, useTexture } from '@react-three/drei';
import React, { Suspense, useState, useRef } from 'react';
import { Group } from 'three';
import * as THREE from 'three';

interface ModelOption {
  name: string;
  path: string;
  label: string;
}

const models: ModelOption[] = [
  {
    name: 'meshy',
    path: '/models/Meshy_AI_Meshy_Merged_Animations.glb',
    label: 'Meshy Robot'
  }
];

function Loader() {
  return (
    <Html center>
      <div className="bg-white rounded-lg p-4 shadow-lg flex items-center gap-3">
        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
        <div className="text-sm text-gray-600 font-medium">Loading Avatar...</div>
      </div>
    </Html>
  );
}



function AnimatedModel({ url, scale = 1, onAnimationsLoaded, currentAnimation, onAnimationPlay, periodicAnimation }: {
  url: string;
  scale?: number;
  onAnimationsLoaded?: (animations: string[]) => void;
  currentAnimation?: string;
  onAnimationPlay?: (animationName: string) => void;
  periodicAnimation?: string;
}) {
  const groupRef = useRef<Group>(null);
  const { scene, animations } = useGLTF(url);
  const { actions, names } = useAnimations(animations, groupRef);
  const texture = useTexture('/models/skin.png');
  const [activeAnim, setActiveAnim] = useState<string | null>(null);

  // Handle side-effects (texture mapping, scaling, positioning) in layout effect
  React.useLayoutEffect(() => {
    texture.flipY = false;
    texture.center.set(0.5, 0.5);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.needsUpdate = true;

    scene.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material) {
        if (Array.isArray(child.material)) {
          child.material.forEach((mat: any) => {
            if (mat.isMeshStandardMaterial || mat.isMeshLambertMaterial) {
              mat.map = texture;
              mat.needsUpdate = true;
            }
          });
        } else {
          const mat = child.material as any;
          if (mat.isMeshStandardMaterial || mat.isMeshLambertMaterial) {
            mat.map = texture;
            mat.needsUpdate = true;
          }
        }
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    // Use smaller scale for home page
    scene.scale.setScalar(1.2);
    scene.position.set(0, -1.8, 0);

  }, [scene, texture, scale]);

  // Periodic Playback Logic
  React.useEffect(() => {
    if (!periodicAnimation || periodicAnimation === 'None') return;

    const interval = setInterval(() => {
      // Only play if no manual animation is currently overriding
      if (!currentAnimation || currentAnimation === '') {
        setActiveAnim(periodicAnimation);

        // Back to neutral after 3 seconds (or however long the emote is)
        setTimeout(() => {
          setActiveAnim(null);
        }, 3000);
      }
    }, 8000); // 5s gap (8s interval - 3s animation)

    return () => clearInterval(interval);
  }, [periodicAnimation, currentAnimation]);

  // Animation Controller
  React.useEffect(() => {
    const targetAnim = currentAnimation || activeAnim || '';

    if (targetAnim === '') {
      Object.values(actions).forEach(action => action?.fadeOut(0.5).stop());
    } else if (actions && actions[targetAnim]) {
      Object.values(actions).forEach(action => {
        if (action && action !== actions[targetAnim]) {
          action.fadeOut(0.5);
        }
      });

      const action = actions[targetAnim];
      if (action) {
        action.reset().fadeIn(0.5).play();
        action.setLoop(THREE.LoopRepeat, Infinity);
        if (onAnimationPlay) onAnimationPlay(targetAnim);
      }
    }
  }, [currentAnimation, activeAnim, actions, onAnimationPlay]);

  // Notify parent component about available animations
  React.useEffect(() => {
    if (onAnimationsLoaded && names.length > 0) {
      onAnimationsLoaded(names);
    }
  }, [names, onAnimationsLoaded]);

  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  );
}

// function Scene updated for no-animation, clean background
function Scene({ currentModel, onAnimationsLoaded, currentAnimation, onAnimationPlay, periodicAnimation }: {
  currentModel: string;
  onAnimationsLoaded?: (animations: string[]) => void;
  currentAnimation?: string;
  onAnimationPlay?: (animationName: string) => void;
  periodicAnimation?: string;
}) {
  const modelOption = models.find(m => m.name === currentModel) || models[0];

  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={0.3}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[-10, 10, -10]} intensity={0.1} />
      <hemisphereLight args={['#87ceeb', '#ffffff', 0.1]} />

      <Suspense fallback={<Loader />}>
        <AnimatedModel
          url={modelOption.path}
          scale={0.8}
          onAnimationsLoaded={onAnimationsLoaded}
          currentAnimation={currentAnimation}
          onAnimationPlay={onAnimationPlay}
          periodicAnimation={periodicAnimation}
        />
      </Suspense>

      <Environment preset="studio" environmentIntensity={0.4} />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableRotate={false}
        target={[0, -0.8, 0]} // Lowered more for alignment
      />
    </>
  );
}

export default function ModelViewer3D({
  animation = "",
  periodicAnimation = "",
  message = ""
}: {
  animation?: string;
  periodicAnimation?: string;
  message?: string;
}) {
  const [currentModel] = useState('meshy');

  const handleAnimationsLoaded = (animations: string[]) => {
    console.log('Available Animations:', animations);
  };

  return (
    <div className="w-full h-full relative">
      {/* Floating Message Bubble */}
      {message && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative px-6 py-3 rounded-2xl bg-[#1a1625]/90 backdrop-blur-xl border border-white/20 text-sm font-medium text-white shadow-2xl flex items-center gap-3">
              <div className="size-2 rounded-full bg-green-400 animate-pulse"></div>
              {message}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#1a1625]/90 border-r border-b border-white/20 rotate-45"></div>
            </div>
          </div>
        </div>
      )}

      <Canvas
        shadows
        camera={{ position: [0, -0.6, 4], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full"
      >
        <Scene
          currentModel={currentModel}
          onAnimationsLoaded={handleAnimationsLoaded}
          currentAnimation={animation}
          onAnimationPlay={() => { }}
          periodicAnimation={periodicAnimation}
        />
      </Canvas>
    </div>
  );
}
