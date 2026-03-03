'use client'

import { useState } from 'react'
import { Mail, Instagram, MapPin, CheckCircle2 } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { siteConfig } from '@/lib/config'

export default function ContactPage() {
  const [form, setForm] = useState({ nom: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, type: 'contact' }),
    })
    setLoading(false)
    setSent(true)
  }

  return (
    <>
      <section className="bg-atika-dark text-atika-cream py-24 text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="text-atika-green text-sm tracking-widest uppercase mb-4">Contact</p>
          <h1 className="font-serif text-5xl md:text-7xl font-semibold mb-6">Parlons-nous</h1>
          <p className="text-atika-cream/70 text-lg">Une question, un projet, une idée ? Nous sommes là.</p>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Info */}
          <div>
            <h2 className="font-serif text-3xl font-semibold text-atika-dark mb-8">Retrouvez-nous</h2>
            <div className="space-y-6">
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-4 group">
                <div className="p-3 rounded-xl bg-atika-green/10 text-atika-green group-hover:bg-atika-green group-hover:text-white transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-atika-dark/50 mb-0.5">Email</p>
                  <p className="text-atika-dark font-medium text-sm">{siteConfig.email}</p>
                </div>
              </a>

              <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="p-3 rounded-xl bg-atika-green/10 text-atika-green group-hover:bg-atika-green group-hover:text-white transition-colors">
                  <Instagram size={20} />
                </div>
                <div>
                  <p className="text-xs text-atika-dark/50 mb-0.5">Instagram</p>
                  <p className="text-atika-dark font-medium text-sm">@asso.atika</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-atika-green/10 text-atika-green">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs text-atika-dark/50 mb-0.5">Localisation</p>
                  <p className="text-atika-dark font-medium text-sm">{siteConfig.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 bg-atika-green/5 border border-atika-green/20 rounded-2xl">
              <p className="font-serif text-lg italic text-atika-dark">
                "{siteConfig.slogan}"
              </p>
            </div>
          </div>

          {/* Form */}
          <div>
            {sent ? (
              <div className="bg-atika-green/10 border border-atika-green/30 rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center">
                <CheckCircle2 size={40} className="text-atika-green mb-4" />
                <h3 className="font-serif text-3xl font-semibold text-atika-dark mb-2">Message envoyé !</h3>
                <p className="text-atika-dark/60">Nous vous répondrons dans les plus brefs délais.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-atika-gray/50 shadow-sm p-8 space-y-5">
                <div>
                  <label htmlFor="c-nom" className="block text-sm font-medium text-atika-dark mb-1.5">Nom *</label>
                  <input
                    id="c-nom" required type="text"
                    value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-atika-gray bg-atika-cream/50 text-atika-dark focus:outline-none focus:ring-2 focus:ring-atika-green text-sm"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-sm font-medium text-atika-dark mb-1.5">Email *</label>
                  <input
                    id="c-email" required type="email"
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-atika-gray bg-atika-cream/50 text-atika-dark focus:outline-none focus:ring-2 focus:ring-atika-green text-sm"
                    placeholder="votre@email.fr"
                  />
                </div>
                <div>
                  <label htmlFor="c-msg" className="block text-sm font-medium text-atika-dark mb-1.5">Message *</label>
                  <textarea
                    id="c-msg" required rows={5}
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-atika-gray bg-atika-cream/50 text-atika-dark focus:outline-none focus:ring-2 focus:ring-atika-green text-sm resize-none"
                    placeholder="Votre message..."
                  />
                </div>
                <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
                  {loading ? 'Envoi...' : 'Envoyer le message'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </Section>
    </>
  )
}
