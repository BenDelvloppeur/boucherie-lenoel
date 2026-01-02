import Image from "next/image";
import { Check } from "lucide-react";

export const metadata = {
  title: "À Propos | Boucherie Lenoël Granville",
  description: "Découvrez l'histoire de la Boucherie Lenoël à Granville, une maison artisanale dirigée par Didier Lenoël, passionné par la qualité et le terroir.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-stone-900 text-white py-16">
        <div className="container-custom text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Notre Histoire</h1>
          <p className="text-xl text-stone-300 max-w-2xl mx-auto">
            Une passion transmise, un savoir-faire artisanal au cœur de Granville.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container-custom grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative h-[500px] bg-stone-200 rounded-lg overflow-hidden shadow-xl">
             <img 
               src="https://images.pexels.com/photos/4253302/pexels-photo-4253302.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
               alt="Artisan boucher au travail"
               className="w-full h-full object-cover"
             />
          </div>
          
          <div className="order-1 md:order-2 space-y-6">
            <h2 className="font-heading text-3xl font-bold text-stone-900">
              Didier Lenoël, artisan passionné
            </h2>
            <p className="text-stone-600 leading-relaxed">
              C'est au cœur de Granville, au 28 Rue Lecampion, que la Boucherie Lenoël a établi ses quartiers. 
              Reprise par <strong>Didier Lenoël</strong>, cette charcuterie de caractère est devenue une adresse incontournable 
              pour les amateurs de bons produits.
            </p>
            <p className="text-stone-600 leading-relaxed">
              Artisan boucher-charcutier de métier, Didier met un point d'honneur à perpétuer les traditions : 
              découpe sur mesure, charcuterie "faite maison" sans conservateurs inutiles, et sélection rigoureuse 
              des bêtes auprès d'éleveurs partenaires.
            </p>
            
            <h3 className="font-heading text-xl font-bold text-stone-900 pt-4">Nos engagements</h3>
            <ul className="space-y-3">
              {[
                "Fraîcheur absolue des produits",
                "Transformation artisanale sur place",
                "Conseils de cuisson personnalisés",
                "Traçabilité et origine locale privilégiée"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-stone-700">
                  <span className="bg-red-100 text-red-700 p-1 rounded-full mr-3">
                    <Check className="w-4 h-4" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 bg-stone-50">
        <div className="container-custom text-center max-w-4xl">
           <h2 className="font-heading text-3xl font-bold text-stone-900 mb-8">L'Équipe</h2>
           <p className="text-stone-600 mb-12">
             Derrière le comptoir et en cuisine, une équipe dévouée vous accueille avec le sourire et professionnalisme.
             Notre but ? Que chaque repas soit une réussite.
           </p>
           {/* Team Grid Placeholder */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { 
                  name: "Didier Lenoël", 
                  role: "Maître Boucher", 
                  img: "https://images.pexels.com/photos/4253302/pexels-photo-4253302.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                },
                { 
                  name: "Thomas", 
                  role: "Chef d'Atelier", 
                  img: "https://images.pexels.com/photos/4252136/pexels-photo-4252136.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" // Image boucher agneau (similaire à ta demande, source Pexels sûre)
                },
                { 
                  name: "Sophie", 
                  role: "Responsable Charcuterie", 
                  img: "https://images.pexels.com/photos/5900547/pexels-photo-5900547.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" // Image charcutier (source Pexels sûre)
                }
              ].map((member, i) => (
                <div key={i} className="bg-white p-4 rounded shadow-sm">
                   <div className="h-48 relative overflow-hidden rounded mb-4">
                     <img 
                       src={member.img} 
                       alt={member.name}
                       className="w-full h-full object-cover"
                     />
                   </div>
                   <h3 className="font-bold text-stone-900">{member.name}</h3>
                   <p className="text-sm text-stone-500">{member.role}</p>
                </div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
}

