import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
// Removi o 'ArrowDown' da importação abaixo pois não é mais usado
import { } from 'lucide-react';

const Hero: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div id="hero" ref={ref} className="relative w-full h-screen overflow-hidden bg-secondary flex items-center justify-center">
      {/* Background Elements */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0"
      >
        {/* Real Image Layer with Overlay */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1F]/90 via-[#0A0F1F]/70 to-[#0A0F1F]"></div>
      </motion.div>

      {/* Decorative Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent/10 rounded-full blur-[80px] pointer-events-none"
      />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block py-1 px-3 border border-primary/50 rounded-full text-primary text-xs tracking-[0.2em] mb-6 uppercase bg-primary/5 backdrop-blur-sm shadow-[0_0_15px_rgba(0,224,255,0.3)]">
            O Futuro da Energia Chegou
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-tight"
        >
          Energia Solar que <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent neon-text">
            Transforma Seu Futuro
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Descubra como gerar energia limpa, eliminar até 95% da sua conta de luz e valorizar seu imóvel com a tecnologia solar mais avançada do mercado.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <a
            href="#how-it-works"
            className="px-8 py-4 bg-primary text-secondary font-bold rounded-lg shadow-[0_0_20px_rgba(0,224,255,0.4)] hover:shadow-[0_0_40px_rgba(0,224,255,0.6)] hover:scale-105 transition-all duration-300"
          >
            Descubra Como
          </a>
          <a
            href="#interactive"
            className="px-8 py-4 bg-transparent border border-gray-600 text-gray-300 font-semibold rounded-lg hover:border-primary hover:text-primary transition-all duration-300 backdrop-blur-sm"
          >
            Simulador Interativo
          </a>
        </motion.div>
      </motion.div>

      {/* A parte do Scroll Indicator foi removida aqui */}
    </div>
  );
};

export default Hero;