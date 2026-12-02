import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { TranslateToggle } from './Translate'

/**
 * Shell for reading practice and review. Narrow on phones, wide enough for two columns on tablets/desktop.
 * Must be rendered inside a TranslateProvider.
 */
export function ReadingLayout({ title, subtitle, timer, onExit, children }) {
  return (
    <div className="mx-auto flex h-(--app-height) max-w-md flex-col md:max-w-5xl">
      <header className="flex items-center gap-2 border-b px-2 py-2">
        <Button variant="ghost" size="icon" aria-label="Back to home" onClick={onExit}>
          <ArrowLeft />
        </Button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{title}</p>
          {subtitle && <p className="truncate text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        {timer}
        <TranslateToggle />
        <ThemeToggle />
      </header>
      {children}
    </div>
  )
}
