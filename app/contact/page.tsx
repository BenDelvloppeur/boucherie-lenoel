"use client";

import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useState } from 'react';

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulation d'envoi
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <div className="bg-white">
      <div className="bg-stone-900 text-white py-12">
        <div className="container-custom text-center">
          <h1 className="font-heading text-4xl font-bold">Contactez-nous</h1>
          <p className="text-xl text-stone-300 mt-2">
            Une question ? Une demande spécifique ? Écrivez-nous.
          </p>
        </div>
      </div>

      <div className="container-custom py-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-20">
          
          {/* Colonne Gauche : Formulaire */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-stone-200 flex flex-col h-full">
            <h3 className="font-heading text-2xl font-bold text-stone-900 mb-6">Envoyer un message</h3>
            
            {formStatus === 'success' ? (
              <div className="flex-grow flex flex-col justify-center items-center text-center bg-green-50 rounded-xl p-8 border border-green-100">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                  <Mail className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-green-900">Bien reçu !</h3>
                <p className="text-green-800 mb-6">Votre message a été envoyé avec succès. Nous vous répondrons sous 24h.</p>
                <Button variant="outline" onClick={() => setFormStatus('idle')} className="bg-white">
                  Envoyer un autre message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 flex-grow flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="nom" className="block text-sm font-bold text-stone-700 mb-2">Nom</label>
                      <input type="text" id="nom" required className="w-full rounded-lg border-stone-200 focus:border-red-500 focus:ring-red-500 p-3 border bg-stone-50 transition-colors" placeholder="Votre nom" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-bold text-stone-700 mb-2">Email</label>
                      <input type="email" id="email" required className="w-full rounded-lg border-stone-200 focus:border-red-500 focus:ring-red-500 p-3 border bg-stone-50 transition-colors" placeholder="votre@email.com" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="sujet" className="block text-sm font-bold text-stone-700 mb-2">Sujet</label>
                    <input type="text" id="sujet" required className="w-full rounded-lg border-stone-200 focus:border-red-500 focus:ring-red-500 p-3 border bg-stone-50 transition-colors" placeholder="Ex: Devis traiteur..." />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-stone-700 mb-2">Message</label>
                    <textarea 
                      id="message" 
                      rows={4} 
                      required 
                      className="w-full rounded-lg border-stone-200 focus:border-red-500 focus:ring-red-500 p-3 border bg-stone-50 transition-colors resize-none"
                      placeholder="Votre message..."
                    ></textarea>
                  </div>
                </div>
                <div className="pt-4">
                  <Button type="submit" size="lg" className="w-full py-6 font-bold text-lg shadow-red-200 shadow-lg hover:shadow-none transition-all" disabled={formStatus === 'submitting'}>
                    {formStatus === 'submitting' ? 'Envoi...' : 'Envoyer'}
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Colonne Droite : Infos & Horaires (Bloc Unifié) */}
          <div className="bg-stone-900 text-white p-8 md:p-10 rounded-2xl shadow-xl flex flex-col justify-between h-full relative overflow-hidden">
             {/* Décoration d'arrière plan */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 pointer-events-none"></div>

             <div className="space-y-8 relative z-10">
               <div>
                 <h3 className="font-heading text-2xl font-bold mb-6 flex items-center text-red-500">
                   <MapPin className="w-6 h-6 mr-3" />
                   Nos Coordonnées
                 </h3>
                 <div className="space-y-4 pl-9">
                    <div>
                      <p className="font-bold text-lg">Boucherie Lenoël</p>
                      <p className="text-stone-400 leading-relaxed">28 Rue Lecampion,<br/>50400 Granville</p>
                    </div>
                    <div className="pt-2 space-y-3">
                      <a href="tel:0233518867" className="flex items-center text-stone-300 hover:text-white transition-colors group">
                        <span className="w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center mr-3 group-hover:bg-red-600 transition-colors">
                          <Phone className="w-4 h-4" />
                        </span>
                        02 33 51 88 67
                      </a>
                      <a href="mailto:contact@boucherie-lenoel.fr" className="flex items-center text-stone-300 hover:text-white transition-colors group">
                        <span className="w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center mr-3 group-hover:bg-red-600 transition-colors">
                          <Mail className="w-4 h-4" />
                        </span>
                        contact@boucherie-lenoel.fr
                      </a>
                    </div>
                 </div>
               </div>

               <div className="w-full h-px bg-stone-800"></div>

               <div>
                 <h3 className="font-heading text-2xl font-bold mb-6 flex items-center text-red-500">
                   <Clock className="w-6 h-6 mr-3" />
                   Horaires d'ouverture
                 </h3>
                 <div className="bg-stone-800/50 rounded-xl p-6 border border-stone-800">
                    <ul className="space-y-3 text-stone-300 text-sm">
                      <li className="flex justify-between items-center">
                        <span className="font-medium">Lundi</span>
                        <span className="text-red-500 font-bold bg-red-950/30 border border-red-900/50 px-3 py-1 rounded text-xs tracking-wider">FERMÉ</span>
                      </li>
                      <li className="flex justify-between items-center border-t border-stone-700/50 pt-3">
                        <span className="font-medium">Mardi - Samedi</span>
                        <div className="text-right">
                          <div className="text-white font-medium">08:15 – 13:00</div>
                          <div className="text-white font-medium">15:00 – 19:00</div>
                        </div>
                      </li>
                      <li className="flex justify-between items-center border-t border-stone-700/50 pt-3">
                        <span className="font-medium">Dimanche</span>
                        <span className="text-white font-medium">08:30 – 12:30</span>
                      </li>
                    </ul>
                 </div>
               </div>
             </div>
          </div>

        </div>

        {/* Map Full Width */}
        <div className="w-full h-[450px] bg-stone-200 rounded-3xl overflow-hidden shadow-lg border-4 border-white">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2634.123456789!2d-1.595!3d48.837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x480bda1234567890%3A0x1234567890abcdef!2s28%20Rue%20Lecampion%2C%2050400%20Granville!5e0!3m2!1sfr!2sfr!4v1600000000000!5m2!1sfr!2sfr" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full grayscale-[10%] hover:grayscale-0 transition-all duration-700"
          ></iframe>
        </div>

      </div>
    </div>
  );
}
