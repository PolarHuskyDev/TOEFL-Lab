import { cn } from '@/lib/utils'

/**
 * Shared layout for the Listening / Reading / Writing home screens:
 * the catalog (tests or playlists) on the left, the user's attempts in a sticky column on the right.
 */
export function HomeLayout({ main, aside }) {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="flex min-w-0 flex-col gap-8">{main}</div>
      <aside className="flex min-w-0 flex-col gap-8 lg:sticky lg:top-20">{aside}</aside>
    </div>
  )
}

export function HomeSection({ title, count, actions, className, children }) {
  return (
    <section className={cn('flex flex-col gap-3', className)}>
      <div className="flex min-h-8 items-center gap-2">
        <h2 className="text-sm font-medium text-muted-foreground">
          {title}
          {count > 0 && <span className="ml-1.5 tabular-nums text-muted-foreground/70">{count}</span>}
        </h2>
        {actions && <div className="ml-auto flex items-center gap-1">{actions}</div>}
      </div>
      {children}
    </section>
  )
}

export function EmptyState({ children }) {
  return <p className="rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">{children}</p>
}
