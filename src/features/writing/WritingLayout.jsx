import { SessionShell } from '@/components/session-shell'

/** Shell for writing practice and review. */
export function WritingLayout({ title, subtitle, timer, onExit, children }) {
  return (
    <SessionShell title={title} subtitle={subtitle} actions={timer} onExit={onExit}>
      {children}
    </SessionShell>
  )
}
