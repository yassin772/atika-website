'use client'

import { useState } from 'react'
import { CheckCircle2, Heart, Users, Star } from 'lucide-react'
import { Section, SectionTitle } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const steps = [
  { icon: <Heart size={20} />, title: 'Remplissez le formulaire', desc: 'Partagez vos disponibilités et motivations.' },
  { icon: <Users size={20} />, title: 'Prise de contact', desc: "Notre équipe vous contacte sous 48h pour un échange." },
  { icon: <Star size={20} />, title: 'Bienvenue !', desc: "Vous rejoignez l'équipe et participez à votre première action." },
]

export default function BenevolePage() {
  const [form, setForm] = useState({ nom: '', email: '', tel: '', message: '', dispo: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, type: 'benevole' }),
    })
    setLoading(false)
    setSent(true)
  }

  return (
    <>
      <section className="bg-atika-dark text-atika-cream py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <p className="text-atika-green text-sm tracking-widest uppercase mb-4">Bénévolat</p>
          <h1 className="font-serif text-5xl md:text-7xl font-semibold mb-6">
            Rejoignez l'aventure
          </h1>
          <p className="text-atika-cream/70 text-lg max-w-2xl mx-auto">
            Vous avez du cœur, du temps et l'envie d'agir ? ATIKA a besoin de vous. Chaque bénévole compte.
          </p>
        </div>
      </section>

      {/* Steps */}
      <Section>
        <SectionTitle eyebrow="Comment ça marche ?" title="3 étapes simples" center />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, i) => (
            <div key={step.title} className="text-center">
              <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-atika-green/10 text-atika-green mb-4">
                {step.icon}
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-atika-green text-white text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-atika-dark mb-2">{step.title}</h3>
              <p className="text-sm text-atika-dark/60">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="max-w-2xl mx-auto">
          {sent ? (
            <div className="bg-atika-green/10 border border-atika-green/30 rounded-2xl p-10 text-center">
              <CheckCircle2 size={40} className="text-atika-green mx-auto mb-4" />
              <h3 className="font-serif text-3xl font-semibold text-atika-dark mb-2">Merci !</h3>
              <p className="text-atika-dark/70">Votre demande a bien été reçue. Nous vous contacterons très vite 💚</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-atika-gray/50 shadow-sm p-8 space-y-6">
              <h2 className="font-serif text-2xl font-semibold text-atika-dark">Formulaire de bénévolat</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="nom" className="block text-sm font-medium text-atika-dark mb-1.5">
                    Nom & Prénom *
                  </label>
                  <input
                    id="nom" required type="text"
                    value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-atika-gray text-atika-dark bg-atika-cream/50 focus:outline-none focus:ring-2 focus:ring-atika-green text-sm"
                    placeholder="Marie Dupont"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-atika-dark mb-1.5">
                    Email *
                  </label>
                  <input
                    id="email" required type="email"
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-atika-gray text-atika-dark bg-atika-cream/50 focus:outline-none focus:ring-2 focus:ring-atika-green text-sm"
                    placeholder="marie@email.fr"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="tel" className="block text-sm font-medium text-atika-dark mb-1.5">
                  Téléphone
                </label>
                <input
                  id="tel" type="tel"
                  value={form.tel} onChange={e => setForm({ ...form, tel: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-atika-gray text-atika-dark bg-atika-cream/50 focus:outline-none focus:ring-2 focus:ring-atika-green text-sm"
                  placeholder="06 XX XX XX XX"
                />
              </div>

              <div>
                <label htmlFor="dispo" className="block text-sm font-medium text-atika-dark mb-1.5">
                  Disponibilités *
                </label>
                <select
                  id="dispo" required
                  value={form.dispo} onChange={e => setForm({ ...form, dispo: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-atika-gray text-atika-dark bg-atika-cream/50 focus:outline-none focus:ring-2 focus:ring-atika-green text-sm"
                >
                  <option value="">Choisissez vos disponibilités</option>
                  <option>Semaine (soirs)</option>
                  <option>Week-end</option>
                  <option>Semaine + Week-end</option>
                  <option>Occasionnellement</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-atika-dark mb-1.5">
                  Votre motivation (optionnel)
                </label>
                <textarea
                  id="message" rows={4}
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-atika-gray text-atika-dark bg-atika-cream/50 focus:outline-none focus:ring-2 focus:ring-atika-green text-sm resize-none"
                  placeholder="Parlez-nous de vous et de vos motivations..."
                />
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
                {loading ? 'Envoi...' : 'Envoyer ma candidature 💚'}
              </Button>
            </form>
          )}
        </div>
      </Section>
    </>
  )
}
