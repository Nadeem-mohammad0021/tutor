'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, useGLTF, Html, useAnimations, useTexture } from '@react-three/drei';
import React, { Suspense, useRef, useEffect, useLayoutEffect } from 'react';
import * as THREE from 'three';
import { Group } from 'three';

interface CustomAvatarViewerProps {
    animation?: string;
}

function Loader() {
    return (
        <Html center>
            <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
                <div className="text-[10px] font-black uppercase tracking-widest text-white/40">Syncing Avatar</div>
            </div>
        </Html>
    );
}

const AvatarModel = ({ animation }: { animation: string }) => {
    const groupRef = useRef<Group>(null);

    // Use the optimized merged model for instant switching
    const { scene, animations } = useGLTF('/models/Meshy_AI_Meshy_Merged_Animations.glb');
    const { actions } = useAnimations(animations, groupRef);
    const texture = useTexture('/models/skin.png');

    useLayoutEffect(() => {
        texture.flipY = false;
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;

        scene.traverse((child) => {
            if (child instanceof THREE.Mesh) {
                if (child.material) {
                    const mat = Array.isArray(child.material) ? child.material[0] : child.material;
                    if (mat instanceof THREE.MeshStandardMaterial) {
                        mat.map = texture;
                        mat.needsUpdate = true;
                    }
                }
                child.castShadow = true;
                child.receiveShadow = true;
            }
        });

        // Animation specific scaling logic
        // The merged model uses 'Idle' as the action name for sitting
        const isIdle = animation === 'Idle';
        const baseScale = isIdle ? 1.3 : 1.6;
        scene.scale.setScalar(baseScale);

        // Consistent vertical alignment
        const baseY = isIdle ? -0.8 : -1.2;
        scene.position.set(0, baseY, 0);
    }, [scene, texture, animation]);

    useEffect(() => {
        if (actions) {
            // Handle 'None' state
            if (animation === 'None') {
                Object.values(actions).forEach(action => {
                    if (action) {
                        action.fadeOut(0.3);
                    }
                });
                return;
            }

            // Play requested animation
            const nextAction = actions[animation];
            if (nextAction) {
                // Fade out other active animations
                Object.values(actions).forEach(action => {
                    if (action && action !== nextAction) {
                        action.fadeOut(0.3);
                    }
                });

                nextAction.reset().fadeIn(0.3).play();
                nextAction.setLoop(THREE.LoopRepeat, Infinity);
            }
        }
    }, [animation, actions]);

    return <primitive object={scene} ref={groupRef} />;
};

export default function CustomAvatarViewer({ animation = "None" }: CustomAvatarViewerProps) {
    return (
        <div className="w-full h-full relative pointer-events-none">
            <Canvas
                shadows
                camera={{ position: [0, 0, 5], fov: 40 }}
                gl={{ antialias: true, alpha: true }}
            >
                <ambientLight intensity={1.0} />
                <spotLight
                    position={[10, 10, 10]}
                    angle={0.15}
                    penumbra={1}
                    intensity={2.5}
                    castShadow
                />
                <directionalLight position={[-5, 5, 5]} intensity={1.5} />
                <pointLight position={[0, -2, 4]} intensity={2} color="#ffffff" />

                <Suspense fallback={<Loader />}>
                    <AvatarModel animation={animation} />
                </Suspense>

                <Environment preset="studio" environmentIntensity={0.8} />

                <OrbitControls
                    enablePan={false}
                    enableZoom={false}
                    enableRotate={false}
                    target={[0, 0, 0]}
                />
            </Canvas>
        </div>
    );
}
