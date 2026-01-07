
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sun, Cpu, TrendingUp } from 'lucide-react';
import { Step } from '../types';

const steps: Step[] = [
  {
    id: 1,
    title: "Captação Inteligente",
    description: "Nossas placas monocristalinas de alta performance captam a irradiação solar, mesmo em dias nublados, convertendo fótons em elétrons.",
    iconName: "sun"
  },
  {
    id: 2,
    title: "Conversão Eficiente",
    description: "O inversor solar transforma a corrente contínua (CC) das placas em corrente alternada (CA), pronta para alimentar seus eletrodomésticos.",
    iconName: "cpu"
  },
  {
    id: 3,
    title: "Economia Real",
    description: "A energia excedente é injetada na rede e gera créditos. Você paga apenas a taxa mínima e economiza até 95% na conta.",
    iconName: "trending-up"
  }
];

const FeatureIcon = ({ name }: { name: string }) => {
  if (name === 'sun') return <Sun className="w-12 h-12 text-accent" />;
  if (name === 'cpu') return <Cpu className="w-12 h-12 text-primary" />;
  return <TrendingUp className="w-12 h-12 text-green-400" />;
};

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="relative py-32 bg-[#0A0F1F] overflow-hidden scroll-mt-20">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,224,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,224,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
            <div className="text-center mb-24">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">
                    Como <span className="text-primary">Funciona</span>
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg">Tecnologia complexa, simplificada para você. Três passos para a sua independência energética.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {steps.map((step, index) => (
                    <StepCard key={step.id} step={step} index={index} />
                ))}
            </div>
        </div>
    </section>
  );
};

interface StepCardProps {
    step: Step;
    index: number;
}

const StepCard: React.FC<StepCardProps> = ({ step, index }) => {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="bg-secondary/50 border border-white/5 p-8 rounded-2xl hover:border-primary/40 transition-colors group relative overflow-hidden backdrop-blur-sm"
        >
             {/* Hover Glow */}
             <div className="absolute -inset-1 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 blur transition-opacity duration-500" />
            
            <div className="relative z-10">
                <div className="mb-6 p-4 bg-white/5 rounded-full w-fit group-hover:bg-white/10 transition-colors shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                    <FeatureIcon name={step.iconName} />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
                
                <div className="mt-8 flex items-center text-sm text-primary font-mono opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                    <span>PASSO 0{step.id}</span>
                    <div className="h-px bg-primary w-8 ml-2"></div>
                </div>
            </div>
        </motion.div>
    );
};

export default HowItWorks;
