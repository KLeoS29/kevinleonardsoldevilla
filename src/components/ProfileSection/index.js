import React from "react"
import "./index.less"

/**
 * Renders the developer profile, animated metrics, and supplied summary.
 * @param {{data: object, displayedMetrics: string[], metricsRef: object,
 * revealClass: Function}} props
 */
export default function ProfileSection({ data, displayedMetrics, metricsRef, revealClass }) {
  return (
    <section className="profile-section page-section" id="about">
      <p className="section-index">{data.index}</p>
      <div
        className={`profile-content ${revealClass("profile-content")}`}
        data-reveal-key="profile-content"
      >
        <h2>{data.title}</h2>
        <p className="profile-kicker">{data.kicker}</p>
        <p className="profile-lead">{data.lead}</p>
        {data.copy.map(paragraph => (
          <p className="profile-copy" key={paragraph}>
            {paragraph}
          </p>
        ))}
        <div className="profile-metrics" ref={metricsRef}>
          {data.metrics.map((metric, index) => (
            <div className="profile-metric" key={metric.label}>
              <strong aria-hidden="true">{displayedMetrics[index]}</strong>
              <span className="visually-hidden">
                {metric.value} {metric.label}
              </span>
              <span aria-hidden="true">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
