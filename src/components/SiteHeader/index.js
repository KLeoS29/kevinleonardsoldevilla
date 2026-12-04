import React from "react"
import { withPrefix } from "gatsby"
import "./index.less"

/**
 * Renders prefix-aware links to the portfolio's home-page sections.
 * @param {{navigation: Array<{label: string, target: string, externalMark?: boolean}>}} props
 */
export default function SiteHeader({ navigation }) {
  return (
    <header className="site-header">
      <a className="wordmark" href={withPrefix("/#home")} aria-label="Portfolio, back to top">
        KEVIN LEONARD SOLDEVILLA / LFT
      </a>
      <nav className="site-nav" aria-label="Main navigation">
        {navigation.map(item => (
          <a key={item.target} href={withPrefix(`/#${item.target}`)}>
            {item.label}
            {item.externalMark && <span aria-hidden="true"> ↗</span>}
          </a>
        ))}
      </nav>
    </header>
  )
}
