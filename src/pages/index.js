import * as React from "react"
import { withPrefix } from "gatsby"
import portfolio from "../data/portfolio.json"
import SiteLayout from "../components/SiteLayout"
import HeroSection from "../components/HeroSection"
import ProjectsSection from "../components/ProjectsSection"
import ProfileSection from "../components/ProfileSection"
import ExpertiseSection from "../components/ExpertiseSection"
import ApproachSection from "../components/ApproachSection"
import ContactSection from "../components/ContactSection"
import { createSeoMetadata } from "../utils/seo"

const profileMetrics = portfolio.profile.metrics

/**
 * Renders the portfolio homepage and coordinates its page-level interactions.
 */
export default function Home() {
  const [currentPage, setCurrentPage] = React.useState(1)
  const [projectPageSize, setProjectPageSize] = React.useState(2)
  const [motionEnabled, setMotionEnabled] = React.useState(false)
  const [revealedItems, setRevealedItems] = React.useState([])
  const [shuffleMetrics, setShuffleMetrics] = React.useState(false)
  const [displayedMetrics, setDisplayedMetrics] = React.useState(
    profileMetrics.map(metric => metric.value)
  )
  const projectSectionRef = React.useRef(null)
  const projectPageSizeRef = React.useRef(projectPageSize)
  const metricsRef = React.useRef(null)
  const pageCount = Math.ceil(portfolio.projects.items.length / projectPageSize)

  React.useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 680px)")
    const updatePageSize = () => {
      const nextPageSize = mobileQuery.matches ? 1 : 2
      if (projectPageSizeRef.current !== nextPageSize) {
        projectPageSizeRef.current = nextPageSize
        setCurrentPage(1)
        setProjectPageSize(nextPageSize)
      }
    }

    updatePageSize()
    mobileQuery.addEventListener("change", updatePageSize)
    return () => mobileQuery.removeEventListener("change", updatePageSize)
  }, [])

  React.useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reducedMotion || !("IntersectionObserver" in window)) {
      setMotionEnabled(false)
      return undefined
    }

    const observer = new IntersectionObserver(entries => {
      const visibleEntries = entries.filter(entry => entry.isIntersecting)
      const visibleKeys = visibleEntries.map(entry => entry.target.dataset.revealKey)

      if (visibleKeys.length > 0) {
        setRevealedItems(current => Array.from(new Set([...current, ...visibleKeys])))
      }

      setMotionEnabled(true)
      visibleEntries.forEach(entry => observer.unobserve(entry.target))
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" })

    document.querySelectorAll("[data-reveal-key]").forEach(element => {
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [currentPage, projectPageSize])

  React.useEffect(() => {
    const element = metricsRef.current
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!element || reducedMotion || !("IntersectionObserver" in window)) {
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShuffleMetrics(true)
        observer.disconnect()
      }
    }, { threshold: 0.35 })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    if (!shuffleMetrics) {
      return undefined
    }

    const startedAt = Date.now()
    const duration = 850
    const timer = window.setInterval(() => {
      if (Date.now() - startedAt >= duration) {
        setDisplayedMetrics(profileMetrics.map(metric => metric.value))
        window.clearInterval(timer)
        return
      }

      setDisplayedMetrics(
        profileMetrics.map(() => String(Math.floor(Math.random() * 100)).padStart(2, "0"))
      )
    }, 55)

    return () => window.clearInterval(timer)
  }, [shuffleMetrics])

  /**
   * Builds a class that keeps content visible until scroll observation is ready.
   * @param {string} key
   * @returns {string}
   */
  const revealClass = key => {
    const isPending = motionEnabled && !revealedItems.includes(key)
    return `scroll-reveal ${isPending ? "scroll-reveal--pending" : "scroll-reveal--visible"}`
  }

  /**
   * Changes the project page without moving the visitor's scroll position.
   * @param {number} page
   * @returns {void}
   */
  const goToPage = page => {
    if (page < 1 || page > pageCount || page === currentPage) {
      return
    }

    setCurrentPage(page)
  }

  return (
    <SiteLayout>
      <main id="main-content">
        <HeroSection data={portfolio.hero} revealClass={revealClass} />
        <ProjectsSection
          data={portfolio.projects}
          currentPage={currentPage}
          pageSize={projectPageSize}
          onPageChange={goToPage}
          sectionRef={projectSectionRef}
          revealClass={revealClass}
        />
        <ProfileSection
          data={portfolio.profile}
          displayedMetrics={displayedMetrics}
          metricsRef={metricsRef}
          revealClass={revealClass}
        />

        <ExpertiseSection data={portfolio.expertise} revealClass={revealClass} />
        <ApproachSection data={portfolio.approach} revealClass={revealClass} />
        <ContactSection data={portfolio.contact} revealClass={revealClass} />
      </main>
    </SiteLayout>
  )
}

/**
 * Provides the portfolio's document title and search description.
 */
export function Head() {
  const metadata = createSeoMetadata({
    siteUrl: portfolio.site.url,
    pagePath: "/",
    title: portfolio.seo.title,
    description: portfolio.seo.description,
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(metadata.person).replace(/</g, "\\u003c"),
        }}
      />
    </>
  )
}
