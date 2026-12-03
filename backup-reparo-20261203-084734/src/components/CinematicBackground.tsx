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
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Particle[]>([]);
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

  // Initialize particles
  useEffect(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return;
    const newParticles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * dimensions.width,
      y: Math.random() * dimensions.height,
      size: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.5 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
      type: Math.random() > 0.7 ? 'glow' : Math.random() > 0.5 ? 'orb' : 'dot',
    }));
    setParticles(newParticles);
  }, [dimensions, particleCount, intensity]);

  // Animation loop - only runs when reduced motion is disabled
  useEffect(() => {
    if (prefersReducedMotion) return;

    let animationFrameId: number;

    const animate = () => {
      setParticles((prevParticles) =>
        prevParticles.map((particle) => {
          let newX = particle.x + particle.speedX;
          let newY = particle.y + particle.speedY;

          // Wrap around edges
          if (newX < 0) newX = dimensions.width;
          if (newX > dimensions.width) newX = 0;
          if (newY < 0) newY = dimensions.height;
          if (newY > dimensions.height) newY = 0;

          return { ...particle, x: newX, y: newY };
        })
      );

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [particles, prefersReducedMotion, dimensions.width, dimensions.height]);

  // Render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio;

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
    if (intensity !== 'low') {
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
  }, [dimensions, particleCount, intensity, particles]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!prefersReducedMotion && !isMobile && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  const handleMouseLeave = () => {
    setMousePos({ x: -1000, y: -1000 });
  };

  return (
    <div
      ref={containerRef}
      className={`relative min-h-screen ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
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