'use client';

import { Suspense, useState, useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, useGLTF } from '@react-three/drei';
import { Vector3, Group } from 'three';

interface RobotAvatar3DProps {
  modelPath?: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  isSpeaking?: boolean;
  expression?: 'neutral' | 'happy' | 'surprised' | 'thinking';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

// Animated Robot Model Component
const AnimatedRobotModel = ({ modelPath, isSpeaking, expression }: { 
  modelPath: string; 
  isSpeaking: boolean; 
  expression: string; 
}) => {
  const groupRef = useRef<Group>(null);
  const { scene } = useGLTF(modelPath);
  
  useEffect(() => {
    if (!groupRef.current) return;
    
    let animationFrameId: number;
    
    const animate = () => {
      if (isSpeaking && groupRef.current) {
        const time = Date.now() * 0.005;
        groupRef.current.position.y = Math.sin(time) * 0.1;
      } else if (groupRef.current) {
        groupRef.current.position.y = 0;
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isSpeaking]);
  
  return (
    <group ref={groupRef}>
      <primitive 
        object={scene} 
        // Apply expression animations if available in the model
        // This would depend on the specific model's animation capabilities
      />
    </group>
  );
};

const RobotAvatar3D = ({
  modelPath = '/models/Meshy_AI_Meshy_Merged_Animations.glb',
  position = [0, 0, 0],
  rotation = [0, Math.PI, 0],
  scale = 1,
  isSpeaking = false,
  expression = 'neutral',
  size = 'md'
}: RobotAvatar3DProps) => {
  const [modelLoaded, setModelLoaded] = useState(false);
  
  // Define scale factors for different sizes
  const sizeScales = {
    sm: 0.8,
    md: 1,
    lg: 1.2,
    xl: 1.5
  };
  
  // Determine the actual scale based on size prop
  const actualScale = sizeScales[size] * scale;

  return (
    <div className="w-full h-64 md:h-80 relative">
      <Canvas
        camera={{ position: [0, 1.5, 5], fov: 50 }}
        className="rounded-2xl bg-gradient-to-b from-blue-50/80 via-white/50 to-white/0 dark:from-blue-900/10 dark:via-transparent dark:to-transparent"
      >
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Suspense fallback={null}>
          <AnimatedRobotModel 
            modelPath={modelPath} 
            isSpeaking={isSpeaking} 
            expression={expression} 
          />
          <Environment preset="city" />
          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 4}
          />
        </Suspense>
      </Canvas>
      
      {/* Status indicator */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 dark:bg-surface-dark/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 shadow-sm">
        <div className={`w-3 h-3 rounded-full ${isSpeaking ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
        <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
          {isSpeaking ? 'Listening...' : 'Online'}
        </span>
      </div>
    </div>
  );
};

export default RobotAvatar3D;
