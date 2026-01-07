
import React, { useEffect, useRef } from 'react';

const BackgroundParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles: Particle[] = [];
    const mouseParticles: Particle[] = [];
    
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      life: number;
      decay: number;

      constructor(x: number, y: number, isMouse = false) {
        this.x = x;
        this.y = y;
        if (isMouse) {
            this.vx = (Math.random() - 0.5) * 4;
            this.vy = (Math.random() - 0.5) * 4;
            this.size = Math.random() * 3 + 1;
            this.life = 1;
            this.decay = 0.02 + Math.random() * 0.03;
            this.color = `rgba(0, 224, 255, ${Math.random() * 0.5 + 0.5})`; // Primary Cyan
        } else {
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.size = Math.random() * 2;
            this.life = 1;
            this.decay = 0;
            this.color = `rgba(255, 255, 255, ${Math.random() * 0.3})`;
        }
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;

        if (this.decay === 0) {
            // Infinite particles wrap around
            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.globalAlpha = this.life;
        context.fillStyle = this.color;
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fill();
        context.globalAlpha = 1;
      }
    }

    // Init background particles
    for (let i = 0; i < 50; i++) {
        particles.push(new Particle(Math.random() * width, Math.random() * height));
    }

    const handleResize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    };

    const handleMouseMove = (e: MouseEvent) => {
        mouseRef.current = { x: e.clientX, y: e.clientY };
        // Spawn mouse particles
        for(let i=0; i<2; i++) {
            mouseParticles.push(new Particle(e.clientX, e.clientY, true));
        }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
        ctx.clearRect(0, 0, width, height);
        
        // Background particles
        particles.forEach(p => {
            p.update();
            p.draw(ctx);
        });

        // Mouse particles
        for (let i = mouseParticles.length - 1; i >= 0; i--) {
            mouseParticles[i].update();
            mouseParticles[i].draw(ctx);
            if (mouseParticles[i].life <= 0) {
                mouseParticles.splice(i, 1);
            }
        }

        requestAnimationFrame(animate);
    };

    animate();

    return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas 
        ref={canvasRef} 
        className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

export default BackgroundParticles;
