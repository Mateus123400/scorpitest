import React from 'react';
import { CLASSES_STEPS, LEVELS } from '../constants';

const Classes: React.FC = () => {
  return (
    <section id="aulas" className="py-24 bg-brand-gray relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase text-white mb-4">
            Como Funcionam as <span className="text-brand-orange">Aulas</span>
          </h2>
          <p className="font-body text-gray-400 max-w-2xl mx-auto">
            Metodologia testada e aprovada. Do aquecimento ao combate real.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {LEVELS.map((level, idx) => (
              <span key={idx} className={`px-4 py-1 rounded text-xs font-bold uppercase tracking-wider text-black ${level.color}`}>
                {level.label}
              </span>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {CLASSES_STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-b from-brand-orange to-transparent opacity-30 group-hover:opacity-100 transition duration-500 rounded-lg blur"></div>
                <div className="relative glass-card h-full p-8 rounded-lg flex flex-col items-center text-center">

                  {/* Step Number Badge */}
                  <div className="absolute -top-4 bg-brand-dark border border-brand-orange text-brand-orange w-10 h-10 flex items-center justify-center font-display font-bold text-xl rounded-full">
                    {index + 1}
                  </div>

                  <div className="mb-6 p-4 rounded-full bg-brand-orange/10 text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
                    <Icon size={40} strokeWidth={1.5} />
                  </div>

                  <h3 className="font-display text-xl font-bold text-white mb-3 uppercase tracking-wide">
                    {step.title}
                  </h3>

                  <p className="font-body text-gray-400 text-sm leading-relaxed mb-6">
                    {step.description}
                  </p>


                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Classes;