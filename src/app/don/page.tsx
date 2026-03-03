import type { Metadata } from 'next'
import { Heart, Shield, ChevronDown } from 'lucide-react'
import { Section, SectionTitle } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Faire un don',
  description: 'Soutenez les actions d\'ATIKA par un don. Chaque euro aide directement les personnes dans le besoin.',
}

const faqs = [
  { q: 'Mon don est-il défiscalisable ?', a: 'ATIKA est une association loi 1901. Selon votre statut fiscal, vos dons peuvent ouvrir droit à réduction d\'impôt. Renseignez-vous auprès de votre administration fiscale.' },
  { q: 'Comment est utilisé mon don ?', a: 'Vos dons financent directement l\'achat de nourriture, de vêtements et de produits d\'hygiène distribués lors de nos maraudes. La quasi-totalité va au terrain.' },
  { q: 'Puis-je faire un don régulier ?', a: 'Oui ! HelloAsso vous permet de mettre en place un don mensuel automatique. C\'est la meilleure façon de nous aider sur le long terme.' },
  { q: 'Comment recevoir un reçu fiscal ?', a: 'Après votre don sur HelloAsso, vous recevrez automatiquement un reçu par email que vous pourrez utiliser pour votre déclaration d\'impôts.' },
]

export default function DonPage() {
  return (
    <>
      <section className="bg-atika-dark text-atika-cream py-24 text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-5xl mb-6">💚</div>
          <h1 className="font-serif text-5xl md:text-7xl font-semibold mb-6">Faire un don</h1>
          <p className="text-atika-cream/70 text-lg max-w-xl mx-auto">
            Votre générosité se transforme directement en repas, vêtements et moments d'humanité partagés.
          </p>
        </div>
      </section>

      <Section>
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-3xl border border-atika-gray/50 shadow-lg p-10 mb-8">
            <Shield size={32} className="text-atika-green mx-auto mb-4" />
            <h2 className="font-serif text-3xl font-semibold text-atika-dark mb-3">Donner en toute sécurité</h2>
            <p className="text-atika-dark/60 mb-8 leading-relaxed">
              Vos dons sont traités via <strong>HelloAsso</strong>, une plateforme 100% sécurisée dédiée aux associations. Sans frais pour ATIKA.
            </p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {['5 €', '10 €', '20 €', '30 €', '50 €', 'Libre'].map((amount) => (
                <a
                  key={amount}
                  href={siteConfig.helloasso}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 rounded-xl border-2 border-atika-gray hover:border-atika-green hover:bg-atika-green/5 text-atika-dark font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-atika-green"
                >
                  {amount}
                </a>
              ))}
            </div>

            <Button href={siteConfig.helloasso} variant="primary" size="lg" className="w-full" external>
              <Heart size={18} /> Faire un don sur HelloAsso
            </Button>
          </div>

          {/* Adhesion */}
          <div className="bg-atika-darker text-atika-cream rounded-2xl p-8 border border-white/10 text-left">
            <h3 className="font-serif text-2xl font-semibold mb-2">Adhérer à l'association</h3>
            <p className="text-atika-cream/60 text-sm mb-6 leading-relaxed">
              Devenez membre officiel d'ATIKA et soutenez l'association de manière pérenne. L'adhésion annuelle vous donne voix au chapitre lors de nos assemblées.
            </p>
            <Button href={siteConfig.adhesion} variant="outline" size="md" external>
              Adhérer à ATIKA
            </Button>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section dark>
        <SectionTitle eyebrow="FAQ" title="Vos questions" center light />
        <div className="max-w-2xl mx-auto space-y-4">
          {faqs.map((faq) => (
            <details key={faq.q} className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <summary className="flex items-center justify-between gap-4 p-6 cursor-pointer list-none text-atika-cream font-medium select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-atika-green">
                {faq.q}
                <ChevronDown size={16} className="shrink-0 group-open:rotate-180 transition-transform text-atika-green" />
              </summary>
              <div className="px-6 pb-6 text-sm text-atika-cream/60 leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </Section>
    </>
  )
}
