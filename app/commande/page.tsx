"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";

export default function OrderPage() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulation d'envoi
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  if (formStatus === 'success') {
    return (
      <div className="container-custom py-20 text-center">
        <div className="bg-green-50 text-green-800 p-8 rounded-lg max-w-2xl mx-auto border border-green-200">
          <h2 className="font-heading text-3xl font-bold mb-4">Merci pour votre commande !</h2>
          <p className="text-lg mb-6">
            Votre demande a bien été enregistrée. Nous allons la traiter dans les plus brefs délais 
            et vous contacter pour confirmer la disponibilité et l'heure de retrait.
          </p>
          <Button href="/" variant="outline">Retour à l'accueil</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-screen py-12">
      <div className="container-custom max-w-3xl">
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          <div className="text-center mb-10">
            <h1 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-stone-900">Passer une commande</h1>
            <p className="text-stone-600">
              Remplissez ce formulaire pour réserver vos produits. <br/>
              Le paiement s'effectuera lors du retrait en boutique.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Coordonnées */}
            <div className="space-y-4">
              <h2 className="font-heading text-xl font-bold text-stone-800 border-b pb-2">1. Vos Coordonnées</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="nom" className="block text-sm font-medium text-stone-700 mb-1">Nom *</label>
                  <input type="text" id="nom" required className="w-full rounded-md border-stone-300 shadow-sm focus:border-red-500 focus:ring-red-500 p-2 border" />
                </div>
                <div>
                  <label htmlFor="prenom" className="block text-sm font-medium text-stone-700 mb-1">Prénom *</label>
                  <input type="text" id="prenom" required className="w-full rounded-md border-stone-300 shadow-sm focus:border-red-500 focus:ring-red-500 p-2 border" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1">Email *</label>
                  <input type="email" id="email" required className="w-full rounded-md border-stone-300 shadow-sm focus:border-red-500 focus:ring-red-500 p-2 border" />
                </div>
                <div>
                  <label htmlFor="tel" className="block text-sm font-medium text-stone-700 mb-1">Téléphone *</label>
                  <input type="tel" id="tel" required className="w-full rounded-md border-stone-300 shadow-sm focus:border-red-500 focus:ring-red-500 p-2 border" />
                </div>
              </div>
            </div>

            {/* Commande */}
            <div className="space-y-4">
              <h2 className="font-heading text-xl font-bold text-stone-800 border-b pb-2">2. Votre Commande</h2>
              <div>
                <label htmlFor="produits" className="block text-sm font-medium text-stone-700 mb-1">Liste des produits souhaités *</label>
                <textarea 
                  id="produits" 
                  rows={6} 
                  required 
                  placeholder="Ex: 1kg de rôti de bœuf, 4 tranches de jambon blanc, 2 pavés de saumon..." 
                  className="w-full rounded-md border-stone-300 shadow-sm focus:border-red-500 focus:ring-red-500 p-2 border"
                ></textarea>
                <p className="text-xs text-stone-500 mt-1">N'hésitez pas à préciser le nombre de personnes ou le poids désiré.</p>
              </div>
            </div>

            {/* Retrait */}
            <div className="space-y-4">
              <h2 className="font-heading text-xl font-bold text-stone-800 border-b pb-2">3. Retrait</h2>
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-stone-700 mb-1">Date et heure de retrait souhaitées *</label>
                <input type="datetime-local" id="date" required className="w-full md:w-1/2 rounded-md border-stone-300 shadow-sm focus:border-red-500 focus:ring-red-500 p-2 border" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-1">Commentaire supplémentaire</label>
                <textarea 
                  id="message" 
                  rows={2} 
                  className="w-full rounded-md border-stone-300 shadow-sm focus:border-red-500 focus:ring-red-500 p-2 border"
                ></textarea>
              </div>
            </div>

            <div className="pt-4">
              <Button type="submit" size="lg" className="w-full" disabled={formStatus === 'submitting'}>
                {formStatus === 'submitting' ? 'Envoi en cours...' : 'Envoyer la commande'}
              </Button>
              <p className="text-center text-xs text-stone-500 mt-4">
                En soumettant ce formulaire, vous acceptez que vos données soient utilisées pour traiter votre commande.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

