import React from "react"
import "./index.less"

/**
 * Renders the developer's expertise as accessible expandable panels.
 * @param {{data: object, revealClass: Function}} props
 */
export default function ExpertiseSection({ data, revealClass }) {
  const [expandedIndex, setExpandedIndex] = React.useState(0)

  return (
    <section
      className="expertise-section page-section"
      id="expertise"
      aria-labelledby="expertise-title"
    >
      <div
        className={`section-heading expertise-heading ${revealClass("expertise-heading")}`}
        data-reveal-key="expertise-heading"
      >
        <p className="section-index">{data.index}</p>
        <div>
          <h2 id="expertise-title">{data.title}</h2>
          <p className="section-intro">{data.intro}</p>
        </div>
      </div>
      <div
        className={`expertise-accordion ${revealClass("expertise-accordion")}`}
        data-reveal-key="expertise-accordion"
      >
        {data.groups.map((group, index) => {
          const isExpanded = expandedIndex === index
          const buttonId = `expertise-button-${index + 1}`
          const panelId = `expertise-panel-${index + 1}`

          return (
            <article className="expertise-item" key={group.title}>
              <button
                className="expertise-toggle"
                id={buttonId}
                type="button"
                aria-expanded={isExpanded}
                aria-controls={panelId}
                onClick={() => setExpandedIndex(isExpanded ? -1 : index)}
              >
                <span className="expertise-number">{String(index + 1).padStart(2, "0")}</span>
                <span>{group.title}</span>
                <span className="expertise-icon" aria-hidden="true">
                  {isExpanded ? "×" : "+"}
                </span>
              </button>
              <div
                className={`expertise-panel ${isExpanded ? "expertise-panel--open" : ""}`}
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!isExpanded}
              >
                <div className="expertise-panel-inner">
                  <p>{group.description}</p>
                  <div className="expertise-skills">
                    <span className="skills-label">Technologies</span>
                    <ul>
                      {group.skills.map(skill => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                  {group.examples && (
                    <div className="expertise-skills">
                      <span className="skills-label">Project examples</span>
                      <ul>
                        {group.examples.map(example => (
                          <li key={example}>{example}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
