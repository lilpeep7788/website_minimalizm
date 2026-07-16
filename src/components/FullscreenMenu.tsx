import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { navigation } from '../data/siteData'

type FullscreenMenuProps = {
  isOpen: boolean
  onClose: () => void
}

export function FullscreenMenu({ isOpen, onClose }: FullscreenMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!isOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.aside
          className="fullscreen-menu"
          aria-modal="true"
          aria-label="Меню сайта"
          role="dialog"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="menu-topline">
            <span className="wordmark wordmark--light">AURELIA HOMES</span>
            <button ref={closeRef} className="menu-button menu-button--light" type="button" aria-label="Закрыть меню" onClick={onClose}>
              <X aria-hidden="true" size={25} strokeWidth={1.2} />
            </button>
          </div>
          <nav className="fullscreen-nav" aria-label="Навигация в меню">
            {navigation.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={onClose}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                {item.label}
              </motion.a>
            ))}
          </nav>
          <p className="menu-caption">Архитектура и строительство</p>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  )
}
