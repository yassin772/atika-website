import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { CheckCircle2, Clock, Package, ArrowLeft } from 'lucide-react'
import { Section, SectionTitle } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { actions, siteConfig } from '@/lib/config'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return actions.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const action = actions.find((a) => a.slug === params.slug)
  if (!action) return { title: 'Action introuvable' }
  return {
    title: action.title,
    description: action.description,
  }
}

const iconMap: Record<string, string> = {
  maraude: '/atika/actions/maraude.svg',
  collecte: '/atika/actions/collecte.svg',
  cagnotte: '/atika/actions/cagnotte.svg',
}

export default function ActionDetailPage({ params }: Props) {
  const action = actions.find((a) => a.slug === params.slug)
  if (!action) notFound()

  return (
    <>
      <section className="bg-atika-dark text-atika-cream py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <Button href="/actions" variant="ghost" size="sm" className="text-atika-cream/60 hover:text-atika-green mb-8 -ml-2">
            <ArrowLeft size={14} /> Toutes les actions
          </Button>
          <div className="flex flex-col md:flex-row items-start gap-10">
            <div className="flex-1">
              <Badge variant="green" className="mb-4">{action.emoji} {action.title}</Badge>
              <h1 className="font-serif text-4xl md:text-6xl font-semibold leading-tight mb-4">{action.subtitle}</h1>
              <p className="text-atika-cream/70 text-lg leading-relaxed">{action.description}</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-8 flex items-center justify-center w-full md:w-56 h-48 shrink-0">
              <Image src={iconMap[action.slug]} alt={action.title} width={96} height={96} />
            </div>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Frequency */}
          <div className="bg-white rounded-2xl border border-atika-gray/50 p-6 shadow-sm">
            <div className="flex items-center gap-2 text-atika-green mb-3">
              <Clock size={18} />
              <span className="text-sm font-medium tracking-wider uppercase">Fréquence</span>
            </div>
            <p className="text-atika-dark font-medium">{action.frequency}</p>
          </div>

          {/* Needs */}
          <div className="bg-white rounded-2xl border border-atika-gray/50 p-6 shadow-sm">
            <div className="flex items-center gap-2 text-atika-green mb-3">
              <Package size={18} />
              <span className="text-sm font-medium tracking-wider uppercase">Besoins</span>
            </div>
            <ul className="space-y-1.5">
              {action.needs.map((need) => (
                <li key={need} className="flex items-center gap-2 text-sm text-atika-dark/70">
                  <CheckCircle2 size={13} className="text-atika-green shrink-0" />
                  {need}
                </li>
              ))}
            </ul>
          </div>

          {/* How to help */}
          <div className="bg-atika-green rounded-2xl p-6 text-white">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 size={18} />
              <span className="text-sm font-medium tracking-wider uppercase">Comment aider ?</span>
            </div>
            <p className="text-sm text-white/90 leading-relaxed">{action.howToHelp}</p>
          </div>
        </div>

        {/* CTAs */}
        <div className="mt-12 flex flex-wrap gap-4 justify-center">
          <Button href="/benevole" variant="primary" size="lg">Participer en tant que bénévole</Button>
          <Button href={siteConfig.helloasso} variant="outline" size="lg" external>Faire un don pour cette action</Button>
        </div>
      </Section>
    </>
  )
}
