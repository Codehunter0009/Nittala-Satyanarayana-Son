import { useEffect, useRef, useState } from 'react';

export default function MandalaCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    // Fade in
    const timer = setTimeout(() => setOpacity(1), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId: number;
    let angle = 0;
    let innerAngle = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    const drawPetal = (
      x: number,
      y: number,
      radius: number,
      rotation: number,
      color: string,
      isInner: boolean
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.beginPath();
      
      if (isInner) {
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(radius / 2, radius / 2, 0, radius);
        ctx.quadraticCurveTo(-radius / 2, radius / 2, 0, 0);
      } else {
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(radius / 3, radius / 2, radius / 2, radius * 0.8, 0, radius);
        ctx.bezierCurveTo(-radius / 2, radius * 0.8, -radius / 3, radius / 2, 0, 0);
      }
      
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // 3 concentric rings
      const radii = [120, 220, 340];
      const outerColor = 'rgba(201, 130, 10, 0.05)';
      const midColor = 'rgba(201, 130, 10, 0.08)';
      const innerColor = 'rgba(232, 100, 10, 0.15)';

      // Outer
      for (let i = 0; i < 8; i++) {
        drawPetal(cx, cy, radii[2], angle + (i * Math.PI) / 4, outerColor, false);
      }
      
      // Mid
      for (let i = 0; i < 8; i++) {
        drawPetal(cx, cy, radii[1], angle + (i * Math.PI) / 4 + Math.PI / 8, midColor, false);
      }
      
      // Inner
      for (let i = 0; i < 8; i++) {
        drawPetal(cx, cy, radii[0], innerAngle + (i * Math.PI) / 4, innerColor, true);
      }

      angle += 0.003;
      innerAngle -= 0.001;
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
      className="absolute inset-0 w-full h-full pointer-events-none z-0 hero-glow transition-opacity duration-[1800ms]"
      style={{ opacity }}
    />
  );
}
