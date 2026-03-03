'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, Heart } from 'lucide-react'
import { navLinks, siteConfig } from '@/lib/config'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 bg-atika-dark/95 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-4 max-w-6xl flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-atika-green rounded">
            <Image src="/atika/logo.svg" alt="ATIKA" width={120} height={36} priority />
          </Link>
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navigation principale">
            {navLinks.slice(0, -1).map((link) => (
              <Link key={link.href} href={link.href}
                className="px-3 py-2 text-sm text-atika-cream/80 hover:text-white hover:bg-white/5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-atika-green">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-3">
            <Button href="/don" variant="primary" size="sm">
              <Heart size={14} /> Faire un don
            </Button>
          </div>
          <button
            className="lg:hidden text-atika-cream p-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-atika-green"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden fixed inset-0 top-16 z-40 bg-atika-darker flex flex-col p-4 gap-1 overflow-y-auto">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}
              className={cn(
                'block px-4 py-4 text-base rounded-xl transition-colors',
                link.label === 'Faire un don'
                  ? 'bg-atika-green text-white font-medium mt-2 text-center'
                  : 'text-atika-cream/80 hover:text-white hover:bg-white/5'
              )}>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
