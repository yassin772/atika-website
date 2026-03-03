import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center text-center px-4">
      <div>
        <p className="font-serif text-8xl text-atika-green mb-4">404</p>
        <h1 className="font-serif text-3xl font-semibold text-atika-dark mb-4">Page introuvable</h1>
        <p className="text-atika-dark/60 mb-8">Cette page n'existe pas ou a été déplacée.</p>
        <Button href="/" variant="primary">Retour à l'accueil</Button>
      </div>
    </div>
  )
}
