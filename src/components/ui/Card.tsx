import { cn } from '@/lib/utils'

interface CardProps {
  className?: string
  children: React.ReactNode
  variant?: 'light' | 'dark' | 'green'
}

export function Card({ className, children, variant = 'light' }: CardProps) {
  const variants = {
    light: 'bg-white shadow-sm border border-atika-gray/50',
    dark: 'bg-atika-darker border border-white/10 text-atika-cream',
    green: 'bg-atika-green text-white',
  }

  return (
    <div className={cn('rounded-2xl p-6', variants[variant], className)}>
      {children}
    </div>
  )
}
