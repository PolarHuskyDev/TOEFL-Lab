import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'

/**
 * Full-height shell shared by listening, reading and writing sessions:
 * a full-width header bar (same look as the home header) and a centered body.
 */
export function SessionShell({ title, subtitle, actions, onExit, bodyClassName, children }) {
  return (
    <div className="flex h-(--app-height) flex-col">
      <header className="shrink-0 border-b">
        <div className="mx-auto flex h-14 w-full max-w-7xl items-center gap-3 px-4 lg:px-6">
          <Button variant="ghost" size="icon" aria-label="Back to home" onClick={onExit}>
            <ArrowLeft />
          </Button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{title}</p>
            {subtitle && <p className="truncate text-xs text-muted-foreground">{subtitle}</p>}
          </div>
          {actions}
          <ThemeToggle />
        </div>
      </header>
      <div className={cn('mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col', bodyClassName)}>{children}</div>
    </div>
  )
}
