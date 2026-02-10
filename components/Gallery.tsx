import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    "https://lh3.googleusercontent.com/d/1NxELEoDrpbyF_0v2agwB6_nSW6Tbs-fC",
    "https://lh3.googleusercontent.com/d/1-f6p_D6UNStW-S6tCwFR98WHPIbTTPD2",
    "https://lh3.googleusercontent.com/d/1oB0um16kMsuyLOfv_BMXcJKeOor6nmQP",
    "https://lh3.googleusercontent.com/d/1V2CU9BOwZYh92CpfuStez8BUpcD19ptZ",
    "https://lh3.googleusercontent.com/d/1UkBsDoShLkemZR7bqbEpTeT763hJHs4K",
  ];

  return (
    <section id="galeria" className="py-20 bg-brand-dark">
      <div className="container mx-auto px-4">
        <h2 className="font-display text-4xl font-bold uppercase text-white mb-10 text-right border-r-4 border-brand-orange pr-6">
          Galeria de <span className="text-brand-orange">Guerreiros</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 auto-rows-[200px] md:auto-rows-[300px]">
          {images.map((src, idx) => (
            <div
              key={idx}
              className={`relative group overflow-hidden rounded border border-white/5 ${idx === 1 || idx === 4 ? 'row-span-2' : ''}`}
            >
              <img
                src={src}
                alt={`Treino Escorpião Gym ${idx}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-brand-orange font-display text-sm tracking-widest uppercase">Escorpião Gym</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;