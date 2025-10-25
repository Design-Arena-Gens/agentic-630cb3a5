'use client'

import { useState } from 'react'
import { Sun, Mail, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 flex items-center justify-center p-4">
      <div className="relative w-full max-w-md animate-fade-in">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
          <div className="flex justify-center mb-8">
            <div className="bg-primary-600 w-16 h-16 rounded-2xl flex items-center justify-center">
              <Sun className="h-10 w-10 text-white" />
            </div>
          </div>

          {!submitted ? (
            <>
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">Mot de passe oublié?</h2>
              <p className="text-center text-gray-600 mb-8">
                Entrez votre email et nous vous enverrons un lien pour réinitialiser votre mot de passe
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                      placeholder="votre.email@exemple.com"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition hover-lift"
                >
                  Envoyer le lien
                </button>
              </form>
            </>
          ) : (
            <div className="text-center">
              <div className="bg-primary-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="h-10 w-10 text-primary-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Email envoyé!</h2>
              <p className="text-gray-600 mb-8">
                Vérifiez votre boîte de réception. Nous avons envoyé un lien de réinitialisation à <strong>{email}</strong>
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-primary-600 hover:text-primary-700 font-semibold"
              >
                Renvoyer l'email
              </button>
            </div>
          )}

          <div className="mt-8 text-center">
            <Link href="/auth/signin" className="text-sm text-gray-500 hover:text-gray-700 transition flex items-center justify-center">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour à la connexion
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
