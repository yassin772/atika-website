import type { Metadata } from 'next'
import { Section, SectionTitle } from '@/components/ui/Section'
import { Badge } from '@/components/ui/Badge'
import { actualites } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Actualités',
  description: 'Les dernières nouvelles d\'ATIKA : maraudes, collectes et actions solidaires.',
}

const emojiMap: Record<string, string> = {
  Maraude: '🌙',
  Collecte: '👕',
  Association: '💚',
}

export default function ActualitesPage() {
  return (
    <>
      <section className="bg-atika-dark text-atika-cream py-24 text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="text-atika-green text-sm tracking-widest uppercase mb-4">Blog</p>
          <h1 className="font-serif text-5xl md:text-7xl font-semibold mb-6">Actualités</h1>
          <p className="text-atika-cream/70 text-lg">Restez informés de nos actions et événements.</p>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {actualites.map((actu) => (
            <article key={actu.slug} className="bg-white rounded-2xl border border-atika-gray/50 shadow-sm overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              {/* Visual card header inspired by Instagram poster */}
              <div className="relative h-52 bg-gradient-to-br from-atika-dark to-atika-darker flex flex-col items-center justify-center gap-3 p-6 text-center">
                <div className="text-5xl">{emojiMap[actu.category] || '💚'}</div>
                <h2 className="font-serif text-xl font-semibold text-atika-cream leading-tight">{actu.title}</h2>
                <Badge variant="green">{actu.category}</Badge>
              </div>
              <div className="p-6">
                <p className="text-sm text-atika-dark/60 leading-relaxed mb-4">{actu.excerpt}</p>
                <p className="text-xs text-atika-dark/40">{actu.date}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
