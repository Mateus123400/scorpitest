import React from 'react';
import { Target, Award, User } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-20 bg-brand-dark relative">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div className="space-y-8">
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase text-white border-l-4 border-brand-orange pl-6">
              Sobre a <span className="text-brand-orange">Academia</span>
            </h2>
            <p className="font-body text-lg text-gray-400 leading-relaxed text-justify">
              A <strong>Escorpião Gym</strong> não é apenas um local de treino. É um templo de fortalecimento físico e mental. Seguimos as tradições tailandesas, focando na técnica apurada, no respeito ao mestre e aos parceiros de treino.
            </p>
            <p className="font-body text-lg text-gray-400 leading-relaxed text-justify">
              Aqui, não importa se você busca condicionamento físico, defesa pessoal ou competição de alto nível. O que importa é a sua vontade de evoluir a cada gota de suor.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              <div className="glass-card p-4 rounded border-t-2 border-brand-orange text-center">
                <Target className="w-8 h-8 text-brand-orange mx-auto mb-2" />
                <h3 className="font-display font-bold text-white">Foco</h3>
              </div>
              <div className="glass-card p-4 rounded border-t-2 border-brand-orange text-center">
                <Award className="w-8 h-8 text-brand-orange mx-auto mb-2" />
                <h3 className="font-display font-bold text-white">Disciplina</h3>
              </div>
              <div className="glass-card p-4 rounded border-t-2 border-brand-orange text-center">
                <User className="w-8 h-8 text-brand-orange mx-auto mb-2" />
                <h3 className="font-display font-bold text-white">Evolução</h3>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-brand-orange/20 blur-xl rounded-full"></div>
            <img
              src="https://lh3.googleusercontent.com/d/1Xggrmoc2j4VLNIAC5LCNsW_QSuEfozP5"
              alt="Mestre treinando aluno"
              className="relative z-10 rounded-lg border border-white/10 shadow-2xl transition-all duration-500 object-cover h-[500px] w-full"
            />
            <div className="absolute bottom-6 right-6 z-20 bg-brand-orange text-black font-display font-bold px-4 py-2 uppercase text-sm">
              Referência na Região Sul
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;