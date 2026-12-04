import React from "react"
import "./index.less"

/**
 * Renders the developer's working principles and process.
 * @param {{data: object, revealClass: Function}} props
 */
export default function ApproachSection({ data, revealClass }) {
  return (
    <section
      className={`approach-section page-section ${revealClass("approach-content")}`}
      id="approach"
      aria-labelledby="approach-title"
      data-reveal-key="approach-content"
    >
      <header className="approach-heading">
        <p className="section-index">{data.index}</p>
        <h2 id="approach-title">{data.title}</h2>
      </header>
      <p className="approach-lead">{data.lead}</p>
      <ol className="approach-steps">
        {data.steps.map((step, index) => (
          <li key={step}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <p>{step}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
