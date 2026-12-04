import React from "react"
import { withPrefix } from "gatsby"
import "./index.less"

/**
 * Renders the introductory hero and uncropped local portrait.
 * @param {{data: object, revealClass: Function}} props
 */
export default function HeroSection({ data, revealClass }) {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div
        className={`hero-copy ${revealClass("hero-copy")}`}
        data-reveal-key="hero-copy"
      >
        <p className="eyebrow">{data.index}</p>
        <h1 id="hero-title">{data.title}</h1>
        <p className="hero-role">{data.role}</p>
        <p className="hero-summary">{data.summary}</p>
        <div className="hero-actions">
          {data.actions.map(action => (
            <a
              className={`text-button ${action.style === "dark" ? "text-button--dark" : ""}`}
              href={withPrefix(`/#${action.target}`)}
              key={action.target}
            >
              {action.label} <span aria-hidden="true">{action.symbol}</span>
            </a>
          ))}
        </div>
      </div>
      <figure
        className={`hero-portrait ${revealClass("hero-portrait")}`}
        data-reveal-key="hero-portrait"
      >
        <img
          src={withPrefix(data.portrait.src)}
          alt={data.portrait.alt}
        />
        <figcaption>{data.portrait.caption}</figcaption>
      </figure>
    </section>
  )
}
