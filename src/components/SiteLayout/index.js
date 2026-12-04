import React from "react"
import { withPrefix } from "gatsby"
import portfolio from "../../data/portfolio.json"
import SiteHeader from "../SiteHeader"
import SiteFooter from "../SiteFooter"
import "./index.less"

/**
 * Renders the shared page shell and navigation for every site route.
 * @param {{children: React.ReactNode}} props
 */
export default function SiteLayout({ children }) {
  return (
    <>
      <a className="skip-link" href={withPrefix("/#main-content")}>
        Skip to content
      </a>
      <div className="site-shell">
        <SiteHeader navigation={portfolio.navigation} />
        {children}
        <SiteFooter role={portfolio.site.role} />
      </div>
    </>
  )
}
