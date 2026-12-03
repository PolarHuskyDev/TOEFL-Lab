import { SessionShell } from '@/components/session-shell'
import { TranslateToggle } from './Translate'

/** Shell for reading practice and review. Must be rendered inside a TranslateProvider. */
export function ReadingLayout({ title, subtitle, timer, onExit, children }) {
  return (
    <SessionShell
      title={title}
      subtitle={subtitle}
      actions={
        <>
          {timer}
          <TranslateToggle />
        </>
      }
      onExit={onExit}
    >
      {children}
    </SessionShell>
  )
}
