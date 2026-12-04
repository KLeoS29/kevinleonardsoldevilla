import React from "react"
import { withPrefix } from "gatsby"
import "./index.less"

/**
 * Renders the shared footer with the developer role and a home-page link.
 * @param {{role: string}} props
 */
export default function SiteFooter({ role }) {
  return (
    <footer className="site-footer">
      <div className="site-footer-row">
        <span>{role}</span>
        <a href={withPrefix("/#home")}>Back to top ↑</a>
      </div>
      <div className="site-footer-row site-footer-meta">
        <span>© 2026 Kevin Leonard Soldevilla. All rights reserved.</span>
        <span>Designed and built by me, with care.</span>
      </div>
    </footer>
  )
}
