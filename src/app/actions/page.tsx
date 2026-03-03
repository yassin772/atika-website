import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight } from 'lucide-react'
import { Section, SectionTitle } from '@/components/ui/Section'
import { Badge } from '@/components/ui/Badge'
import { actions } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Nos actions',
  description: 'Maraudes, collecte de vêtements, cagnotte — découvrez toutes les actions d\'ATIKA.',
}

const iconMap: Record<string, string> = {
  maraude: '/atika/actions/maraude.svg',
  collecte: '/atika/actions/collecte.svg',
  cagnotte: '/atika/actions/cagnotte.svg',
}

export default function ActionsPage() {
  return (
    <>
      <section className="bg-atika-dark text-atika-cream py-24 text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="text-atika-green text-sm tracking-widest uppercase mb-4">Actions</p>
          <h1 className="font-serif text-5xl md:text-7xl font-semibold mb-6">Nos engagements</h1>
          <p className="text-atika-cream/70 text-lg">
            Trois axes d'action concrets, menés chaque semaine par nos bénévoles.
          </p>
        </div>
      </section>

      <Section>
        <div className="flex flex-col gap-8">
          {actions.map((action, i) => (
            <Link
              key={action.slug}
              href={`/actions/${action.slug}`}
              className={`group flex flex-col md:flex-row gap-8 items-center rounded-3xl overflow-hidden border border-atika-gray/50 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-atika-green ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="bg-atika-dark/5 flex items-center justify-center p-12 md:w-64 md:h-56 shrink-0">
                <Image src={iconMap[action.slug]} alt={action.title} width={100} height={100} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="p-8 flex-1">
                <Badge variant="green" className="mb-3">{action.emoji} {action.title}</Badge>
                <h2 className="font-serif text-3xl font-semibold text-atika-dark mb-3">{action.subtitle}</h2>
                <p className="text-atika-dark/60 leading-relaxed mb-4 max-w-xl">{action.description}</p>
                <span className="inline-flex items-center gap-1 text-atika-green font-medium text-sm group-hover:gap-2 transition-all">
                  Découvrir <ChevronRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  )
}
