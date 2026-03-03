import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Heart, Users, Package, Sparkles, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Section, SectionTitle } from '@/components/ui/Section'
import { siteConfig, actions, actualites } from '@/lib/config'

export const metadata: Metadata = {
  title: `ATIKA — ${siteConfig.tagline}`,
  description: siteConfig.description,
}

const actionIcons = { maraude: '/atika/actions/maraude.svg', collecte: '/atika/actions/collecte.svg', cagnotte: '/atika/actions/cagnotte.svg' }

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative bg-atika-dark overflow-hidden min-h-[92vh] flex items-center">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-atika-green/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-atika-green/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-atika-green/10 via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4 max-w-6xl relative">
          <div className="max-w-3xl py-24">
            <Badge variant="green" className="mb-6 text-sm py-1.5 px-4">
              Solidarité · Humanité · Espoir
            </Badge>

            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-atika-cream font-semibold leading-[1.05] mb-8">
              Ensemble,<br />
              <span className="text-atika-green italic">agissons</span><br />
              pour l'humain
            </h1>

            <p className="font-serif text-xl md:text-2xl italic text-atika-cream/60 mb-10 leading-relaxed">
              "{siteConfig.slogan}"
            </p>

            <div className="flex flex-wrap gap-4">
              <Button href="/don" variant="primary" size="lg" external>
                <Heart size={18} />
                Faire un don
              </Button>
              <Button href="/benevole" variant="outline" size="lg">
                Devenir bénévole
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-atika-cream/30 text-xs">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-atika-green/50" />
        </div>
      </section>

      {/* STATS BAND */}
      <section className="bg-atika-green py-10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-4xl md:text-5xl font-semibold">{stat.value}</p>
                <p className="text-sm mt-1 text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIONS */}
      <Section>
        <SectionTitle
          eyebrow="Nos actions"
          title="Ce que nous faisons"
          description="Chaque semaine, nos bénévoles se mobilisent pour apporter aide et réconfort aux personnes qui en ont besoin."
          center
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {actions.map((action) => (
            <Link
              key={action.slug}
              href={`/actions/${action.slug}`}
              className="group block rounded-2xl overflow-hidden bg-white border border-atika-gray/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-atika-green"
            >
              <div className="bg-atika-dark/5 flex items-center justify-center p-8 h-48">
                <Image
                  src={actionIcons[action.slug as keyof typeof actionIcons]}
                  alt={action.title}
                  width={96}
                  height={96}
                  className="w-24 h-24 group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <p className="text-2xl mb-1">{action.emoji}</p>
                <h3 className="font-serif text-2xl font-semibold text-atika-dark mb-2">{action.title}</h3>
                <p className="text-sm text-atika-dark/60 leading-relaxed mb-4">{action.subtitle}</p>
                <span className="inline-flex items-center gap-1 text-atika-green text-sm font-medium group-hover:gap-2 transition-all">
                  En savoir plus <ChevronRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* HOW TO HELP */}
      <Section dark>
        <SectionTitle
          eyebrow="Comment aider ?"
          title="Rejoignez le mouvement"
          description="Il y a mille façons de soutenir ATIKA. Choisissez celle qui vous ressemble."
          center
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <Heart size={28} />,
              title: 'Donner',
              description: 'Un don, même petit, finance directement nos actions : repas, vêtements, matériel de maraude.',
              cta: 'Faire un don',
              href: '/don',
            },
            {
              icon: <Users size={28} />,
              title: 'Rejoindre',
              description: 'Devenez bénévole et participez à nos maraudes, collectes et événements solidaires.',
              cta: 'Devenir bénévole',
              href: '/benevole',
            },
            {
              icon: <Sparkles size={28} />,
              title: 'Partager',
              description: 'Parlez de nous autour de vous, partagez nos publications et amplifiez notre impact.',
              cta: 'Suivre sur Instagram',
              href: siteConfig.instagram,
            },
          ].map((item) => (
            <div key={item.title} className="p-8 rounded-2xl border border-white/10 bg-white/5 flex flex-col items-start gap-4">
              <div className="p-3 rounded-xl bg-atika-green/20 text-atika-green">
                {item.icon}
              </div>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-atika-cream mb-2">{item.title}</h3>
                <p className="text-atika-cream/60 text-sm leading-relaxed">{item.description}</p>
              </div>
              <Button href={item.href} variant="ghost" size="sm" className="text-atika-green hover:bg-atika-green/10 mt-auto" external={item.href.startsWith('http')}>
                {item.cta} <ArrowRight size={14} />
              </Button>
            </div>
          ))}
        </div>
      </Section>

      {/* ACTUALITES */}
      <Section>
        <div className="flex items-end justify-between mb-12">
          <SectionTitle
            eyebrow="Actualités"
            title="Les dernières nouvelles"
          />
          <Button href="/actualites" variant="outline" size="sm" className="hidden md:inline-flex shrink-0 mb-1">
            Toutes les actus <ArrowRight size={14} />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {actualites.map((actu) => (
            <article key={actu.slug} className="group rounded-2xl overflow-hidden bg-white border border-atika-gray/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="bg-gradient-to-br from-atika-green/20 to-atika-green/5 h-40 flex items-center justify-center">
                <div className="text-4xl">{actu.category === 'Maraude' ? '🌙' : actu.category === 'Collecte' ? '👕' : '💚'}</div>
              </div>
              <div className="p-6">
                <Badge variant="green" className="mb-3">{actu.category}</Badge>
                <h3 className="font-serif text-xl font-semibold text-atika-dark mb-2 leading-snug">{actu.title}</h3>
                <p className="text-sm text-atika-dark/60 leading-relaxed mb-4">{actu.excerpt}</p>
                <p className="text-xs text-atika-dark/40">{actu.date}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Button href="/actualites" variant="outline">Toutes les actualités</Button>
        </div>
      </Section>

      {/* CTA FINAL */}
      <section className="bg-atika-green py-20 text-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4">
            Prêt à faire la différence ?
          </h2>
          <p className="text-white/80 mb-8 text-lg">
            Chaque geste compte. Rejoignez les centaines de personnes qui font confiance à ATIKA.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href="/don" variant="dark" size="lg">
              <Heart size={18} /> Faire un don
            </Button>
            <Button href="/benevole" size="lg" className="bg-white text-atika-green hover:bg-atika-cream border-0">
              Devenir bénévole
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
