'use client'

import { Home, FileText, Calculator, User, LogOut, Sun, Search, Filter, Eye, Edit, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Projects() {
  const router = useRouter()

  const handleLogout = () => {
    router.push('/')
  }

  const projects = [
    { id: 1, name: 'Installation Résidentielle A', type: 'On-grid', power: '6.5 kWc', date: '24/10/2025', status: 'Terminé' },
    { id: 2, name: 'Pompage Agricole B', type: 'Pompage', power: '3.2 kWc', date: '22/10/2025', status: 'En cours' },
    { id: 3, name: 'Site Isolé C', type: 'Off-grid', power: '4.8 kWc', date: '20/10/2025', status: 'Terminé' },
    { id: 4, name: 'Ferme Solaire D', type: 'On-grid', power: '12.0 kWc', date: '18/10/2025', status: 'Terminé' },
    { id: 5, name: 'Irrigation E', type: 'Pompage', power: '5.5 kWc', date: '15/10/2025', status: 'En cours' },
    { id: 6, name: 'Chalet Montagne F', type: 'Off-grid', power: '3.0 kWc', date: '12/10/2025', status: 'Terminé' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex">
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
            <Link href="/dashboard/projects" className="flex items-center px-4 py-3 bg-primary-50 text-primary-700 rounded-lg font-medium transition">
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

      <main className="ml-64 flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes projets</h1>
            <p className="text-gray-600">Gérez tous vos projets solaires en un seul endroit</p>
          </div>

          {/* Search and Filter */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-8 animate-slide-up">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher un projet..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <button className="flex items-center px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                <Filter className="h-5 w-5 mr-2" />
                Filtrer
              </button>
              <Link href="/dashboard/calculator" className="flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition">
                Nouveau projet
              </Link>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div 
                key={project.id} 
                className="bg-white rounded-xl shadow-md overflow-hidden hover-lift animate-slide-up"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className={`h-2 ${
                  project.type === 'On-grid' ? 'bg-primary-600' :
                  project.type === 'Off-grid' ? 'bg-yellow-600' :
                  'bg-blue-600'
                }`}></div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      project.type === 'On-grid' ? 'bg-primary-100 text-primary-800' :
                      project.type === 'Off-grid' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {project.type}
                    </span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Puissance:</span>
                      <span className="font-semibold text-gray-900">{project.power}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-semibold text-gray-900">{project.date}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Statut:</span>
                      <span className={`font-semibold ${
                        project.status === 'Terminé' ? 'text-green-600' : 'text-yellow-600'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center px-4 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition">
                      <Eye className="h-4 w-4 mr-2" />
                      Voir
                    </button>
                    <button className="flex items-center justify-center px-4 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="flex items-center justify-center px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stats Summary */}
          <div className="grid md:grid-cols-3 gap-6 mt-8 animate-slide-up" style={{animationDelay: '0.6s'}}>
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-sm font-medium text-gray-600 mb-2">Total projets</h3>
              <p className="text-3xl font-bold text-gray-900">{projects.length}</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-sm font-medium text-gray-600 mb-2">En cours</h3>
              <p className="text-3xl font-bold text-yellow-600">
                {projects.filter(p => p.status === 'En cours').length}
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-sm font-medium text-gray-600 mb-2">Terminés</h3>
              <p className="text-3xl font-bold text-green-600">
                {projects.filter(p => p.status === 'Terminé').length}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
