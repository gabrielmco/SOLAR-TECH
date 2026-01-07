import React from 'react';
import { motion } from 'framer-motion';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Mariana Silva",
    role: "Proprietária Residencial",
    quote: "Reduzi minha conta de R$ 600 para R$ 80 em apenas dois meses. O processo foi incrivelmente rápido e limpo.",
    avatar: "https://picsum.photos/100/100?random=1"
  },
  {
    id: 2,
    name: "Carlos Rodrigues",
    role: "Empresário",
    quote: "O retorno sobre o investimento foi muito melhor do que a poupança. Além disso, a valorização do meu galpão foi imediata.",
    avatar: "https://picsum.photos/100/100?random=2"
  },
  {
    id: 3,
    name: "Fernando Torres",
    role: "Arquiteto",
    quote: "Como arquiteto, prezo pela estética. Os painéis são modernos e se integraram perfeitamente ao design da minha casa.",
    avatar: "https://picsum.photos/100/100?random=3"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-secondary relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
            Resultados <span className="text-accent">Reais</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
                <motion.div
                    key={t.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-primary" />
                        <div>
                            <h4 className="font-bold text-white">{t.name}</h4>
                            <p className="text-xs text-primary uppercase tracking-wide">{t.role}</p>
                        </div>
                    </div>
                    <p className="text-gray-300 italic">"{t.quote}"</p>
                    <div className="mt-4 flex gap-1">
                        {[1,2,3,4,5].map(star => (
                            <span key={star} className="text-accent">★</span>
                        ))}
                    </div>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;