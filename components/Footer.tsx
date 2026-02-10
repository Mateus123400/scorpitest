import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import FuturisticButton from './ui/FuturisticButton';
import { WHATSAPP_LINK } from '../constants';
import locationImage from '../assets/casaacademia.jpg';

const Footer: React.FC = () => {
  return (
    <footer id="contato" className="bg-black pt-20 pb-10 border-t border-white/10 relative">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 mb-16">

          {/* Contact Info */}
          <div>
            <h2 className="font-display text-4xl font-bold text-white mb-8">
              Localização e <span className="text-brand-orange">Contato</span>
            </h2>

            <div className="space-y-6 font-body text-gray-300">
              <div className="flex items-start gap-4">
                <MapPin className="text-brand-orange mt-1 shrink-0" />
                <p>
                  Rua Exemplo, 123 - Centro<br />
                  Florianópolis - SC
                </p>
              </div>

              <div className="flex items-center gap-4 cursor-pointer hover:text-brand-orange transition-colors" onClick={() => window.open(WHATSAPP_LINK)}>
                <Phone className="text-brand-orange shrink-0" />
                <p>+55 48 9985-3545</p>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="text-brand-orange shrink-0" />
                <p>contato@escorpiaogym.com.br</p>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <FuturisticButton>
                Chamar no WhatsApp
              </FuturisticButton>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="h-80 w-full bg-gray-900 rounded-lg border border-white/10 relative overflow-hidden group">
            {/* Simulation of a map */}
            <img
              src={locationImage}
              alt="Mapa Localização"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-brand-orange/90 p-4 rounded-full shadow-[0_0_20px_#ff5500]">
                <MapPin className="text-white w-8 h-8" />
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA Section */}
        <div className="border-t border-white/10 pt-16 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-6">
            SUA EVOLUÇÃO COMEÇA <span className="text-brand-orange text-glow">AGORA</span>
          </h2>
          <p className="font-body text-gray-400 mb-8 text-lg">
            Não espere a condição perfeita. Crie-a.
          </p>
          <div className="flex justify-center">
            <FuturisticButton className="text-xl py-6 px-10">
              QUERO TREINAR NO ESCORPIÃO
            </FuturisticButton>
          </div>
        </div>

        <div className="mt-20 text-center text-gray-600 text-sm font-body">
          &copy; {new Date().getFullYear()} Escorpião Gym Muay Thai. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;