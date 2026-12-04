import React from "react"
import { withPrefix } from "gatsby"
import "./index.less"

/**
 * Renders clear not-found guidance and a prefix-aware return link.
 */
export default function NotFoundSection() {
  const homeUrl = withPrefix("/#home")

  return (
    <main id="main-content" className="not-found-main">
      <section className="not-found-section" aria-labelledby="not-found-title">
        <div className="not-found-primary">
          <p className="not-found-index">NAVIGATION / DEAD END</p>
          <p className="not-found-code" aria-hidden="true">404.</p>
          <h1 id="not-found-title">Page not found.</h1>
          <p className="not-found-description">
            The page you&apos;re looking for isn&apos;t here. It may have moved, or the link may be
            out of date.
          </p>
          <a className="not-found-link" href={withPrefix("/#home")}>
            Back to homepage
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </a>
        </div>
        <aside className="not-found-aside" aria-labelledby="not-found-aside-title">
          <h2 id="not-found-aside-title" className="not-found-aside-title">
            A SMALL DETOUR
          </h2>
          <p className="not-found-aside-copy">
            Good experiences make it easy to find your way back. Let&apos;s pick up from the
            beginning.
          </p>
          <dl className="not-found-details">
            <div>
              <dt>REQUEST</dt>
              <dd>NOT FOUND</dd>
            </div>
            <div>
              <dt>NEXT STEP</dt>
              <dd>
                <a href={homeUrl}>
                  GO HOME <span aria-hidden="true">↗</span>
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </section>
    </main>
  )
}
