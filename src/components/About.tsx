import { motion, useReducedMotion } from 'framer-motion'

export function About() {
  const reducedMotion = useReducedMotion()
  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="section-intro about-intro">
        <p className="eyebrow">О нас</p>
        <div>
          <motion.h2 id="about-title" initial={reducedMotion ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            Мы создаём современные частные дома, в которых архитектура, интерьер и окружающее пространство работают как единое целое.
          </motion.h2>
          <p className="body-copy">От первой идеи до завершения строительства мы формируем продуманный дом, отражающий образ жизни его владельцев.</p>
        </div>
        <figure className="about-media reveal-media">
          <img src="/images/about-courtyard.png" alt="Современный дом с оливковым деревом во внутреннем дворе" loading="lazy" />
        </figure>
      </div>
    </section>
  )
}
