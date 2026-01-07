import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail } from 'lucide-react';

const ContactCTA: React.FC = () => {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        phone: '',
        cep: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const btn = document.getElementById('submit-btn');
        if(btn) btn.innerHTML = 'Enviado!';
        setTimeout(() => alert("Obrigado! Entraremos em contato em breve."), 500);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormState({...formState, [e.target.name]: e.target.value });
    };

  return (
    <section id="cta" className="py-24 relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-[#020617] z-0">
            {/* Horizon Glow */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary/20 to-transparent opacity-50"></div>
             {/* Rising Sun */}
            <motion.div 
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/20 rounded-t-full blur-[80px]"
            />
            {/* Grid Floor */}
            <div className="absolute bottom-0 w-full h-1/2 bg-[linear-gradient(rgba(0,224,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,224,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px] [transform:perspective(500px)_rotateX(60deg)] origin-bottom opacity-30"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
                
                {/* Left Side: Text */}
                <div className="lg:w-1/2 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
                            Pronto para <br/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent neon-text">
                                Zerar sua Conta?
                            </span>
                        </h2>
                        <p className="text-gray-400 text-lg max-w-lg">
                            Solicite uma análise de viabilidade gratuita. Nossa equipe especializada projetará a solução perfeita para sua residência ou empresa.
                        </p>
                    </motion.div>

                    <motion.div 
                         initial={{ opacity: 0 }}
                         whileInView={{ opacity: 1 }}
                         transition={{ delay: 0.3 }}
                         className="space-y-4"
                    >
                        <div className="flex items-center gap-4 text-gray-300">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <Phone size={20} />
                            </div>
                            <span>0800 123 4567</span>
                        </div>
                         <div className="flex items-center gap-4 text-gray-300">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <Mail size={20} />
                            </div>
                            <span>contato@solartech.com.br</span>
                        </div>
                    </motion.div>
                </div>

                {/* Right Side: Form */}
                <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:w-1/2 w-full"
                >
                    <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>
                        
                        <div className="grid grid-cols-1 gap-6 relative z-10">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Nome Completo</label>
                                <input 
                                    type="text" 
                                    name="name" 
                                    required
                                    value={formState.name} 
                                    onChange={handleChange}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder-gray-600"
                                    placeholder="João da Silva"
                                />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">E-mail</label>
                                <input 
                                    type="email" 
                                    name="email" 
                                    required
                                    value={formState.email} 
                                    onChange={handleChange}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder-gray-600"
                                    placeholder="joao@email.com"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Telefone</label>
                                    <input 
                                        type="tel" 
                                        name="phone" 
                                        required
                                        value={formState.phone} 
                                        onChange={handleChange}
                                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder-gray-600"
                                        placeholder="(11) 99999-9999"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">CEP</label>
                                    <input 
                                        type="text" 
                                        name="cep" 
                                        required
                                        value={formState.cep} 
                                        onChange={handleChange}
                                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder-gray-600"
                                        placeholder="00000-000"
                                    />
                                </div>
                            </div>
                            
                            <button 
                                id="submit-btn"
                                type="submit" 
                                className="w-full bg-primary text-secondary font-bold py-4 rounded-lg mt-4 hover:bg-white transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-[0_0_30px_rgba(0,224,255,0.4)]"
                            >
                                Quero Minha Proposta
                                <Send size={18} />
                            </button>
                            <p className="text-xs text-gray-500 text-center mt-4">
                                Ao enviar, você concorda com nossa Política de Privacidade.
                            </p>
                        </div>
                    </form>
                </motion.div>

            </div>
        </div>
    </section>
  );
};

export default ContactCTA;