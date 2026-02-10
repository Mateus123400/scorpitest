import React from 'react';
import FuturisticButton from './ui/FuturisticButton';
import { ChevronDown } from 'lucide-react';
import logo from '../assets/muaytaglogo.jpg';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background with Overlay */}
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 bg-brand-dark">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,85,0,0.05),transparent_70%)]" />

        {/* Floating Particles */}
        {Array.from({ length: 25 }).map((_, i) => {
          const size = Math.random() * 20 + 10;
          const animClass = i % 3 === 0 ? 'animate-float-slow' : i % 3 === 1 ? 'animate-float-medium' : 'animate-float-fast';

          return (
            <div
              key={i}
              className={`absolute rounded-full bg-brand-orange blur-lg ${animClass}`}
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${size}px`,
                height: `${size}px`,
                animationDelay: `${Math.random() * 5}s`,
                opacity: Math.random() * 0.4 + 0.3,
              }}
            />
          );
        })}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="mb-6 inline-block">
          <img
            src={logo}
            alt="Logo Escorpião Gym"
            className="w-32 h-auto mx-auto mb-4 drop-shadow-lg rounded-lg"
          />
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 drop-shadow-2xl">
            ESCORPIÃO
            <span className="block text-brand-orange text-glow mt-2">GYM</span>
          </h1>
        </div>

        <p className="font-body text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 tracking-wide">
          MUAY THAI TRADICIONAL <span className="text-brand-orange">•</span> DISCIPLINA <span className="text-brand-orange">•</span> RESPEITO
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <FuturisticButton variant="primary">
            Agendar Aula Experimental
          </FuturisticButton>
          <FuturisticButton variant="outline">
            Conhecer a Academia
          </FuturisticButton>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gray-500">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;