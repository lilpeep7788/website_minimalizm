import { motion, useReducedMotion } from 'framer-motion'
import { principles } from '../data/siteData'

export function Philosophy() {
  const reducedMotion = useReducedMotion()
  return (
    <section className="philosophy section" id="approach" aria-labelledby="philosophy-title">
      <div className="philosophy-lead">
        <p className="eyebrow eyebrow--light">Наш подход</p>
        <motion.h2 id="philosophy-title" initial={reducedMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.7 }}>Архитектура<br />без лишнего</motion.h2>
        <p>Мы ищем баланс между эстетикой, функцией и окружающей средой. Каждое решение должно иметь понятную причину и работать на комфорт будущего владельца.</p>
      </div>
      <div className="principles">
        {principles.map((principle) => (
          <article className="principle" key={principle.title}>
            <h3>{principle.title}</h3>
            <p>{principle.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
