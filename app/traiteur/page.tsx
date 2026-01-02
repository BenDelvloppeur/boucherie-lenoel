import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Utensils } from "lucide-react";

export const metadata = {
  title: "Traiteur & Événements | Boucherie Lenoël Granville",
  description: "Service traiteur pour mariages, anniversaires et repas de famille à Granville. Menus personnalisés et buffets.",
};

export default function TraiteurPage() {
  return (
    <div className="bg-white">
      <div className="bg-stone-900 text-white py-16">
        <div className="container-custom text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Traiteur & Événements</h1>
          <p className="text-xl text-stone-300 max-w-2xl mx-auto">
            Pour vos petits et grands événements, faites le choix de la qualité artisanale.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-stone-50 p-8 rounded-lg text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-red-100 text-red-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">Repas de Famille</h3>
              <p className="text-stone-600">
                Anniversaires, communions, baptêmes... Profitez de vos invités, nous nous occupons du repas.
              </p>
            </div>
            <div className="bg-stone-50 p-8 rounded-lg text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Utensils className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">Buffets Froids & Chauds</h3>
              <p className="text-stone-600">
                Une variété de salades, viandes froides, charcuteries et condiments pour un moment convivial.
              </p>
            </div>
            <div className="bg-stone-50 p-8 rounded-lg text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-stone-200 text-stone-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">Événements d'Entreprise</h3>
              <p className="text-stone-600">
                Séminaires, pots de départ, plateaux repas. Une solution adaptée aux professionnels.
              </p>
            </div>
          </div>

          <div className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-lg flex flex-col md:flex-row">
            <div className="md:w-1/2 bg-stone-900 text-white p-12 flex flex-col justify-center">
              <h2 className="font-heading text-3xl font-bold mb-6">Demander un Devis</h2>
              <p className="text-stone-300 mb-8 leading-relaxed">
                Chaque événement est unique. Discutons ensemble de vos envies et de votre budget pour élaborer le menu idéal.
                <br /><br />
                Contactez-nous par téléphone ou via le formulaire pour recevoir une proposition personnalisée.
              </p>
              <div className="space-y-4">
                <Button size="lg" className="w-full sm:w-auto" href="/contact">
                  Nous contacter
                </Button>
                <p className="text-sm text-stone-400 mt-4">
                  Ou appelez-nous au <span className="text-white font-bold">02 33 51 88 67</span>
                </p>
              </div>
            </div>
            <div className="md:w-1/2 bg-[url('https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center min-h-[300px]">
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

