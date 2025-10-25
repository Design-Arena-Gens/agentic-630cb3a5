'use client'

import { Home, FileText, Calculator, User, LogOut, Sun, Zap, Droplet } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function CalculatorSelector() {
  const router = useRouter()

  const handleLogout = () => {
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg fixed h-full">
        <div className="p-6">
          <div className="flex items-center mb-8">
            <Sun className="h-8 w-8 text-primary-600" />
            <span className="ml-2 text-xl font-bold text-gray-900">Green Energy</span>
          </div>

          <nav className="space-y-2">
            <Link href="/dashboard" className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition">
              <Home className="h-5 w-5 mr-3" />
              Accueil
            </Link>
            <Link href="/dashboard/projects" className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition">
              <FileText className="h-5 w-5 mr-3" />
              Mes projets
            </Link>
            <Link href="/dashboard/calculator" className="flex items-center px-4 py-3 bg-primary-50 text-primary-700 rounded-lg font-medium transition">
              <Calculator className="h-5 w-5 mr-3" />
              Nouveau calcul
            </Link>
            <Link href="/dashboard/profile" className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition">
              <User className="h-5 w-5 mr-3" />
              Profil
            </Link>
            <button 
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <LogOut className="h-5 w-5 mr-3" />
              Déconnexion
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 p-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Nouveau calcul</h1>
            <p className="text-gray-600">Choisissez le type de calcul que vous souhaitez effectuer</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* On-grid Calculator */}
            <Link href="/dashboard/calculator/ongrid" className="group">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover-lift transition-all">
                <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-8 text-white">
                  <Zap className="h-16 w-16 mb-4 group-hover:scale-110 transition" />
                  <h2 className="text-2xl font-bold">On-grid</h2>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">
                    Système connecté au réseau électrique. Idéal pour les installations résidentielles et commerciales avec revente de surplus.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></div>
                      Dimensionnement panneaux solaires
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></div>
                      Calcul de production
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></div>
                      Estimation économies
                    </li>
                  </ul>
                  <div className="mt-6">
                    <span className="text-primary-600 font-semibold group-hover:text-primary-700">
                      Commencer le calcul →
                    </span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Off-grid Calculator */}
            <Link href="/dashboard/calculator/offgrid" className="group">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover-lift transition-all">
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-8 text-white">
                  <Sun className="h-16 w-16 mb-4 group-hover:scale-110 transition" />
                  <h2 className="text-2xl font-bold">Off-grid</h2>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">
                    Système autonome avec batteries. Parfait pour les sites isolés sans accès au réseau électrique.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2"></div>
                      Dimensionnement complet
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2"></div>
                      Calcul batteries
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2"></div>
                      Autonomie énergétique
                    </li>
                  </ul>
                  <div className="mt-6">
                    <span className="text-yellow-600 font-semibold group-hover:text-yellow-700">
                      Commencer le calcul →
                    </span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Pumping Calculator */}
            <Link href="/dashboard/calculator/pumping" className="group">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover-lift transition-all">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-8 text-white">
                  <Droplet className="h-16 w-16 mb-4 group-hover:scale-110 transition" />
                  <h2 className="text-2xl font-bold">Pompage</h2>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">
                    Système de pompage solaire. Idéal pour l'irrigation agricole et l'approvisionnement en eau.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                      Dimensionnement pompe
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                      Calcul débit
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                      Hauteur manométrique
                    </li>
                  </ul>
                  <div className="mt-6">
                    <span className="text-blue-600 font-semibold group-hover:text-blue-700">
                      Commencer le calcul →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Info Section */}
          <div className="mt-12 bg-white rounded-2xl shadow-lg p-8 animate-slide-up">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Besoin d'aide pour choisir?</h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">On-grid</h4>
                <p className="text-gray-600">
                  Pour les installations avec accès au réseau électrique et possibilité de revente d'électricité.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Off-grid</h4>
                <p className="text-gray-600">
                  Pour les sites isolés sans connexion au réseau, nécessitant un système autonome avec batteries.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Pompage</h4>
                <p className="text-gray-600">
                  Spécialement conçu pour les systèmes de pompage d'eau avec panneaux solaires.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
