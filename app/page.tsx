import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Star, ArrowRight, UtensilsCrossed, ChefHat, ShoppingBag } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center bg-stone-900 text-white overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0 opacity-40">
           {/* Placeholder for Hero Image - User to replace with actual photo of shop/meat */}
           <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
        </div>
        
        <div className="relative z-10 container-custom text-center space-y-6 max-w-4xl">
          <h1 className="font-heading text-4xl md:text-6xl font-bold leading-tight">
            Boucherie Lenoël <br />
            <span className="text-red-500">Tradition & Qualité</span> à Granville
          </h1>
          <p className="text-lg md:text-xl text-stone-200 max-w-2xl mx-auto">
            Artisan boucher-charcutier-traiteur. Découvrez nos viandes sélectionnées, 
            nos charcuteries maison et notre service traiteur pour tous vos événements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" href="/commande">
              Commander en ligne
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-stone-900" href="/traiteur">
              Découvrir notre traiteur
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction / Valeurs */}
      <section className="py-20 bg-white">
        <div className="container-custom grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-red-700 text-brand-sub">Depuis 1988</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900">
              Le goût de l'authentique,<br />la passion du métier
            </h2>
            <p className="text-stone-600 leading-relaxed">
              Située rue Lecampion à Granville, la Boucherie Lenoël perpétue la tradition bouchère artisanale. 
              Didier Lenoël et son équipe sélectionnent pour vous les meilleures bêtes locales et préparent 
              chaque jour des spécialités maison qui font la réputation de notre maison.
            </p>
            <ul className="space-y-3">
              {[
                "Viandes françaises de premier choix",
                "Charcuterie artisanale faite maison",
                "Plats cuisinés du jour",
                "Service traiteur sur mesure"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-stone-700 font-medium">
                  <Star className="w-5 h-5 text-amber-600 mr-3 fill-current" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <Button variant="outline" href="/a-propos">
                En savoir plus sur nous
              </Button>
            </div>
          </div>
          <div className="relative h-[400px] bg-stone-200 rounded-lg overflow-hidden shadow-xl">
             <div 
               className="w-full h-full bg-cover bg-center"
               style={{ backgroundImage: `url('https://images.unsplash.com/photo-1551028150-64b9f398f678?q=80&w=2070&auto=format&fit=crop')` }}
               role="img"
               aria-label="Notre boutique"
             ></div>
          </div>
        </div>
      </section>

      {/* Categories Hub */}
      <section className="py-20 bg-stone-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="text-red-700 text-brand-sub block mb-3">Savoir-faire artisanal</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900 mb-4">Nos Spécialités</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              De la pièce de bœuf maturée au buffet froid pour vos réceptions, nous mettons notre savoir-faire à votre service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="h-48 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&q=80&w=1000" 
                  alt="Boucherie Charcuterie"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all"></div>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold mb-2">Boucherie & Charcuterie</h3>
                <p className="text-stone-600 mb-4 text-sm">
                  Une large gamme de viandes rouges, volailles fermières et notre charcuterie maison réputée.
                </p>
                <Link href="/produits" className="text-red-700 font-medium flex items-center hover:underline">
                  Voir les produits <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow group">
               <div className="h-48 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=1000" 
                  alt="Traiteur"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all"></div>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold mb-2">Traiteur & Événements</h3>
                <p className="text-stone-600 mb-4 text-sm">
                  Pour vos mariages, anniversaires ou repas de famille. Buffets, plats chauds et menus sur mesure.
                </p>
                <Link href="/traiteur" className="text-red-700 font-medium flex items-center hover:underline">
                  Découvrir le traiteur <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow group">
               <div className="h-48 relative overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/5632371/pexels-photo-5632371.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                  alt="Commande en ligne"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all"></div>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold mb-2">Commande en ligne</h3>
                <p className="text-stone-600 mb-4 text-sm">
                  Gagnez du temps ! Commandez vos produits en ligne et venez les récupérer en boutique.
                </p>
                <Link href="/commande" className="text-red-700 font-medium flex items-center hover:underline">
                  Passer commande <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-red-700 text-white">
        <div className="container-custom text-center">
          <h2 className="font-heading text-3xl font-bold mb-12">Ce que disent nos clients</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            
            <div className="bg-white p-6 rounded-lg shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
              <div className="flex justify-center mb-4 text-amber-500">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="italic text-stone-600 mb-6 text-sm leading-relaxed">
                "Une boucherie exceptionnelle. La qualité de la viande est toujours au rendez-vous et les conseils de préparation sont précieux. Mention spéciale pour le rôti de bœuf qui était tendre à souhait !"
              </p>
              <div className="flex items-center justify-center space-x-3">
                 <div className="w-8 h-8 bg-stone-200 rounded-full flex items-center justify-center text-stone-600 font-bold text-xs">M</div>
                 <p className="font-bold font-heading text-stone-900 text-sm">Marie D.</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
              <div className="flex justify-center mb-4 text-amber-500">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="italic text-stone-600 mb-6 text-sm leading-relaxed">
                "Nous avons fait appel à la Boucherie Lenoël pour le buffet de notre mariage. Tout était parfait, des salades aux viandes froides. Nos invités se sont régalés. Merci pour votre professionnalisme."
              </p>
              <div className="flex items-center justify-center space-x-3">
                 <div className="w-8 h-8 bg-stone-200 rounded-full flex items-center justify-center text-stone-600 font-bold text-xs">P</div>
                 <p className="font-bold font-heading text-stone-900 text-sm">Pierre L.</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
              <div className="flex justify-center mb-4 text-amber-500">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="italic text-stone-600 mb-6 text-sm leading-relaxed">
                "Accueil chaleureux et produits locaux de grande qualité. Le jambon blanc maison est un délice, rien à voir avec ce qu'on trouve ailleurs. Une vraie adresse d'artisan passionné."
              </p>
              <div className="flex items-center justify-center space-x-3">
                 <div className="w-8 h-8 bg-stone-200 rounded-full flex items-center justify-center text-stone-600 font-bold text-xs">S</div>
                 <p className="font-bold font-heading text-stone-900 text-sm">Sophie M.</p>
              </div>
            </div>

          </div>

          <a 
            href="https://www.google.com/search?sa=X&sca_esv=87fb0059039d9338&sxsrf=AE3TifP6Tv-D9jfYJA1jiQ6KaYa7iTAkKA:1767390613422&q=Sas+lenoel+Avis&rflfq=1&num=20&stick=H4sIAAAAAAAAAONgkxI2MTQwNzW2NDEyNrI0NQMCU9MNjIyvGPmDE4sVclLz8lNzFBzLMosXsaKLAACL1K7-PgAAAA&rldimm=4107539423295666655&tbm=lcl&hl=fr-FR&ved=2ahUKEwiq58SN6-2RAxUbBfsDHbVFAToQ9fQKegQISxAG&biw=1440&bih=778&dpr=2#lkt=LocalPoiReviews" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center bg-white text-red-700 hover:bg-stone-100 font-bold py-3 px-8 rounded-full transition-colors shadow-lg"
          >
            <span className="mr-2 text-xl">G</span>
            Voir tous les avis sur Google
          </a>
        </div>
      </section>
    </>
  );
}
