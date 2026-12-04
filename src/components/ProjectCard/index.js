import React from "react"
import { withPrefix } from "gatsby"
import "./index.less"

/**
 * Renders a keyboard-operable project card that opens its detail dialog.
 * @param {{project: object, projectIndex: number, onOpen: Function,
 * className: string, style: object}} props
 */
export default function ProjectCard({ project, projectIndex, onOpen, className, style }) {
  /**
   * Opens project details when the card receives an activation key.
   * @param {KeyboardEvent} event
   * @returns {void}
   */
  const handleKeyDown = event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      onOpen(projectIndex, event.currentTarget)
    }
  }

  return (
    <article
      className={`project-card ${className}`}
      data-reveal-key={project.id}
      style={style}
      tabIndex={0}
      role="button"
      aria-haspopup="dialog"
      aria-label={`View details: ${project.name}`}
      onClick={event => onOpen(projectIndex, event.currentTarget)}
      onKeyDown={handleKeyDown}
    >
      <p className="project-kicker">
        {project.number} / {project.category}
      </p>
      <img
        className="project-image"
        src={withPrefix(project.image)}
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
      <div className="project-copy">
        <div className="project-title-row">
          <h3>{project.name}</h3>
          <span aria-hidden="true">↗</span>
        </div>
        <p>{project.description}</p>
        <ul className="project-tags" aria-label={`${project.name} project details`}>
          {project.tags.map(tag => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
