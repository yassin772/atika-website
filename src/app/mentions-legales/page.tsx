import type { Metadata } from 'next'
import { Section } from '@/components/ui/Section'

export const metadata: Metadata = {
  title: 'Mentions légales',
}

export default function MentionsLegalesPage() {
  return (
    <Section>
      <div className="max-w-2xl mx-auto prose prose-neutral">
        <h1 className="font-serif text-4xl font-semibold text-atika-dark mb-8">Mentions légales</h1>
        <div className="space-y-8 text-atika-dark/70 text-sm leading-relaxed">
          <div>
            <h2 className="font-serif text-xl font-semibold text-atika-dark mb-3">Éditeur du site</h2>
            <p>Association ATIKA<br />
            Adresse : [à compléter]<br />
            Email : association.atika@outlook.fr<br />
            SIRET / RNA : [à compléter]</p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-atika-dark mb-3">Hébergement</h2>
            <p>Ce site est hébergé par Vercel Inc., 340 Pine Street Suite 701, San Francisco, CA 94104.</p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-atika-dark mb-3">Propriété intellectuelle</h2>
            <p>L'ensemble des contenus de ce site (textes, images, illustrations) sont la propriété d'ATIKA. Toute reproduction est interdite sans autorisation préalable.</p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-atika-dark mb-3">Responsabilité</h2>
            <p>ATIKA ne saurait être tenu responsable des dommages directs ou indirects résultant de l'utilisation de ce site.</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
