'use client'

import { Home, FileText, Calculator, User, LogOut, Sun, Zap, Droplet, PlusCircle, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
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
            <Link href="/dashboard" className="flex items-center px-4 py-3 bg-primary-50 text-primary-700 rounded-lg font-medium transition">
              <Home className="h-5 w-5 mr-3" />
              Accueil
            </Link>
            <Link href="/dashboard/projects" className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition">
              <FileText className="h-5 w-5 mr-3" />
              Mes projets
            </Link>
            <Link href="/dashboard/calculator" className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition">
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
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bienvenue sur votre tableau de bord</h1>
          <p className="text-gray-600">Gérez vos projets solaires et créez de nouvelles notes de calcul</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 animate-slide-up hover-lift">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-primary-600" />
              </div>
              <span className="text-primary-600 text-sm font-semibold">+12%</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">8</h3>
            <p className="text-gray-600">Projets actifs</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 animate-slide-up hover-lift" style={{animationDelay: '0.1s'}}>
            <div className="flex items-center justify-between mb-4">
              <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center">
                <Sun className="h-6 w-6 text-yellow-600" />
              </div>
              <span className="text-yellow-600 text-sm font-semibold">+8%</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">245 kWh</h3>
            <p className="text-gray-600">Production mensuelle</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 animate-slide-up hover-lift" style={{animationDelay: '0.2s'}}>
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <span className="text-green-600 text-sm font-semibold">+24%</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">1,850 €</h3>
            <p className="text-gray-600">Économies totales</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 animate-slide-up" style={{animationDelay: '0.3s'}}>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Actions rapides</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/dashboard/calculator/ongrid" className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-lg p-6 text-white hover-lift group">
              <Zap className="h-10 w-10 mb-4 group-hover:scale-110 transition" />
              <h3 className="text-xl font-bold mb-2">Calcul On-grid</h3>
              <p className="text-primary-100">Créer un nouveau calcul connecté au réseau</p>
              <div className="mt-4 flex items-center">
                <span className="font-semibold">Commencer</span>
                <PlusCircle className="h-5 w-5 ml-2" />
              </div>
            </Link>

            <Link href="/dashboard/calculator/offgrid" className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl shadow-lg p-6 text-white hover-lift group">
              <Sun className="h-10 w-10 mb-4 group-hover:scale-110 transition" />
              <h3 className="text-xl font-bold mb-2">Calcul Off-grid</h3>
              <p className="text-yellow-100">Dimensionner un système autonome</p>
              <div className="mt-4 flex items-center">
                <span className="font-semibold">Commencer</span>
                <PlusCircle className="h-5 w-5 ml-2" />
              </div>
            </Link>

            <Link href="/dashboard/calculator/pumping" className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white hover-lift group">
              <Droplet className="h-10 w-10 mb-4 group-hover:scale-110 transition" />
              <h3 className="text-xl font-bold mb-2">Pompage Solaire</h3>
              <p className="text-blue-100">Calculer un système de pompage</p>
              <div className="mt-4 flex items-center">
                <span className="font-semibold">Commencer</span>
                <PlusCircle className="h-5 w-5 ml-2" />
              </div>
            </Link>
          </div>
        </div>

        {/* Recent Projects */}
        <div className="animate-slide-up" style={{animationDelay: '0.4s'}}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Projets récents</h2>
            <Link href="/dashboard/projects" className="text-primary-600 hover:text-primary-700 font-semibold">
              Voir tous →
            </Link>
          </div>
          
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Nom du projet</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Puissance</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">Installation Résidentielle A</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                      On-grid
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">6.5 kWc</td>
                  <td className="px-6 py-4 text-gray-600">24/10/2025</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Terminé
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">Pompage Agricole B</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      Pompage
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">3.2 kWc</td>
                  <td className="px-6 py-4 text-gray-600">22/10/2025</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      En cours
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">Site Isolé C</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      Off-grid
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">4.8 kWc</td>
                  <td className="px-6 py-4 text-gray-600">20/10/2025</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Terminé
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
