import React, { useState, useEffect } from 'react';
import { Sun } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: "Início", href: "#hero" },
  { label: "Como Funciona", href: "#how-it-works" },
  { label: "Benefícios", href: "#benefits" },
  { label: "Provas", href: "#testimonials" },
  { label: "Contato", href: "#cta" }
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-secondary/80 backdrop-blur-md border-primary/20 py-4' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center space-x-2 group">
          <div className="relative">
            <Sun className="w-8 h-8 text-accent animate-pulse" />
            <div className="absolute inset-0 bg-accent/30 blur-lg rounded-full animate-pulse"></div>
          </div>
          <span className="text-xl font-bold tracking-wider text-white group-hover:text-primary transition-colors">
            SOLAR<span className="text-primary">TECH</span>
          </span>
        </a>

        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-sm font-medium text-gray-300 hover:text-primary transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <a 
          href="#cta"
          className="hidden md:inline-block px-6 py-2 bg-transparent border border-primary text-primary font-semibold rounded hover:bg-primary hover:text-secondary transition-all duration-300 shadow-[0_0_10px_rgba(0,224,255,0.2)] hover:shadow-[0_0_20px_rgba(0,224,255,0.6)]"
        >
          Orçamento
        </a>
      </div>
    </nav>
  );
};

export default Navbar;