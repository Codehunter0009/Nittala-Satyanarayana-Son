import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  r: number;
  baseOpacity: number;
  speedY: number;
  drift: number;
  phase: number;
}

export default function IncenseParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId: number;
    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = Array.from({ length: 120 }, () => createParticle(true));
    };

    const createParticle = (isInit = false): Particle => {
      const isLower = Math.random() < 0.6;
      return {
        x: Math.random() * canvas.width,
        y: isInit ? Math.random() * canvas.height : canvas.height + Math.random() * 100,
        r: Math.random() * 2.4 + 0.6,
        baseOpacity: Math.random() * 0.45 + 0.05,
        speedY: -(Math.random() * 0.22 + 0.06),
        drift: Math.random() * 2 - 1,
        phase: Math.random() * Math.PI * 2,
      };
    };

    window.addEventListener('resize', resize);
    resize();

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += Math.sin(p.phase) * 0.4;
        p.phase += 0.008;

        if (p.y < 0) {
          Object.assign(p, createParticle());
        }

        const opacity = p.baseOpacity * (0.6 + 0.4 * Math.sin(p.phase));
        
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
        gradient.addColorStop(0, `rgba(245, 200, 100, ${opacity})`);
        gradient.addColorStop(1, 'transparent');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
        ctx.fill();
      });

      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
    />
  );
}
