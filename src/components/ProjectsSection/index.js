import React from "react"
import { withPrefix } from "gatsby"
import { paginateProjects } from "../../utils/pagination"
import ProjectCard from "../ProjectCard"
import "./index.less"

/**
 * Renders project cards and accessible page controls.
 * @param {{data: object, currentPage: number, pageSize: number, onPageChange: Function,
 * sectionRef: object, revealClass: Function}} props
 */
export default function ProjectsSection({
  data,
  currentPage,
  pageSize,
  onPageChange,
  sectionRef,
  revealClass,
}) {
  const [activeProjectIndex, setActiveProjectIndex] = React.useState(null)
  const projectModalRef = React.useRef(null)
  const projectContentRef = React.useRef(null)
  const modalCloseRef = React.useRef(null)
  const modalOpenerRef = React.useRef(null)
  const page = paginateProjects(data.items, currentPage, pageSize)
  const activeProject = activeProjectIndex === null ? null : data.items[activeProjectIndex]
  const activeProjectDetails =
    activeProject?.contributions || activeProject?.tags || []
  const isProjectModalOpen = activeProjectIndex !== null

  React.useEffect(() => {
    if (!isProjectModalOpen) {
      return undefined
    }

    const dialog = projectModalRef.current
    if (!dialog) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    if (typeof dialog.showModal === "function") {
      dialog.showModal()
    } else {
      dialog.setAttribute("open", "")
    }
    modalCloseRef.current?.focus()

    return () => {
      if (dialog.open && typeof dialog.close === "function") {
        dialog.close()
      } else {
        dialog.removeAttribute("open")
      }
      document.body.style.overflow = previousOverflow
      if (modalOpenerRef.current?.isConnected) {
        modalOpenerRef.current.focus()
      } else {
        sectionRef.current?.querySelector(".project-card")?.focus()
      }
    }
  }, [isProjectModalOpen, sectionRef])

  React.useEffect(() => {
    if (activeProjectIndex !== null) {
      projectContentRef.current?.scrollTo(0, 0)
    }
  }, [activeProjectIndex])

  /**
   * Opens a project detail dialog and remembers the card to restore focus to.
   * @param {number} projectIndex
   * @param {HTMLElement} trigger
   * @returns {void}
   */
  const openProject = (projectIndex, trigger) => {
    modalOpenerRef.current = trigger
    setActiveProjectIndex(projectIndex)
  }

  /**
   * Closes the project detail dialog.
   * @returns {void}
   */
  const closeProject = () => {
    setActiveProjectIndex(null)
  }

  return (
    <section className="projects-section page-section" id="projects" ref={sectionRef}>
      <div
        className={`section-heading projects-heading ${revealClass("projects-heading")}`}
        data-reveal-key="projects-heading"
      >
        <p className="section-index">{data.index}</p>
        <h2>{data.title}</h2>
        <p className="section-intro">{data.intro}</p>
      </div>
      <div className="projects-grid">
        {page.items.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            projectIndex={page.firstItem - 1 + index}
            onOpen={openProject}
            className={revealClass(project.id)}
            style={{ transitionDelay: `${index * 110}ms` }}
          />
        ))}
      </div>
      <nav className="project-pagination" aria-label="Project pages">
        <p className="project-count" aria-live="polite">
          Showing projects {page.firstItem}–{page.lastItem} of {page.items.length
            ? data.items.length
            : 0}
        </p>
        <div className="pagination-controls">
          <button
            type="button"
            className="pagination-direction"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous projects"
          >
            <span aria-hidden="true">←</span> Previous
          </button>
          <div className="pagination-pages">
            {Array.from({ length: page.pageCount }, (_, index) => {
              const number = index + 1
              return (
                <button
                  key={number}
                  type="button"
                  className="pagination-page"
                  onClick={() => onPageChange(number)}
                  aria-label={`Project page ${number}`}
                  aria-current={currentPage === number ? "page" : undefined}
                >
                  {number}
                </button>
              )
            })}
          </div>
          <button
            type="button"
            className="pagination-direction"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === page.pageCount}
            aria-label="Next projects"
          >
            Next <span aria-hidden="true">→</span>
          </button>
        </div>
      </nav>
      <dialog
        className="project-modal"
        ref={projectModalRef}
        aria-modal="true"
        aria-labelledby={activeProject ? "modal-title" : undefined}
        aria-describedby={activeProject ? "modal-summary" : undefined}
        onKeyDown={event => {
          if (event.key === "Escape") {
            event.preventDefault()
            closeProject()
          }
        }}
        onCancel={event => {
          event.preventDefault()
          closeProject()
        }}
        onClick={event => {
          if (event.target === event.currentTarget) {
            closeProject()
          }
        }}
      >
        {activeProject && (
          <div className="project-dialog">
            <div className="project-dialog-header">
              <button
                ref={modalCloseRef}
                className="modal-close"
                type="button"
                aria-label="Close project details"
                onClick={closeProject}
              >
                <span aria-hidden="true">×</span>
              </button>
              <p className="modal-kicker">
                {activeProject.number} / {activeProject.category}
              </p>
              <h2 id="modal-title">{activeProject.name}</h2>
            </div>
            <div className="project-dialog-content" ref={projectContentRef}>
              <img
                className="modal-image"
                src={withPrefix(activeProject.image)}
                alt=""
                loading="lazy"
              />
              <div className="modal-section">
                <h3>Overview</h3>
                <p id="modal-summary">{activeProject.description}</p>
              </div>
              <div className="modal-section">
                <h3>
                  {activeProject.contributions
                    ? "Selected contributions & responsibilities"
                    : "Project details"}
                </h3>
                <ul className="modal-contributions">
                  {activeProjectDetails.map(detail => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="modal-actions project-dialog-footer">
              <nav className="modal-navigation" aria-label="Browse project details">
                <button
                  className="page-button"
                  type="button"
                  onClick={() => setActiveProjectIndex(activeProjectIndex - 1)}
                  disabled={activeProjectIndex === 0}
                >
                  <span aria-hidden="true">←</span> Previous
                </button>
                <button
                  className="page-button"
                  type="button"
                  onClick={() => setActiveProjectIndex(activeProjectIndex + 1)}
                  disabled={activeProjectIndex === data.items.length - 1}
                >
                  Next <span aria-hidden="true">→</span>
                </button>
              </nav>
              {activeProject.url && /^https?:\/\//i.test(activeProject.url) && (
                <a
                  className="primary-link modal-live"
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View live site <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
