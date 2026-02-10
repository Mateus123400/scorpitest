import React from 'react';
import { SCHEDULE } from '../constants';
import FuturisticButton from './ui/FuturisticButton';
import { Clock } from 'lucide-react';

const Schedule: React.FC = () => {
  return (
    <section id="horarios" className="py-20 bg-black border-y border-white/5">
      <div className="container mx-auto px-4">
        <h2 className="font-display text-4xl font-bold uppercase text-white text-center mb-12">
          Horários de <span className="text-brand-orange">Treino</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {SCHEDULE.map((slot, index) => (
            <div key={index} className="glass-card p-6 border-l-4 border-l-brand-orange hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-3 mb-2 text-brand-orange">
                <Clock size={20} />
                <span className="font-display text-2xl font-bold">{slot.time}</span>
              </div>
              <p className="font-body text-white font-bold text-lg mb-1">{slot.days}</p>
              <p className="font-body text-gray-500 text-sm">{slot.type}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <FuturisticButton>
            Garantir Minha Vaga
          </FuturisticButton>
        </div>
      </div>
    </section>
  );
};

export default Schedule;