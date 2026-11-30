import { createContext, useContext } from 'react'

export const ConfirmContext = createContext(null)

/**
 * Returns `confirm(options) => Promise<boolean>`, a styled replacement for window.confirm.
 * options: { title, description?, confirmText?, cancelText?, destructive? }
 */
export function useConfirm() {
  const confirm = useContext(ConfirmContext)
  if (!confirm) throw new Error('useConfirm must be used inside <ConfirmProvider>')
  return confirm
}
