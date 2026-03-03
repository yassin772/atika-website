import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'green' | 'cream' | 'dark'
  className?: string
}

export function Badge({ children, variant = 'green', className }: BadgeProps) {
  const variants = {
    green: 'bg-atika-green/10 text-atika-green border border-atika-green/20',
    cream: 'bg-atika-cream text-atika-dark border border-atika-gray',
    dark: 'bg-atika-dark text-atika-cream',
  }

  return (
    <span className={cn('inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-wide', variants[variant], className)}>
      {children}
    </span>
  )
}
