
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Leaf, Headphones } from 'lucide-react';
import { Benefit } from '../types';

const benefits: Benefit[] = [
  {
    id: 1,
    title: "Tecnologia de Ponta",
    description: "Painéis Half-Cell e PERC que garantem maior eficiência mesmo em áreas sombreadas.",
    iconName: "zap"
  },
  {
    id: 2,
    title: "25 Anos de Garantia",
    description: "Segurança total com garantia de performance linear de 25 anos em todos os módulos.",
    iconName: "shield"
  },
  {
    id: 3,
    title: "100% Sustentável",
    description: "Reduza sua pegada de carbono. Uma casa solar retira toneladas de CO2 da atmosfera por ano.",
    iconName: "leaf"
  },
  {
    id: 4,
    title: "Suporte Premium",
    description: "Monitoramento em tempo real via app e equipe técnica disponível 24/7 para você.",
    iconName: "headphones"
  }
];

const IconWrapper = ({ name }: { name: string }) => {
    const className = "w-8 h-8 text-secondary group-hover:text-primary transition-colors";
    const bgClass = "bg-primary group-hover:bg-transparent border border-primary transition-colors";
    
    switch(name) {
        case 'zap': return <Zap className={className} />;
        case 'shield': return <Shield className={className} />;
        case 'leaf': return <Leaf className={className} />;
        case 'headphones': return <Headphones className={className} />;
        default: return null;
    }
};

const Benefits: React.FC = () => {
  return (
    <section id="benefits" className="py-32 bg-[#050810] relative scroll-mt-20">
       {/* Background Image Layer */}
       <div className="absolute inset-0 z-0 opacity-10">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1548613053-220e3a2a6886?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-fixed bg-center mix-blend-luminosity"></div>
       </div>

       {/* Decorative Lines */}
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent z-0"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Por que <span className="text-primary">SolarTech?</span>
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Mais do que painéis, entregamos uma solução completa de engenharia energética para o seu patrimônio.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group bg-surface/80 backdrop-blur-sm p-8 rounded-xl border border-white/5 hover:border-primary/50 transition-all duration-300 relative overflow-hidden shadow-lg"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 duration-500"></div>

              <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center mb-6 group-hover:bg-transparent border border-transparent group-hover:border-primary transition-all duration-300 relative z-10 shadow-[0_0_10px_rgba(0,224,255,0.3)]">
                 <IconWrapper name={benefit.iconName} />
              </div>

              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">{benefit.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
