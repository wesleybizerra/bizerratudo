import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  type: 'dot' | 'line' | 'glow' | 'orb';
}

export const CinematicBackground = ({
  intensity = 'medium',
  className = '',
  children,
}: {
  intensity?: 'low' | 'medium' | 'high';
  className?: string;
  children?: React.ReactNode;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const prefersReducedMotion = useReducedMotion();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  const particleCount = {
    low: isMobile ? 20 : 40,
    medium: isMobile ? 40 : 80,
    high: isMobile ? 60 : 120,
  }[intensity];

  const colors = [
    'rgba(37, 99, 235, ',    // Blue
    'rgba(34, 211, 238, ',   // Cyan
    'rgba(139, 92, 246, ',   // Violet
    'rgba(124, 58, 237, ',   // Purple
    'rgba(16, 185, 129, ',   // Emerald
  ];

  // Use refs for animation loop to avoid triggering re-renders on every frame
  const particlesRef = useRef<Particle[]>([]);
  const dimensionsRef = useRef(dimensions);
  const lastUpdateRef = useRef<number>(0);
  const prefersReducedMotionRef = useRef(prefersReducedMotion);
  const intensityRef = useRef(intensity);
  const particleCountRef = useRef(particleCount);
  const colorsRef = useRef(colors);
  const initializedRef = useRef(false);

  // Keep refs in sync with state/props
  useEffect(() => {
    dimensionsRef.current = dimensions;
  }, [dimensions]);

  useEffect(() => {
    prefersReducedMotionRef.current = prefersReducedMotion;
  }, [prefersReducedMotion]);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    particleCountRef.current = particleCount;
  }, [particleCount]);

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setDimensions({ width: rect.width, height: rect.height });
          if (canvasRef.current) {
            canvasRef.current.width = rect.width * window.devicePixelRatio;
            canvasRef.current.height = rect.height * window.devicePixelRatio;
            canvasRef.current.style.width = `${rect.width}px`;
            canvasRef.current.style.height = `${rect.height}px`;
          }
        }
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Initialize particles once
  useEffect(() => {
    if (initializedRef.current) return;
    if (dimensions.width === 0 || dimensions.height === 0) return;

    const newParticles: Particle[] = Array.from({ length: particleCountRef.current }, () => ({
      x: Math.random() * dimensions.width,
      y: Math.random() * dimensions.height,
      size: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.5 + 0.1,
      color: colorsRef.current[Math.floor(Math.random() * colorsRef.current.length)],
      type: Math.random() > 0.7 ? 'glow' : Math.random() > 0.5 ? 'orb' : 'dot',
    }));
    particlesRef.current = newParticles;
    initializedRef.current = true;
  }, [dimensions]);

  // Animation loop - completely independent of React render cycle
  // Uses refs for all values, NEVER calls setState
  useEffect(() => {
    let animationFrameId: number;

    const animate = () => {
      // Check reduced motion from ref (no dependency on React render)
      if (prefersReducedMotionRef.current) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }

      const now = performance.now();
      // Throttle to ~30fps (every ~33ms)
      if (now - lastUpdateRef.current < 33) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }
      lastUpdateRef.current = now;

      const currentDimensions = dimensionsRef.current;
      if (currentDimensions.width === 0 || currentDimensions.height === 0) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }

      // Update particles in ref only - NO setState
      const newParticles = particlesRef.current.map((particle) => {
        let newX = particle.x + particle.speedX;
        let newY = particle.y + particle.speedY;

        // Wrap around edges using current dimensions from ref
        if (newX < 0) newX = currentDimensions.width;
        if (newX > currentDimensions.width) newX = 0;
        if (newY < 0) newY = currentDimensions.height;
        if (newY > currentDimensions.height) newY = 0;

        return { ...particle, x: newX, y: newY };
      });

      particlesRef.current = newParticles;

      // Draw directly to canvas - NO setParticles call
      drawParticles(newParticles);

      animationFrameId = requestAnimationFrame(animate);
    };

    const drawParticles = (particles: Particle[]) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio;
      const currentIntensity = intensityRef.current;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw static background gradient
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height)
      );
      gradient.addColorStop(0, 'rgba(5, 8, 22, 1)');
      gradient.addColorStop(0.3, 'rgba(15, 23, 42, 0.95)');
      gradient.addColorStop(0.6, 'rgba(30, 41, 59, 0.9)');
      gradient.addColorStop(1, 'rgba(5, 8, 22, 1)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw subtle grid lines
      if (currentIntensity !== 'low') {
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.03)';
        ctx.lineWidth = 1;
        const gridSize = 80 * dpr;
        for (let x = 0; x < canvas.width; x += gridSize) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, canvas.height);
          ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += gridSize) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }
      }

      // Draw animated particles
      particles.forEach((particle) => {
        const size = particle.size * dpr;
        const x = particle.x * dpr;
        const y = particle.y * dpr;
        const opacity = particle.opacity;

        ctx.save();
        ctx.globalAlpha = opacity;

        if (particle.type === 'glow') {
          const glowGradient = ctx.createRadialGradient(x, y, 0, x, y, size * 4);
          glowGradient.addColorStop(0, particle.color + '0.4)');
          glowGradient.addColorStop(0.5, particle.color + '0.15)');
          glowGradient.addColorStop(1, particle.color + '0)');
          ctx.fillStyle = glowGradient;
          ctx.beginPath();
          ctx.arc(x, y, size * 4, 0, Math.PI * 2);
          ctx.fill();
        } else if (particle.type === 'orb') {
          const orbGradient = ctx.createRadialGradient(x, y, 0, x, y, size * 2);
          orbGradient.addColorStop(0, particle.color + '0.6)');
          orbGradient.addColorStop(1, particle.color + '0)');
          ctx.fillStyle = orbGradient;
          ctx.beginPath();
          ctx.arc(x, y, size * 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = particle.color + `${Math.round(opacity * 255).toString(16).padStart(2, '0')})`;
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      });
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, []); // Empty deps - runs once on mount, uses refs for all dynamic values

  return (
    <div
      ref={containerRef}
      className={`relative min-h-screen ${className}`}
      style={{ position: 'relative', zIndex: 0, isolation: 'isolate' }}
    >
      {/* Base gradient background - ensures coverage even before canvas loads */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(5,8,22,1) 0%, rgba(15,23,42,0.95) 30%, rgba(30,41,59,0.9) 60%, rgba(5,8,22,1) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Grid pattern overlay */}
      {intensity !== 'low' && (
        <div
          className="absolute inset-0 -z-10 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(37, 99, 235, 0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(37, 99, 235, 0.03) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
          aria-hidden="true"
        />
      )}

      {/* Animated Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none -z-10"
        style={{ zIndex: -1 }}
        aria-hidden="true"
      />

      {/* Content Layer - Always above background */}
      {children && (
        <div className="relative z-10 min-h-[100%]" style={{ position: 'relative', zIndex: 1, isolation: 'isolate' }}>
          {children}
        </div>
      )}
    </div>
  );
};

export default CinematicBackground;