'use client'

import { useState } from 'react'
import { Home, FileText, Calculator, User, LogOut, Sun, MapPin, Battery, Download } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function OffGridCalculator() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    projectName: '',
    location: '',
    dailyConsumption: '',
    autonomyDays: '3',
    batteryType: 'lithium',
    roofArea: ''
  })
  const [results, setResults] = useState<any>(null)

  const handleLogout = () => {
    router.push('/')
  }

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault()
    
    const dailyConsumption = parseFloat(formData.dailyConsumption) || 0
    const autonomyDays = parseFloat(formData.autonomyDays) || 3
    
    const batteryCapacity = (dailyConsumption * autonomyDays * 1.2) / 0.5 // Ah à 48V
    const systemPower = (dailyConsumption * 1.5) / 5 // kWc (5h équivalent soleil)
    const panels = Math.ceil(systemPower / 0.4)
    const annualProduction = systemPower * 1200
    const investment = systemPower * 3500 + batteryCapacity * 0.8
    const batteryWeight = formData.batteryType === 'lithium' ? batteryCapacity * 0.3 : batteryCapacity * 0.8
    
    setResults({
      systemPower: systemPower.toFixed(2),
      panels,
      batteryCapacity: batteryCapacity.toFixed(0),
      batteryWeight: batteryWeight.toFixed(0),
      annualProduction: annualProduction.toFixed(0),
      investment: investment.toFixed(0),
      autonomy: autonomyDays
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
              <div className="bg-yellow-600 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                <Sun className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Calcul Off-grid</h1>
                <p className="text-gray-600">Système autonome avec batteries</p>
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder="Ex: Site Isolé"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder="Ex: Alpes, France"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Consommation journalière (kWh)
                  </label>
                  <input
                    type="number"
                    value={formData.dailyConsumption}
                    onChange={(e) => setFormData({...formData, dailyConsumption: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder="Ex: 15"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Jours d'autonomie
                  </label>
                  <select
                    value={formData.autonomyDays}
                    onChange={(e) => setFormData({...formData, autonomyDays: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  >
                    <option value="1">1 jour</option>
                    <option value="2">2 jours</option>
                    <option value="3">3 jours</option>
                    <option value="5">5 jours</option>
                    <option value="7">7 jours</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Battery className="inline h-4 w-4 mr-1" />
                    Type de batterie
                  </label>
                  <select
                    value={formData.batteryType}
                    onChange={(e) => setFormData({...formData, batteryType: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  >
                    <option value="lithium">Lithium (recommandé)</option>
                    <option value="lead">Plomb-acide</option>
                    <option value="gel">Gel</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Surface disponible (m²)
                  </label>
                  <input
                    type="number"
                    value={formData.roofArea}
                    onChange={(e) => setFormData({...formData, roofArea: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder="Ex: 40"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-600 text-white py-3 rounded-lg font-semibold hover:bg-yellow-700 transition hover-lift"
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
                      <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Puissance système</span>
                        <span className="text-xl font-bold text-yellow-600">{results.systemPower} kWc</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Nombre de panneaux</span>
                        <span className="text-xl font-bold text-gray-900">{results.panels}</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Capacité batteries</span>
                        <span className="text-xl font-bold text-yellow-600">{results.batteryCapacity} Ah</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Poids batteries</span>
                        <span className="text-xl font-bold text-gray-900">{results.batteryWeight} kg</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Production annuelle</span>
                        <span className="text-xl font-bold text-yellow-600">{results.annualProduction} kWh</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Autonomie</span>
                        <span className="text-xl font-bold text-green-600">{results.autonomy} jours</span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Investissement total</span>
                        <span className="text-xl font-bold text-gray-900">{results.investment} €</span>
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition hover-lift flex items-center justify-center">
                    <Download className="h-5 w-5 mr-2" />
                    Télécharger le rapport PDF
                  </button>

                  <button 
                    onClick={() => router.push('/dashboard/projects')}
                    className="w-full bg-yellow-600 text-white py-3 rounded-lg font-semibold hover:bg-yellow-700 transition hover-lift"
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
