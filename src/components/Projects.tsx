import { motion, useReducedMotion } from 'framer-motion'
import { projects } from '../data/siteData'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  const reducedMotion = useReducedMotion()
  return (
    <section className="projects section" id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <p className="eyebrow">Выбранное</p>
        <motion.h2 id="projects-title" initial={reducedMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.65 }}>Избранные проекты</motion.h2>
      </div>
      <div className="projects-grid">
        {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
    </section>
  )
}
