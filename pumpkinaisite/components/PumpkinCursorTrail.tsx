import React from 'react';
import { useState, useEffect, useRef, useCallback } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  duration: number;
  size: number;
}

const PumpkinCursorTrail: React.FC = () => {
    const [particles, setParticles] = useState<Particle[]>([]);
    const particleIdCounter = useRef(0);
    const lastSpawnTime = useRef(0);
    const SPAWN_INTERVAL = 100; // ms

    const handleMouseMove = useCallback((e: MouseEvent) => {
        const now = Date.now();
        if (now - lastSpawnTime.current < SPAWN_INTERVAL) {
            return;
        }
        lastSpawnTime.current = now;

        const newParticle: Particle = {
            id: particleIdCounter.current++,
            x: e.clientX,
            y: e.clientY,
            duration: Math.random() * 0.8 + 0.7, // 0.7s to 1.5s
            size: Math.random() * 10 + 12, // 12px to 22px
        };

        setParticles(prevParticles => [...prevParticles, newParticle]);
    }, []);

    const handleAnimationEnd = (id: number) => {
        setParticles(prevParticles => prevParticles.filter(p => p.id !== id));
    };

    useEffect(() => {
        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, [handleMouseMove]);

    return (
        <div className="fixed inset-0 pointer-events-none z-50" aria-hidden="true">
            {particles.map((particle) => (
                <span
                    key={particle.id}
                    className="pumpkin-trail-particle"
                    onAnimationEnd={() => handleAnimationEnd(particle.id)}
                    style={{
                        left: particle.x,
                        top: particle.y,
                        fontSize: `${particle.size}px`,
                        animationDuration: `${particle.duration}s`,
                    }}
                >
                    🎃
                </span>
            ))}
        </div>
    );
};

export default PumpkinCursorTrail;
