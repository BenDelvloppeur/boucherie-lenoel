export const metadata = {
  title: "Mentions Légales | Boucherie Lenoël",
  description: "Mentions légales et politique de confidentialité du site Boucherie Lenoël.",
};

export default function LegalPage() {
  return (
    <div className="container-custom py-20 max-w-4xl">
      <h1 className="font-heading text-3xl font-bold mb-8">Mentions Légales</h1>
      
      <div className="prose prose-stone max-w-none space-y-8">
        <section>
          <h2 className="text-xl font-bold mb-2">1. Éditeur du site</h2>
          <p>
            Le site <strong>Boucherie Lenoël</strong> est édité par :<br />
            Raison sociale : Boucherie Lenoël (ou entité légale correspondante)<br />
            Adresse : 28 Rue Lecampion, 50400 Granville<br />
            Téléphone : 02 33 51 88 67<br />
            Email : contact@boucherie-lenoel.fr
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-2">2. Hébergement</h2>
          <p>
            Ce site est hébergé par Vercel Inc.<br />
            Adresse : 340 S Lemon Ave #4133 Walnut, CA 91789, USA.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-2">3. Propriété intellectuelle</h2>
          <p>
            L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. 
            Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-2">4. Protection des données personnelles</h2>
          <p>
            Conformément à la loi "Informatique et Libertés" et au RGPD, vous disposez d'un droit d'accès, de modification et de suppression des données vous concernant. 
            Les données collectées via les formulaires de ce site (commande, contact) sont uniquement destinées à la gestion de la relation client par la Boucherie Lenoël 
            et ne sont jamais transmises à des tiers.
          </p>
        </section>
      </div>
    </div>
  );
}

