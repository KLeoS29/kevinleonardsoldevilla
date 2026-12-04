import React from "react"
import { withPrefix } from "gatsby"
import portfolio from "../data/portfolio.json"
import NotFoundSection from "../components/NotFoundSection"
import { createSeoMetadata } from "../utils/seo"

/**
 * Renders the branded not-found route with its dedicated mockup frame.
 */
export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      <a className="not-found-skip-link" href={withPrefix("/#main-content")}>
        Skip to content
      </a>
      <header className="not-found-header">
        <div className="not-found-frame">
          <a className="not-found-wordmark" href={withPrefix("/#home")}>
            FULL-STACK / PORTFOLIO
          </a>
          <p className="not-found-status">SYSTEM STATUS / 404</p>
        </div>
      </header>
      <NotFoundSection />
      <footer className="not-found-footer">
        <div className="not-found-frame">
          <span>{portfolio.site.role}</span>
          <span>Thoughtful engineering, clear direction.</span>
        </div>
      </footer>
    </div>
  )
}

/**
 * Adds non-indexable page metadata and social metadata for the not-found route.
 */
export function Head() {
  const metadata = createSeoMetadata({
    siteUrl: portfolio.site.url,
    pagePath: "/404.html",
    title: `${portfolio.site.name} — Page not found`,
    description: "The requested page could not be found. Return to the portfolio home page.",
    siteName: portfolio.site.name,
    image: portfolio.seo.image,
    personName: portfolio.site.name,
    jobTitle: portfolio.site.role,
  })

  return (
    <>
      <title>{metadata.title}</title>
      <link rel="icon" href={withPrefix("/favicon.png")} type="image/png" sizes="32x32" />
      <link rel="icon" href={withPrefix("/favicon.ico")} type="image/x-icon" />
      <meta name="description" content={metadata.description} />
      <meta name="robots" content="noindex,follow" />
      <meta property="og:type" content={metadata.openGraph.type} />
      <meta property="og:site_name" content={metadata.openGraph.siteName} />
      <meta property="og:title" content={metadata.openGraph.title} />
      <meta property="og:description" content={metadata.openGraph.description} />
      <meta name="twitter:card" content={metadata.twitter.card} />
      <meta name="twitter:title" content={metadata.twitter.title} />
      <meta name="twitter:description" content={metadata.twitter.description} />
      {metadata.canonicalUrl && <link rel="canonical" href={metadata.canonicalUrl} />}
      {metadata.openGraph.url && <meta property="og:url" content={metadata.openGraph.url} />}
      {metadata.openGraph.image && (
        <meta property="og:image" content={metadata.openGraph.image} />
      )}
      {metadata.twitter.image && (
        <meta name="twitter:image" content={metadata.twitter.image} />
      )}
    </>
  )
}
