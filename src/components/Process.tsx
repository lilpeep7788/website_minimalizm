import { motion, useReducedMotion } from 'framer-motion'
import { stages } from '../data/siteData'

export function Process() {
  const reducedMotion = useReducedMotion()
  return (
    <section className="process section" aria-labelledby="process-title">
      <div className="section-heading process-heading">
        <p className="eyebrow">Процесс</p>
        <motion.h2 id="process-title" initial={reducedMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.65 }}>От идеи до<br />готового дома</motion.h2>
      </div>
      <ol className="process-list">
        {stages.map((stage) => (
          <li key={stage}>
            <p>{stage}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
