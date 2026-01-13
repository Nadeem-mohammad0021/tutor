'use client';

import { useEffect, useRef } from 'react';

interface AudioVisualizerProps {
    isActive: boolean;
    color?: string;
}

const AudioVisualizer = ({ isActive, color = '#eebd2b' }: AudioVisualizerProps) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (!isActive || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationId: number;
        const bars = 30; // Number of bars
        const barWidth = canvas.width / bars;

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let i = 0; i < bars; i++) {
                // Generate random height for active state, flat for inactive
                const height = isActive
                    ? Math.random() * (canvas.height * 0.8) + (canvas.height * 0.2)
                    : 5;

                const x = i * barWidth;
                const y = (canvas.height - height) / 2;

                // Create gradient
                const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
                gradient.addColorStop(0, `${color}00`); // Transparent
                gradient.addColorStop(0.5, color);       // Solid color
                gradient.addColorStop(1, `${color}00`);  // Transparent

                ctx.fillStyle = gradient;

                // Draw rounded bar
                ctx.beginPath();
                ctx.roundRect(x + 2, y, barWidth - 4, height, 5);
                ctx.fill();
            }

            animationId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(animationId);
        };
    }, [isActive, color]);

    return (
        <canvas
            ref={canvasRef}
            width={300}
            height={80}
            className={`w-full h-20 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-30'}`}
        />
    );
};

export default AudioVisualizer;
