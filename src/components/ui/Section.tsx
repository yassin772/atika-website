import { cn } from '@/lib/utils'

interface SectionProps {
  className?: string
  children: React.ReactNode
  dark?: boolean
  id?: string
}

export function Section({ className, children, dark, id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-16 md:py-24',
        dark ? 'bg-atika-dark text-atika-cream' : 'bg-atika-cream',
        className
      )}
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {children}
      </div>
    </section>
  )
}

interface SectionTitleProps {
  eyebrow?: string
  title: string
  description?: string
  center?: boolean
  light?: boolean
  className?: string
}

export function SectionTitle({ eyebrow, title, description, center, light, className }: SectionTitleProps) {
  return (
    <div className={cn('mb-12', center && 'text-center', className)}>
      {eyebrow && (
        <p className={cn('text-sm font-medium tracking-widest uppercase mb-3', light ? 'text-atika-green' : 'text-atika-green')}>
          {eyebrow}
        </p>
      )}
      <h2 className={cn('font-serif text-3xl md:text-5xl font-semibold leading-tight', light ? 'text-atika-cream' : 'text-atika-dark')}>
        {title}
      </h2>
      {description && (
        <p className={cn('mt-4 text-base md:text-lg max-w-2xl leading-relaxed', center && 'mx-auto', light ? 'text-atika-cream/70' : 'text-atika-dark/70')}>
          {description}
        </p>
      )}
    </div>
  )
}
