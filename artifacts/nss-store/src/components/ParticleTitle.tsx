import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  currentX: number;
  currentY: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  phase: number;
}

export default function ParticleTitle() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    let rafId: number;
    let particles: Particle[] = [];
    
    const SPRING = 0.05;
    const FRICTION = 0.82;
    const REPEL_RADIUS = 90;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const initParticles = () => {
      const width = canvas.clientWidth;
      const height = 260;
      canvas.width = width;
      canvas.height = height;

      // Draw text to offscreen canvas
      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const oCtx = offscreen.getContext('2d');
      if (!oCtx) return;

      const isMobile = window.innerWidth < 768;
      const fontSize1 = isMobile ? 32 : 56;
      const fontSize2 = isMobile ? 30 : 52;

      oCtx.fillStyle = '#fff';
      oCtx.textAlign = 'center';
      oCtx.textBaseline = 'middle';
      
      // Ensure fonts are loaded or fallback to serif
      oCtx.font = `italic ${fontSize1}px Cinzel, serif`;
      oCtx.fillText("Nittala Satyanarayana", width / 2, height * 0.35);
      
      oCtx.font = `italic ${fontSize2}px Cinzel, serif`;
      oCtx.fillText("& Son", width / 2, height * 0.65);

      const imageData = oCtx.getImageData(0, 0, width, height).data;
      particles = [];

      // Sample pixels
      const step = isMobile ? 3 : 4;
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const i = (y * width + x) * 4;
          if (imageData[i + 3] > 128) {
            const randomYOffset = (Math.random() > 0.5 ? 1 : -1) * (100 + Math.random() * 100);
            particles.push({
              x, y,
              originX: x,
              originY: y,
              currentX: x + (Math.random() - 0.5) * 50,
              currentY: y + randomYOffset,
              vx: 0, vy: 0,
              size: Math.random() * 1.5 + 1,
              opacity: Math.random() * 0.3 + 0.7,
              phase: Math.random() * Math.PI * 2
            });
          }
        }
      }
    };

    const resize = () => {
      initParticles();
    };

    window.addEventListener('resize', resize);
    // Add small delay to ensure fonts are loaded
    setTimeout(initParticles, 500);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      particles.forEach(p => {
        // Spring
        p.vx += (p.originX - p.currentX) * SPRING;
        p.vy += (p.originY - p.currentY) * SPRING;
        
        // Friction
        p.vx *= FRICTION;
        p.vy *= FRICTION;

        // Repel
        const dx = mx - p.currentX;
        const dy = my - p.currentY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        let isHovered = false;
        if (dist < REPEL_RADIUS) {
          isHovered = true;
          const force = (1 - dist / REPEL_RADIUS) * 2;
          p.vx -= (dx / dist) * force;
          p.vy -= (dy / dist) * force;
        }

        // Settled drift
        p.currentX += Math.sin(p.phase) * 0.3;
        p.currentY += Math.cos(p.phase) * 0.2;
        p.phase += 0.05;

        // Update
        p.currentX += p.vx;
        p.currentY += p.vy;

        // Draw
        ctx.beginPath();
        ctx.arc(p.currentX, p.currentY, p.size, 0, Math.PI * 2);
        
        if (isHovered) {
          ctx.fillStyle = '#E8640A';
          ctx.shadowColor = 'rgba(232,100,10,0.6)';
          ctx.shadowBlur = 10;
        } else {
          ctx.fillStyle = `rgba(245, 215, 142, ${p.opacity})`;
          ctx.shadowBlur = 0;
        }
        
        ctx.fill();
      });

      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[260px] block"
    />
  );
}
