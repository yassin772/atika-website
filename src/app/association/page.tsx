import type { Metadata } from 'next'
import { Heart, Target, Eye, Leaf } from 'lucide-react'
import { Section, SectionTitle } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: "L'association",
  description: "Découvrez ATIKA, notre mission, nos valeurs et notre histoire.",
}

const values = [
  { icon: <Heart size={22} />, title: 'Solidarité', description: "Nous croyons que personne ne devrait être laissé de côté. La solidarité est notre moteur." },
  { icon: <Target size={22} />, title: 'Humanité', description: "Chaque personne que nous rencontrons mérite d'être traitée avec dignité et respect." },
  { icon: <Eye size={22} />, title: 'Transparence', description: "Nous rendons compte de chaque euro dépensé et partageons régulièrement nos résultats." },
  { icon: <Leaf size={22} />, title: 'Espoir', description: "Nous agissons avec la conviction que les choses peuvent s'améliorer, un geste à la fois." },
]

export default function AssociationPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-atika-dark text-atika-cream py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <p className="text-atika-green text-sm tracking-widest uppercase mb-4">Notre histoire</p>
          <h1 className="font-serif text-5xl md:text-7xl font-semibold mb-6 leading-tight">
            Qui sommes-nous ?
          </h1>
          <p className="text-atika-cream/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            ATIKA est une association née d'un désir simple : agir concrètement pour les personnes les plus vulnérables de notre société.
          </p>
        </div>
      </section>

      {/* Mission */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionTitle
              eyebrow="Notre mission"
              title="Agir avec le cœur"
            />
            <div className="space-y-4 text-atika-dark/70 leading-relaxed">
              <p>
                Fondée par une équipe de bénévoles engagés, ATIKA œuvre au quotidien pour apporter aide et réconfort aux personnes en situation de précarité. Nos actions sont simples, directes et ancrées dans le terrain.
              </p>
              <p>
                Chaque semaine, nos bénévoles sillonnent les rues pour distribuer repas, vêtements et produits d'hygiène, mais aussi et surtout pour offrir un moment d'échange et d'humanité.
              </p>
              <p className="font-serif text-xl italic text-atika-dark">
                "La noblesse de notre cœur est notre espoir 💚"
              </p>
            </div>
          </div>
          <div className="bg-atika-green/10 rounded-3xl p-12 flex items-center justify-center">
            <div className="text-center">
              <div className="font-serif text-7xl font-semibold text-atika-green mb-2">ATIKA</div>
              <div className="text-atika-dark/50 text-sm tracking-widest uppercase">Solidarité · Humanité · Espoir</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section dark>
        <SectionTitle eyebrow="Nos valeurs" title="Ce qui nous guide" center light />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div key={v.title} className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="p-2.5 rounded-lg bg-atika-green/20 text-atika-green w-fit mb-4">
                {v.icon}
              </div>
              <h3 className="font-serif text-2xl font-semibold text-atika-cream mb-2">{v.title}</h3>
              <p className="text-atika-cream/60 text-sm leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Transparency */}
      <Section>
        <SectionTitle eyebrow="Transparence" title="Comment sont utilisés vos dons ?" center />
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {[
              { label: 'Alimentation & repas', pct: 45, color: 'bg-atika-green' },
              { label: 'Vêtements & hygiène', pct: 30, color: 'bg-atika-green/70' },
              { label: 'Matériel & logistique', pct: 15, color: 'bg-atika-green/50' },
              { label: 'Communication', pct: 10, color: 'bg-atika-green/30' },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-atika-dark/70">{item.label}</span>
                  <span className="font-medium text-atika-dark">{item.pct}%</span>
                </div>
                <div className="h-3 bg-atika-gray rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-atika-dark/50 mt-8">
            Chiffres indicatifs — rapport annuel disponible sur demande.
          </p>
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-atika-dark py-16 text-center text-atika-cream">
        <div className="container mx-auto px-4 max-w-xl">
          <h2 className="font-serif text-4xl font-semibold mb-4">Rejoignez ATIKA</h2>
          <p className="text-atika-cream/60 mb-8">Ensemble, nous pouvons faire encore plus.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href="/benevole" variant="primary" size="lg">Devenir bénévole</Button>
            <Button href="/don" variant="outline" size="lg">Faire un don</Button>
          </div>
        </div>
      </section>
    </>
  )
}
