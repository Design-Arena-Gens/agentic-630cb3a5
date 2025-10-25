'use client'

import { useState } from 'react'
import { Home, FileText, Calculator, User, LogOut, Sun, MapPin, DollarSign, Zap, Download } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function OnGridCalculator() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    projectName: '',
    location: '',
    consumption: '',
    roofArea: '',
    budget: '',
    gridConnection: 'true'
  })
  const [results, setResults] = useState<any>(null)

  const handleLogout = () => {
    router.push('/')
  }

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Simulation de calculs
    const consumption = parseFloat(formData.consumption) || 0
    const roofArea = parseFloat(formData.roofArea) || 0
    
    const systemPower = Math.min(roofArea * 0.15, consumption / 1200) // kWc
    const annualProduction = systemPower * 1200 // kWh/an (moyenne France)
    const savings = annualProduction * 0.20 // euros/an
    const investment = systemPower * 2500 // euros
    const roi = investment / savings // années
    const panels = Math.ceil(systemPower / 0.4) // nombre de panneaux 400W
    
    setResults({
      systemPower: systemPower.toFixed(2),
      annualProduction: annualProduction.toFixed(0),
      savings: savings.toFixed(0),
      investment: investment.toFixed(0),
      roi: roi.toFixed(1),
      panels,
      co2Reduction: (annualProduction * 0.5).toFixed(0) // kg CO2/an
    })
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
            <div className="flex items-center mb-4">
              <Link href="/dashboard/calculator" className="text-gray-500 hover:text-gray-700">
                ← Retour
              </Link>
            </div>
            <div className="flex items-center mb-4">
              <div className="bg-primary-600 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Calcul On-grid</h1>
                <p className="text-gray-600">Système connecté au réseau électrique</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8 animate-slide-up">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Paramètres du projet</h2>
              
              <form onSubmit={handleCalculate} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom du projet
                  </label>
                  <input
                    type="text"
                    value={formData.projectName}
                    onChange={(e) => setFormData({...formData, projectName: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Ex: Installation Résidentielle"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="inline h-4 w-4 mr-1" />
                    Localisation
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Ex: Paris, France"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Zap className="inline h-4 w-4 mr-1" />
                    Consommation annuelle (kWh)
                  </label>
                  <input
                    type="number"
                    value={formData.consumption}
                    onChange={(e) => setFormData({...formData, consumption: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Ex: 5000"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Surface disponible (m²)
                  </label>
                  <input
                    type="number"
                    value={formData.roofArea}
                    onChange={(e) => setFormData({...formData, roofArea: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Ex: 30"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <DollarSign className="inline h-4 w-4 mr-1" />
                    Budget maximum (€)
                  </label>
                  <input
                    type="number"
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Ex: 15000"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition hover-lift"
                >
                  Calculer
                </button>
              </form>
            </div>

            {/* Results */}
            <div className="animate-slide-up" style={{animationDelay: '0.2s'}}>
              {results ? (
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Résultats</h2>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 bg-primary-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Puissance système</span>
                        <span className="text-xl font-bold text-primary-600">{results.systemPower} kWc</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Nombre de panneaux</span>
                        <span className="text-xl font-bold text-gray-900">{results.panels}</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-primary-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Production annuelle</span>
                        <span className="text-xl font-bold text-primary-600">{results.annualProduction} kWh</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Économies annuelles</span>
                        <span className="text-xl font-bold text-green-600">{results.savings} €</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-primary-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Investissement</span>
                        <span className="text-xl font-bold text-gray-900">{results.investment} €</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Retour sur investissement</span>
                        <span className="text-xl font-bold text-primary-600">{results.roi} ans</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Réduction CO₂</span>
                        <span className="text-xl font-bold text-green-600">{results.co2Reduction} kg/an</span>
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition hover-lift flex items-center justify-center">
                    <Download className="h-5 w-5 mr-2" />
                    Télécharger le rapport PDF
                  </button>

                  <button 
                    onClick={() => router.push('/dashboard/projects')}
                    className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition hover-lift"
                  >
                    Enregistrer le projet
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-2xl shadow-lg p-8 flex items-center justify-center h-full">
                  <div className="text-center">
                    <Calculator className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">Remplissez le formulaire et cliquez sur "Calculer" pour voir les résultats</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
