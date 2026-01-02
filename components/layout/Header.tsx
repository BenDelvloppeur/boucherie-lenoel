"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, ShoppingCart } from 'lucide-react';
import { Button } from '../ui/button';

import Logo from '../ui/Logo';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Accueil', href: '/' },
    { name: 'À Propos', href: '/a-propos' },
    { name: 'Nos Produits', href: '/produits' },
    { name: 'Traiteur', href: '/traiteur' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-stone-100">
      <div className="container-custom mx-auto">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="group">
              <Logo />
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-stone-700 hover:text-red-700 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:0233518867" className="flex items-center text-stone-600 hover:text-red-700 text-sm font-medium">
              <Phone className="w-4 h-4 mr-2" />
              02 33 51 88 67
            </a>
            <Button variant="primary" href="/commande">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Commander
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-stone-700 hover:text-red-700 focus:outline-none"
            >
              <span className="sr-only">Ouvrir le menu</span>
              {isMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 absolute w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-stone-700 hover:text-red-700 hover:bg-red-50 block px-3 py-2 rounded-md text-base font-medium"
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 pb-2 border-t border-stone-100 mt-2">
               <a href="tel:0233518867" className="flex items-center text-stone-600 px-3 py-2">
                <Phone className="w-4 h-4 mr-2" />
                02 33 51 88 67
              </a>
              <div className="mt-2 px-3">
                <Button variant="primary" href="/commande" className="w-full justify-center">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Commander
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

