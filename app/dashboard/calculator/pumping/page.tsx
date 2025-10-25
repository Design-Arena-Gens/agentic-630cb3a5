'use client'

import { useState } from 'react'
import { Home, FileText, Calculator, User, LogOut, Sun, MapPin, Droplet, Download } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function PumpingCalculator() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    projectName: '',
    location: '',
    dailyWaterNeed: '',
    pumpingHeight: '',
    wellDepth: '',
    pipeLength: ''
  })
  const [results, setResults] = useState<any>(null)

  const handleLogout = () => {
    router.push('/')
  }

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault()
    
    const dailyWaterNeed = parseFloat(formData.dailyWaterNeed) || 0 // m3/jour
    const pumpingHeight = parseFloat(formData.pumpingHeight) || 0 // m
    const wellDepth = parseFloat(formData.wellDepth) || 0 // m
    const pipeLength = parseFloat(formData.pipeLength) || 0 // m
    
    // Calculs hydrauliques
    const totalHead = pumpingHeight + wellDepth + (pipeLength * 0.01) // HMT totale
    const flow = dailyWaterNeed / 8 // m3/h (8h de pompage moyen)
    const hydraulicPower = (flow * totalHead * 9.81 * 1000) / 3600 // W
    const pumpPower = hydraulicPower / 0.6 // W (rendement pompe 60%)
    const systemPower = (pumpPower * 1.3) / 1000 // kWc (facteur de sécurité)
    const panels = Math.ceil(systemPower / 0.4)
    const dailyEnergy = pumpPower * 8 / 1000 // kWh/jour
    const annualEnergy = dailyEnergy * 365
    const investment = systemPower * 3000 + pumpPower * 1.5
    const waterCostSaving = dailyWaterNeed * 0.5 * 365 // économies annuelles
    
    setResults({
      systemPower: systemPower.toFixed(2),
      pumpPower: (pumpPower / 1000).toFixed(2),
      panels,
      flow: flow.toFixed(2),
      totalHead: totalHead.toFixed(1),
      dailyEnergy: dailyEnergy.toFixed(1),
      annualEnergy: annualEnergy.toFixed(0),
      investment: investment.toFixed(0),
      waterCostSaving: waterCostSaving.toFixed(0)
    })
  }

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

      <main className="ml-64 flex-1 p-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <div className="flex items-center mb-4">
              <Link href="/dashboard/calculator" className="text-gray-500 hover:text-gray-700">
                ← Retour
              </Link>
            </div>
            <div className="flex items-center mb-4">
              <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                <Droplet className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Calcul Pompage Solaire</h1>
                <p className="text-gray-600">Système de pompage d'eau solaire</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: Pompage Agricole"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: Provence, France"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Droplet className="inline h-4 w-4 mr-1" />
                    Besoin journalier en eau (m³)
                  </label>
                  <input
                    type="number"
                    value={formData.dailyWaterNeed}
                    onChange={(e) => setFormData({...formData, dailyWaterNeed: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: 50"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hauteur de refoulement (m)
                  </label>
                  <input
                    type="number"
                    value={formData.pumpingHeight}
                    onChange={(e) => setFormData({...formData, pumpingHeight: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: 20"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Profondeur du puits (m)
                  </label>
                  <input
                    type="number"
                    value={formData.wellDepth}
                    onChange={(e) => setFormData({...formData, wellDepth: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: 30"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Longueur de tuyauterie (m)
                  </label>
                  <input
                    type="number"
                    value={formData.pipeLength}
                    onChange={(e) => setFormData({...formData, pipeLength: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: 100"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition hover-lift"
                >
                  Calculer
                </button>
              </form>
            </div>

            <div className="animate-slide-up" style={{animationDelay: '0.2s'}}>
              {results ? (
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Résultats</h2>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Puissance système</span>
                        <span className="text-xl font-bold text-blue-600">{results.systemPower} kWc</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Puissance pompe</span>
                        <span className="text-xl font-bold text-gray-900">{results.pumpPower} kW</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Nombre de panneaux</span>
                        <span className="text-xl font-bold text-blue-600">{results.panels}</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Débit</span>
                        <span className="text-xl font-bold text-gray-900">{results.flow} m³/h</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                        <span className="text-gray-700 font-medium">HMT totale</span>
                        <span className="text-xl font-bold text-blue-600">{results.totalHead} m</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Consommation journalière</span>
                        <span className="text-xl font-bold text-gray-900">{results.dailyEnergy} kWh</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Consommation annuelle</span>
                        <span className="text-xl font-bold text-blue-600">{results.annualEnergy} kWh</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Investissement</span>
                        <span className="text-xl font-bold text-gray-900">{results.investment} €</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Économies annuelles</span>
                        <span className="text-xl font-bold text-green-600">{results.waterCostSaving} €</span>
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition hover-lift flex items-center justify-center">
                    <Download className="h-5 w-5 mr-2" />
                    Télécharger le rapport PDF
                  </button>

                  <button 
                    onClick={() => router.push('/dashboard/projects')}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition hover-lift"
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
