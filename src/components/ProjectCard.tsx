import { ArrowUpRight } from 'lucide-react'
import type { projects } from '../data/siteData'

type Project = (typeof projects)[number]

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card project-card--${project.size}`}>
      <a className="project-image" href="#contact" aria-label={`Обсудить проект «${project.title}»`}>
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
      </a>
      <div className="project-meta">
        <div>
          <h3>{project.title}</h3>
          <p>{project.location} <span>·</span> {project.type} <span>·</span> {project.note}</p>
        </div>
        <a className="project-arrow" href="#contact" aria-label={`Обсудить «${project.title}»`}>
          <ArrowUpRight aria-hidden="true" size={19} strokeWidth={1.25} />
        </a>
      </div>
    </article>
  )
}
