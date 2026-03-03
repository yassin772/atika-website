import type { Metadata } from 'next'
import { Section } from '@/components/ui/Section'

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
}

export default function ConfidentialitePage() {
  return (
    <Section>
      <div className="max-w-2xl mx-auto">
        <h1 className="font-serif text-4xl font-semibold text-atika-dark mb-8">Politique de confidentialité</h1>
        <div className="space-y-8 text-atika-dark/70 text-sm leading-relaxed">
          <div>
            <h2 className="font-serif text-xl font-semibold text-atika-dark mb-3">Données collectées</h2>
            <p>ATIKA collecte uniquement les données que vous nous transmettez volontairement via nos formulaires (nom, email, téléphone, message). Ces données sont utilisées exclusivement pour répondre à vos demandes.</p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-atika-dark mb-3">Durée de conservation</h2>
            <p>Vos données sont conservées le temps nécessaire au traitement de votre demande, et au maximum 3 ans à compter de notre dernier contact.</p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-atika-dark mb-3">Vos droits</h2>
            <p>Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Pour exercer ces droits, contactez-nous à : association.atika@outlook.fr</p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-atika-dark mb-3">Cookies</h2>
            <p>Ce site n'utilise pas de cookies de tracking. Seuls des cookies techniques essentiels au fonctionnement du site peuvent être utilisés.</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
