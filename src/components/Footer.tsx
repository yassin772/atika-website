import Link from 'next/link'
import Image from 'next/image'
import { Heart, Mail, Instagram, MapPin } from 'lucide-react'
import { siteConfig } from '@/lib/config'

export function Footer() {
  return (
    <footer className="bg-atika-dark text-atika-cream/70">
      <div className="container mx-auto px-4 max-w-6xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Image src="/atika/logo.svg" alt="ATIKA" width={120} height={36} className="mb-4" />
            <p className="font-serif text-lg italic text-atika-cream/80 mb-4">
              "{siteConfig.slogan}"
            </p>
            <p className="text-sm leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-white/20 hover:border-atika-green hover:text-atika-green transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-atika-green"
                aria-label="Instagram ATIKA"
              >
                <Instagram size={16} />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="p-2 rounded-full border border-white/20 hover:border-atika-green hover:text-atika-green transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-atika-green"
                aria-label="Email ATIKA"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-atika-cream font-medium mb-4 text-sm tracking-widest uppercase">Navigation</h3>
            <ul className="flex flex-col gap-2 text-sm">
              {[
                { href: '/association', label: "L'association" },
                { href: '/actions', label: 'Nos actions' },
                { href: '/actualites', label: 'Actualités' },
                { href: '/benevole', label: 'Devenir bénévole' },
                { href: '/don', label: 'Faire un don' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-atika-green transition-colors focus-visible:outline-none focus-visible:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-atika-cream font-medium mb-4 text-sm tracking-widest uppercase">Contact</h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail size={14} className="mt-0.5 text-atika-green shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-atika-green transition-colors break-all">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 text-atika-green shrink-0" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Instagram size={14} className="mt-0.5 text-atika-green shrink-0" />
                <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-atika-green transition-colors">
                  @asso.atika
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="flex items-center gap-1.5">
            Fait avec <Heart size={12} className="text-atika-green fill-atika-green" /> par l'équipe ATIKA — {new Date().getFullYear()}
          </p>
          <div className="flex items-center gap-4">
            <Link href="/mentions-legales" className="hover:text-atika-green transition-colors">Mentions légales</Link>
            <Link href="/confidentialite" className="hover:text-atika-green transition-colors">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
