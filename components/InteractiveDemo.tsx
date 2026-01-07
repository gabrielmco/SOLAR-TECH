
import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const InteractiveDemo: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [sunPosition, setSunPosition] = useState(0.5); // 0 = sunrise, 0.5 = noon, 1 = sunset
  const [powerOutput, setPowerOutput] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: { x: number; y: number; speed: number; life: number; vx: number }[] = [];

    const render = () => {
      // Resize canvas
      if (containerRef.current) {
        canvas.width = containerRef.current.clientWidth;
        canvas.height = 500;
      }

      const w = canvas.width;
      const h = canvas.height;
      const centerX = w / 2;
      const groundY = h - 60;

      // Clear
      ctx.clearRect(0, 0, w, h);

      // Sky Gradient
      const skyGradient = ctx.createLinearGradient(0, 0, 0, h);
      
      if (sunPosition < 0.2 || sunPosition > 0.8) {
        // Night/Dawn/Dusk
        skyGradient.addColorStop(0, '#020617');
        skyGradient.addColorStop(1, '#1e293b');
      } else {
        // Day
        skyGradient.addColorStop(0, '#0ea5e9');
        skyGradient.addColorStop(1, '#bae6fd');
      }
      ctx.fillStyle = skyGradient;
      ctx.fillRect(0, 0, w, h);

      // Stars (visible at night)
      if (sunPosition < 0.2 || sunPosition > 0.8) {
          ctx.fillStyle = '#FFF';
          for(let i=0; i<20; i++) {
              ctx.globalAlpha = Math.random() * 0.5;
              ctx.beginPath();
              ctx.arc(Math.random() * w, Math.random() * h * 0.6, Math.random() * 1.5, 0, Math.PI * 2);
              ctx.fill();
          }
          ctx.globalAlpha = 1;
      }

      // Sun
      const sunAngle = Math.PI + (sunPosition * Math.PI); // Arc from PI to 2PI
      const sunRadius = Math.min(w, h) * 0.8; // Distance from center bottom
      const sunX = centerX + Math.cos(sunAngle) * sunRadius;
      const sunY = h + Math.sin(sunAngle) * sunRadius;

      ctx.beginPath();
      ctx.arc(sunX, sunY, 50, 0, Math.PI * 2);
      const sunGradient = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 50);
      sunGradient.addColorStop(0, '#FFF');
      sunGradient.addColorStop(0.2, '#FDB813');
      sunGradient.addColorStop(1, 'rgba(253, 184, 19, 0)');
      ctx.fillStyle = sunGradient;
      ctx.shadowColor = '#FDB813';
      ctx.shadowBlur = 60;
      ctx.fill();
      ctx.shadowBlur = 0; // Reset shadow

      // Rolling Hills Background
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.bezierCurveTo(w * 0.3, groundY - 50, w * 0.7, groundY + 20, w, groundY - 20);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.fillStyle = '#111827';
      ctx.fill();

      // Modern House Design
      const houseWidth = 220;
      const houseHeight = 140;
      const houseX = centerX - houseWidth / 2;
      const houseY = groundY - houseHeight;

      // Main Block
      ctx.fillStyle = '#1f2937'; // slate-800
      ctx.fillRect(houseX, houseY + 40, houseWidth, houseHeight - 40);
      
      // Modern Slanted Roof
      ctx.beginPath();
      ctx.moveTo(houseX - 20, houseY + 40);
      ctx.lineTo(houseX + houseWidth + 10, houseY + 10); // Slant down right
      ctx.lineTo(houseX + houseWidth + 10, houseY + 45); 
      ctx.lineTo(houseX - 20, houseY + 45); 
      ctx.fillStyle = '#374151'; // slate-700
      ctx.fill();

      // Window
      ctx.fillStyle = sunPosition > 0.25 && sunPosition < 0.75 ? '#94a3b8' : '#fbbf24'; // Light up at night
      ctx.globalAlpha = sunPosition > 0.25 && sunPosition < 0.75 ? 0.3 : 0.8;
      ctx.fillRect(houseX + 30, houseY + 60, 60, 40);
      ctx.globalAlpha = 1;

      // Door
      ctx.fillStyle = '#111827';
      ctx.fillRect(houseX + 140, houseY + 60, 40, 80);


      // SOLAR PANELS (On the slanted roof)
      // Perspective transform simulated
      const panelStart = { x: houseX - 10, y: houseY + 35 };
      const panelEnd = { x: houseX + houseWidth, y: houseY + 8 };
      
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(panelStart.x, panelStart.y);
      ctx.lineTo(panelEnd.x, panelEnd.y);
      ctx.lineTo(panelEnd.x + 5, panelEnd.y - 10); // thickness
      ctx.lineTo(panelStart.x - 5, panelStart.y - 10);
      ctx.closePath();
      
      // Panel Gradient
      const panelGrad = ctx.createLinearGradient(panelStart.x, panelStart.y, panelEnd.x, panelEnd.y);
      panelGrad.addColorStop(0, '#1e3a8a'); // blue-900
      panelGrad.addColorStop(0.5, '#2563eb'); // blue-600
      panelGrad.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = panelGrad;
      ctx.fill();
      
      // Grid lines on panel
      ctx.strokeStyle = 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 1;
      const segments = 8;
      const dx = (panelEnd.x - panelStart.x) / segments;
      const dy = (panelEnd.y - panelStart.y) / segments;
      
      ctx.beginPath();
      for(let i=1; i<segments; i++) {
        ctx.moveTo(panelStart.x + dx*i, panelStart.y + dy*i);
        ctx.lineTo(panelStart.x + dx*i - 5, panelStart.y + dy*i - 10);
      }
      ctx.stroke();
      
      // Glow if producing energy
      if (powerOutput > 10) {
          ctx.shadowColor = '#00E0FF';
          ctx.shadowBlur = 20;
          ctx.strokeStyle = '#00E0FF';
          ctx.stroke();
          ctx.shadowBlur = 0;
      }
      ctx.restore();


      // Logic
      const distFromNoon = Math.abs(0.5 - sunPosition);
      const rawEfficiency = Math.max(0, 1 - (distFromNoon * 2.2)); 
      const efficiency = Math.min(1, Math.max(0, rawEfficiency));
      setPowerOutput(Math.round(efficiency * 100));

      // Particles (Energy Flow)
      // Spawn particles from panel to house
      if (Math.random() < efficiency * 0.8) {
        particles.push({
          x: houseX + Math.random() * houseWidth, // Random spot on roof width
          y: houseY + 20,
          speed: 1 + Math.random() * 2,
          life: 1,
          vx: (Math.random() - 0.5) * 0.5
        });
      }

      // Draw particles
      ctx.fillStyle = '#00E0FF';
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.y += p.speed; // Move down into house
        p.x += p.vx;
        p.life -= 0.02;

        ctx.globalAlpha = p.life;
        ctx.beginPath();
        // Sparkle shape
        ctx.arc(p.x, p.y, 2, 0, Math.PI*2);
        ctx.fill();
        ctx.globalAlpha = 1;

        if (p.life <= 0 || p.y > groundY) {
            particles.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [sunPosition, powerOutput]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSunPosition(parseFloat(e.target.value));
  };

  return (
    <section id="interactive" className="py-32 bg-secondary relative border-y border-white/5 scroll-mt-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          <div className="w-full md:w-1/3 z-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Controle o Sol</h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Arraste o slider para simular o movimento solar. Veja como nossos painéis <span className="text-primary font-semibold">Smart-PERC™</span> captam energia desde o amanhecer até o pôr do sol com eficiência superior.
              </p>

              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-300 mb-2">Posição Solar</label>
                <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.005" 
                  value={sunPosition} 
                  onChange={handleSliderChange}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary hover:accent-accent transition-all"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2 font-mono uppercase tracking-wide">
                  <span>Nascer</span>
                  <span>Meio-dia</span>
                  <span>Pôr do sol</span>
                </div>
              </div>

              <div className="bg-surface/50 backdrop-blur-md p-6 rounded-xl border border-primary/20 neon-box">
                <div className="text-sm text-gray-400 mb-1 flex justify-between">
                    <span>Produção Atual</span>
                    <span className="text-primary animate-pulse">● Live</span>
                </div>
                <div className="text-5xl font-mono font-bold text-white flex items-baseline gap-2">
                  {powerOutput}<span className="text-2xl text-primary">%</span>
                </div>
                <div className="w-full bg-gray-800 h-2 mt-4 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300 shadow-[0_0_10px_rgba(0,224,255,0.5)]" 
                    style={{ width: `${powerOutput}%` }}
                  ></div>
                </div>
              </div>
            </motion.div>
          </div>

          <div ref={containerRef} className="w-full md:w-2/3 h-[500px] bg-black rounded-3xl overflow-hidden border border-white/10 relative shadow-[0_0_50px_rgba(0,0,0,0.5)]">
             <canvas ref={canvasRef} className="w-full h-full block" />
             <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg text-xs font-mono text-primary border border-primary/20">
               SIMULAÇÃO EM TEMPO REAL
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default InteractiveDemo;
