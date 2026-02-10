import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-brand-gray overflow-hidden">
      <div className="container mx-auto px-4 mb-10">
        <h2 className="font-display text-4xl font-bold uppercase text-white text-center">
          O que dizem nossos <span className="text-brand-orange">Alunos</span>
        </h2>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="flex overflow-x-auto pb-8 px-4 md:px-0 space-x-6 snap-x snap-mandatory container mx-auto scrollbar-hide">
        {TESTIMONIALS.map((testimonial, idx) => (
          <div 
            key={idx} 
            className="flex-shrink-0 w-80 md:w-96 snap-center glass-card p-8 rounded-xl relative border-t border-white/10"
          >
            <Quote className="absolute top-4 right-4 text-brand-orange/20 w-10 h-10" />
            
            <div className="flex gap-1 mb-4 text-brand-orange">
              {[...Array(testimonial.stars)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>

            <p className="font-body text-gray-300 italic mb-6 leading-relaxed">
              "{testimonial.text}"
            </p>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-gray-700 to-black rounded-full flex items-center justify-center font-display font-bold text-white">
                {testimonial.name.charAt(0)}
              </div>
              <span className="font-display font-bold text-white text-sm uppercase tracking-wide">
                {testimonial.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;