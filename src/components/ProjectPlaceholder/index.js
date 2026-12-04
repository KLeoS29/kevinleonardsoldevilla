import React from "react"
import { withPrefix } from "gatsby"
import "./index.less"

const stackLogos = {
  Magento: "magento.svg",
  Shopify: "shopify.svg",
  Laravel: "laravel.svg",
  PHP: "php.svg",
  "Google Apps Script": "google-apps-script.svg",
}

const placeholderLabels = {
  store: "storefront",
  portal: "portal or dashboard",
}

/**
 * Renders a contextual skeleton preview with a local stack logo.
 * @param {{stack: string, type: string, className?: string}} props
 */
export default function ProjectPlaceholder({ stack, type, className = "" }) {
  const logo = stackLogos[stack]
  const label = placeholderLabels[type]

  if (!logo) {
    throw new Error(`Unsupported project stack: ${stack}`)
  }
  if (!label) {
    throw new Error(`Unsupported project placeholder type: ${type}`)
  }

  return (
    <div
      className={`project-placeholder project-placeholder--${type} ${className}`.trim()}
      role="img"
      aria-label={`Generic ${label} preview with ${stack} logo`}
    >
      <div className="placeholder-window" aria-hidden="true">
        <div className="placeholder-browser-bar">
          <span />
          <span />
          <span />
          <div className="placeholder-address" />
        </div>
        <div className="placeholder-brand-bar">
          <img
            className="placeholder-logo"
            src={withPrefix(`/images/stacks/${logo}`)}
            alt=""
          />
          <div className="placeholder-nav-lines">
            <span />
            <span />
            <span />
          </div>
        </div>
        {type === "store" ? (
          <div className="placeholder-store-content">
            <div className="placeholder-store-hero">
              <div className="placeholder-store-copy">
                <span className="placeholder-line placeholder-line--wide" />
                <span className="placeholder-line placeholder-line--medium" />
                <span className="placeholder-line placeholder-line--short" />
                <span className="placeholder-button" />
              </div>
              <div className="placeholder-store-art">
                <span />
                <span />
              </div>
            </div>
            <div className="placeholder-product-grid">
              <span />
              <span />
              <span />
            </div>
          </div>
        ) : (
          <div className="placeholder-portal-content">
            <div className="placeholder-sidebar">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="placeholder-dashboard">
              <div className="placeholder-dashboard-heading">
                <span className="placeholder-line placeholder-line--medium" />
                <span className="placeholder-line placeholder-line--short" />
              </div>
              <div className="placeholder-dashboard-stats">
                <span />
                <span />
                <span />
              </div>
              <div className="placeholder-dashboard-chart">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
