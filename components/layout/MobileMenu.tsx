'use client'

import Link from 'next/link'
import { X } from 'lucide-react'
import * as Dialog from '@radix-ui/react-dialog'
import { LazyMotion, domAnimation, m, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

interface NavLink {
  label: string
  href: string
}

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  links: NavLink[]
  pathname: string
}

const overlayVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1 },
}

const contentVariants = {
  hidden:  { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.2, ease: 'easeOut' } },
  exit:    { opacity: 0, scale: 0.96, transition: { duration: 0.15 } },
}

const linkVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.3, ease: 'easeOut' },
  }),
}

export function MobileMenu({ open, onClose, links, pathname }: MobileMenuProps) {
  return (
    <LazyMotion features={domAnimation}>
    <Dialog.Root open={open} onOpenChange={(v) => !v && onClose()}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <m.div
                className="fixed inset-0 z-[60] bg-black/20"
                variants={overlayVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                transition={{ duration: 0.2 }}
              />
            </Dialog.Overlay>

            <Dialog.Content asChild>
              <m.div
                className="fixed inset-0 z-[70] flex flex-col overflow-hidden px-6 py-6"
                style={{ background: '#070B18' }}
                variants={contentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <div className="ember-leak-r bottom-0 h-[28%] opacity-40" aria-hidden="true" />

                <div className="relative mb-12 flex items-center justify-between">
                  <img
                    src="/images/alvis-lockup-light.png"
                    alt="Alvis Marketing Agency"
                    className="h-8 w-auto"
                    decoding="async"
                  />
                  <button
                    onClick={onClose}
                    aria-label="Close menu"
                    className="flex h-11 w-11 items-center justify-center rounded-full text-text"
                    style={{ border: '1px solid #1E2942' }}
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Nav links */}
                <nav className="relative flex flex-1 flex-col gap-2">
                  {links.map((link, i) => (
                    <m.div
                      key={link.href}
                      custom={i}
                      variants={linkVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className={cn(
                          'block text-display-md font-display font-bold py-2 transition-colors duration-200',
                          pathname === link.href ? 'text-accent' : 'text-text hover:text-accent',
                        )}
                      >
                        {link.label}
                      </Link>
                    </m.div>
                  ))}
                </nav>

                {/* Bottom CTA */}
                <m.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.3 } }}
                  className="relative border-t border-border pt-8"
                >
                  <Button href="/contact" variant="primary" size="lg" withArrow className="w-full">
                    Let&apos;s Talk
                  </Button>
                </m.div>
              </m.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
    </LazyMotion>
  )
}
