import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'

export function Hero() {
  const reducedMotion = useReducedMotion()
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-rail">
        <motion.p className="eyebrow" initial={reducedMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25 }}>
          Архитектура и строительство
        </motion.p>
        <motion.h1 id="hero-title" initial={reducedMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}>
          Дома,<br />созданные<br />вокруг вас
        </motion.h1>
        <a className="text-link hero-link" href="#contact">
          Обсудить проект <ArrowDownRight aria-hidden="true" size={17} strokeWidth={1.25} />
        </a>
      </div>
      <motion.figure className="hero-media" initial={reducedMotion ? false : { opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}>
        <img src="/images/hero-residence-architectural.png" alt="Современный частный дом с внутренним освещением и водной гладью" fetchPriority="high" />
      </motion.figure>
    </section>
  )
}
