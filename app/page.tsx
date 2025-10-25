'use client'

import { Sun, Zap, Droplet, CheckCircle, Users, Award, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white shadow-sm fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Sun className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">Green Energy</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-primary-600 transition">Accueil</Link>
              <Link href="#about" className="text-gray-700 hover:text-primary-600 transition">À propos</Link>
              <Link href="#contact" className="text-gray-700 hover:text-primary-600 transition">Contact</Link>
            </div>
            <div>
              <Link href="/auth/signin" className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition">
                Connexion
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-primary-50 via-white to-primary-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Optimisez vos projets solaires <span className="text-primary-600">facilement</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Calculez et planifiez vos installations solaires avec précision. On-grid, Off-grid et Pompage solaire.
              </p>
              <Link href="/dashboard" className="inline-block bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition hover-lift">
                Créer une note de calcul
              </Link>
            </div>
            <div className="animate-slide-up">
              <div className="relative">
                <div className="absolute inset-0 bg-primary-600 rounded-3xl transform rotate-3 opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop" 
                  alt="Solar panels" 
                  className="relative rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos Services</h2>
            <p className="text-xl text-gray-600">Solutions complètes pour tous vos besoins en énergie solaire</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-primary-50 to-white p-8 rounded-2xl shadow-lg hover-lift">
              <div className="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Calcul On-grid</h3>
              <p className="text-gray-600 mb-6">
                Optimisez votre installation solaire connectée au réseau électrique. Calculez votre production et vos économies.
              </p>
              <Link href="/dashboard/calculator/ongrid" className="text-primary-600 font-semibold hover:text-primary-700 transition">
                En savoir plus →
              </Link>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-2xl shadow-lg hover-lift">
              <div className="bg-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Sun className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Calcul Off-grid</h3>
              <p className="text-gray-600 mb-6">
                Concevez votre système autonome avec batteries. Parfait pour les sites isolés sans accès au réseau.
              </p>
              <Link href="/dashboard/calculator/offgrid" className="text-yellow-600 font-semibold hover:text-yellow-700 transition">
                En savoir plus →
              </Link>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg hover-lift">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Droplet className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Pompage Solaire</h3>
              <p className="text-gray-600 mb-6">
                Dimensionnez votre système de pompage solaire. Idéal pour l'irrigation et l'approvisionnement en eau.
              </p>
              <Link href="/dashboard/calculator/pumping" className="text-blue-600 font-semibold hover:text-blue-700 transition">
                En savoir plus →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pourquoi nous choisir</h2>
            <p className="text-xl text-gray-600">Les avantages de notre plateforme</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-slide-up">
              <div className="bg-primary-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="h-10 w-10 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Économie</h3>
              <p className="text-gray-600">
                Réduisez vos coûts énergétiques jusqu'à 70% avec des calculs précis et optimisés.
              </p>
            </div>

            <div className="text-center animate-slide-up" style={{animationDelay: '0.1s'}}>
              <div className="bg-primary-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Fiabilité</h3>
              <p className="text-gray-600">
                Des algorithmes éprouvés et des données météorologiques précises pour des résultats fiables.
              </p>
            </div>

            <div className="text-center animate-slide-up" style={{animationDelay: '0.2s'}}>
              <div className="bg-primary-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Durabilité</h3>
              <p className="text-gray-600">
                Contribuez à un avenir plus vert avec des solutions d'énergie renouvelable durables.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Témoignages</h2>
            <p className="text-xl text-gray-600">Ce que disent nos clients</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
              <div className="flex items-center mb-4">
                <Users className="h-12 w-12 text-primary-600" />
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900">Marie Dubois</h4>
                  <p className="text-gray-600 text-sm">Agricultrice</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "Grâce à Green Energy, j'ai pu dimensionner mon système de pompage solaire parfaitement. Mes coûts ont diminué de 60%!"
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
              <div className="flex items-center mb-4">
                <Users className="h-12 w-12 text-primary-600" />
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900">Jean Martin</h4>
                  <p className="text-gray-600 text-sm">Entrepreneur</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "Une plateforme intuitive et professionnelle. Les calculs sont précis et m'ont permis d'optimiser mon investissement."
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
              <div className="flex items-center mb-4">
                <Users className="h-12 w-12 text-primary-600" />
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900">Sophie Bernard</h4>
                  <p className="text-gray-600 text-sm">Ingénieure</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "Un outil indispensable pour tous mes projets solaires. Simple, rapide et extrêmement fiable."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center mb-4">
                <Sun className="h-8 w-8 text-primary-400" />
                <span className="ml-2 text-xl font-bold">Green Energy</span>
              </div>
              <p className="text-gray-400">
                Optimisez vos projets solaires avec nos outils de calcul professionnels.
              </p>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Navigation</h3>
              <ul className="space-y-2">
                <li><Link href="/" className="text-gray-400 hover:text-primary-400 transition">Accueil</Link></li>
                <li><Link href="#services" className="text-gray-400 hover:text-primary-400 transition">Services</Link></li>
                <li><Link href="#about" className="text-gray-400 hover:text-primary-400 transition">À propos</Link></li>
                <li><Link href="/auth/signin" className="text-gray-400 hover:text-primary-400 transition">Connexion</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Services</h3>
              <ul className="space-y-2">
                <li><Link href="/dashboard/calculator/ongrid" className="text-gray-400 hover:text-primary-400 transition">Calcul On-grid</Link></li>
                <li><Link href="/dashboard/calculator/offgrid" className="text-gray-400 hover:text-primary-400 transition">Calcul Off-grid</Link></li>
                <li><Link href="/dashboard/calculator/pumping" className="text-gray-400 hover:text-primary-400 transition">Pompage Solaire</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Email: contact@greenenergy.com</li>
                <li>Tél: +33 1 23 45 67 89</li>
                <li>Adresse: 123 Rue Verte, Paris</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2025 Green Energy. Tous droits réservés.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="#" className="text-gray-400 hover:text-primary-400 transition">Mentions légales</Link>
              <Link href="#" className="text-gray-400 hover:text-primary-400 transition">Confidentialité</Link>
              <Link href="#" className="text-gray-400 hover:text-primary-400 transition">CGU</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
