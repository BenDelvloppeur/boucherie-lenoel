import Link from 'next/link';
import { MapPin, Phone, Mail, Facebook, Instagram, Clock } from 'lucide-react';
import Logo from '../ui/Logo';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="container-custom mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Colonne 1 : Identité */}
          <div>
            <div className="mb-6">
              <Logo light />
            </div>
            <p className="mb-4 text-sm leading-relaxed">
              Artisan boucher-charcutier-traiteur à Granville. 
              Une tradition de qualité, des viandes sélectionnées et un savoir-faire maison depuis des années.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-red-500 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-red-500 transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Colonne 2 : Liens & Contact */}
          <div>
            <h3 className="font-heading text-lg text-white font-bold mb-4">Contact & Accès</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 text-red-600 flex-shrink-0" />
                <span>28 Rue Lecampion,<br />50400 Granville</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-2 text-red-600 flex-shrink-0" />
                <a href="tel:0233518867" className="hover:text-white">02 33 51 88 67</a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-2 text-red-600 flex-shrink-0" />
                <a href="mailto:contact@boucherie-lenoel.fr" className="hover:text-white">contact@boucherie-lenoel.fr</a>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Horaires */}
          <div>
            <h3 className="font-heading text-lg text-white font-bold mb-4">Horaires d'ouverture</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between">
                <span>Lundi</span>
                <span className="text-red-500">Fermé</span>
              </li>
              <li className="flex justify-between">
                <span>Mardi - Samedi</span>
                <span>08:15 - 13:00 / 15:00 - 19:00</span>
              </li>
              <li className="flex justify-between">
                <span>Dimanche</span>
                <span>08:30 - 12:30</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-stone-800 mt-12 pt-8 text-center text-xs text-stone-500">
          <p>&copy; {new Date().getFullYear()} Boucherie Lenoël. Tous droits réservés.</p>
          <div className="mt-2 space-x-4">
            <Link href="/mentions-legales" className="hover:text-stone-300">Mentions Légales</Link>
            <Link href="/contact" className="hover:text-stone-300">Politique de confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

