import React, { useEffect, useRef } from 'react';

const ConstellationEffect: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let points: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
        const width = window.innerWidth;
        const height = window.innerHeight;

        // Configuration
        const POINT_COUNT = 60; // Number of nodes
        const CONNECTION_DISTANCE = 150; // Max distance to draw line
        const MOUSE_DISTANCE = 200; // Interaction radius

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const initPoints = () => {
            points = [];
            for (let i = 0; i < POINT_COUNT; i++) {
                points.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.5, // Slow drift velocity X
                    vy: (Math.random() - 0.5) * 0.5, // Slow drift velocity Y
                    size: Math.random() * 2 + 1, // Star size
                });
            }
        };

        const draw = () => {
            if (!ctx || !canvas) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const accentRgb = getComputedStyle(document.documentElement).getPropertyValue('--neon-accent-rgb').trim() || '0, 255, 213';
            const secondaryRgb = getComputedStyle(document.documentElement).getPropertyValue('--neon-secondary-rgb').trim() || '255, 215, 0';

            // Update and Draw Points
            points.forEach((point, i) => {
                // Move
                point.x += point.vx;
                point.y += point.vy;

                // Bounce off edges
                if (point.x < 0 || point.x > canvas.width) point.vx *= -1;
                if (point.y < 0 || point.y > canvas.height) point.vy *= -1;

                // Draw Point (Star)
                ctx.beginPath();
                ctx.arc(point.x, point.y, point.size, 0, Math.PI * 2);
                ctx.fillStyle = i % 2 === 0 ? `rgba(${accentRgb}, ${opacity})` : `rgba(${secondaryRgb}, ${opacity})`;
                ctx.fill();

                // Draw Connections
                for (let j = i + 1; j < points.length; j++) {
                    const other = points[j];
                    const dist = Math.hypot(point.x - other.x, point.y - other.y);

                    if (dist < CONNECTION_DISTANCE) {
                        ctx.beginPath();
                        ctx.moveTo(point.x, point.y);
                        ctx.lineTo(other.x, other.y);
                        // Opacity based on distance (closer = clearer)
                        const lineOpacity = (1 - dist / CONNECTION_DISTANCE) * 0.3 * opacity;
                        ctx.strokeStyle = `rgba(${i % 3 === 0 ? secondaryRgb : accentRgb}, ${lineOpacity})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            });

            animationFrameId = requestAnimationFrame(draw);
        };

        // Initialize
        resize();
        initPoints();
        draw();

        window.addEventListener('resize', () => {
            resize();
            initPoints();
        });

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, [opacity]);

    return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ opacity }} />;
};

export default ConstellationEffect;
