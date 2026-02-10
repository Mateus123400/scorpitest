import React from 'react';
import { Instagram } from 'lucide-react';
import { INSTAGRAM_LINK } from '../constants';
import FuturisticButton from './ui/FuturisticButton';

const InstagramSection: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-brand-orange/10 to-transparent border-y border-brand-orange/20">
      <div className="container mx-auto px-4 text-center">
        <div className="inline-block p-4 rounded-full bg-brand-orange/10 mb-6 animate-bounce">
          <Instagram size={40} className="text-brand-orange" />
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
          Siga o Escorpião
        </h2>
        <p className="font-body text-gray-400 mb-8 max-w-lg mx-auto">
          Acompanhe os treinos diários, dicas de técnica e a rotina dos nossos lutadores no Instagram.
        </p>
        <FuturisticButton onClick={() => window.open(INSTAGRAM_LINK, '_blank')} variant="outline">
          @escorpiaogymmuaythai
        </FuturisticButton>
      </div>
    </section>
  );
};

export default InstagramSection;