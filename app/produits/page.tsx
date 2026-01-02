import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Nos Produits | Boucherie Lenoël Granville",
  description: "Découvrez nos viandes de bœuf, veau, agneau, porc, nos volailles et notre charcuterie maison.",
};

const categories = [
  {
    name: "Boucherie Traditionnelle",
    description: "Bœuf de race, veau de lait, agneau du pays et porc fermier. Une sélection rigoureuse pour une tendreté exceptionnelle.",
    items: ["Bœuf Limousin / Charolais", "Veau fermier", "Agneau de pré-salé (saison)", "Porc sur paille"],
    image: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=1931&auto=format&fit=crop" // Belle côte de boeuf crue
  },
  {
    name: "Volailles & Gibiers",
    description: "Des volailles fermières Label Rouge et du gibier en saison pour vos repas de fête.",
    items: ["Poulet fermier", "Pintade, Canette", "Lapin", "Gibier (saison de chasse)"],
    image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?q=80&w=2070&auto=format&fit=crop" // Poulet rôti (on garde, très bien)
  },
  {
    name: "Charcuterie Maison",
    description: "Le cœur de notre métier : pâtés, rillettes, terrines et jambons préparés dans notre atelier.",
    items: ["Jambon blanc maison", "Terrines de campagne", "Boudin noir/blanc", "Saucisserie artisanale"],
    image: "https://images.unsplash.com/photo-1556760544-74068565f05c?q=80&w=1974&auto=format&fit=crop" // Charcuterie planche
  },
  {
    name: "Plats Préparés & Rôtisserie",
    description: "Pas le temps de cuisiner ? Laissez-vous tenter par nos plats du jour et nos poulets rôtis.",
    items: ["Poulet rôti", "Gratins", "Salades composées", "Plats en sauce"],
    image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=2070&auto=format&fit=crop" // Plat préparé (on garde)
  }
];

export default function ProductsPage() {
  return (
    <div className="bg-white">
      <div className="bg-stone-900 text-white py-16">
        <div className="container-custom text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Nos Produits</h1>
          <p className="text-xl text-stone-300 max-w-2xl mx-auto">
            La qualité avant tout. Des viandes sélectionnées et transformées avec respect.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container-custom space-y-24">
          {categories.map((cat, idx) => (
            <div key={idx} className={`flex flex-col md:flex-row gap-12 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className="w-full md:w-1/2 h-[350px] relative rounded-lg overflow-hidden shadow-xl">
                 {/* Utilisation de div background au lieu de Image pour éviter config domains */}
                 <div 
                   className="w-full h-full bg-cover bg-center"
                   style={{ backgroundImage: `url(${cat.image})` }}
                 ></div>
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <h2 className="font-heading text-3xl font-bold text-red-700">{cat.name}</h2>
                <p className="text-stone-600 text-lg leading-relaxed">{cat.description}</p>
                
                <div className="bg-stone-50 p-6 rounded-lg">
                  <h3 className="font-bold text-stone-900 mb-3 uppercase text-sm tracking-wide">Nos incontournables</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {cat.items.map((item, i) => (
                      <li key={i} className="flex items-center text-stone-700">
                        <span className="w-1.5 h-1.5 bg-amber-600 rounded-full mr-2"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <Link href="/commande" className="inline-flex items-center font-medium text-red-700 hover:text-red-900 transition-colors">
                    Commander ce produit <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

