const HTTP_PROTOCOLS = new Set(["http:", "https:"])

/**
 * Builds page and social metadata without assuming an unpublished site URL.
 * @param {{siteUrl: string, pagePath?: string, title: string, description: string,
 * siteName: string, image?: string, personName: string, jobTitle: string}} input
 * @returns {object}
 */
function createSeoMetadata(input) {
  const title = requireText(input.title, "title")
  const description = requireText(input.description, "description")
  const siteName = requireText(input.siteName, "siteName")
  const personName = requireText(input.personName, "personName")
  const jobTitle = requireText(input.jobTitle, "jobTitle")
  const metadata = {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      siteName,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    person: {
      "@context": "https://schema.org",
      "@type": "Person",
      name: personName,
      jobTitle,
      description,
    },
  }

  if (typeof input.siteUrl !== "string") {
    throw new TypeError("siteUrl must be a string")
  }

  const siteBase = getSiteBase(input.siteUrl)
  if (!siteBase) {
    return metadata
  }

  const pagePath = input.pagePath || "/"
  const canonicalUrl = getAbsoluteUrl(pagePath, siteBase)
  metadata.canonicalUrl = canonicalUrl
  metadata.openGraph.url = canonicalUrl
  metadata.person.url = canonicalUrl

  if (input.image) {
    const absoluteImage = getAbsoluteUrl(input.image, siteBase)
    metadata.openGraph.image = absoluteImage
    metadata.twitter.card = "summary_large_image"
    metadata.twitter.image = absoluteImage
    metadata.person.image = absoluteImage
  }

  return metadata
}

/**
 * Validates required metadata text without silently substituting empty values.
 * @param {string} value
 * @param {string} field
 * @returns {string}
 */
function requireText(value, field) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new TypeError(`${field} must be a non-empty string`)
  }

  return value.trim()
}

/**
 * Returns a normalized HTTP(S) base URL, or null when the editor left it blank.
 * @param {string} siteUrl
 * @returns {string | null}
 */
function getSiteBase(siteUrl) {
  const normalizedSiteUrl = siteUrl.trim()
  if (!normalizedSiteUrl) {
    return null
  }

  let parsedUrl
  try {
    parsedUrl = new URL(normalizedSiteUrl)
  } catch {
    throw new TypeError("siteUrl must be an absolute HTTP or HTTPS URL")
  }

  if (
    !HTTP_PROTOCOLS.has(parsedUrl.protocol)
    || parsedUrl.username
    || parsedUrl.password
    || parsedUrl.search
    || parsedUrl.hash
  ) {
    throw new TypeError("siteUrl must be an absolute HTTP or HTTPS URL without credentials or query")
  }

  const sitePath = parsedUrl.pathname.replace(/\/+$/, "")
  return `${parsedUrl.origin}${sitePath}/`
}

/**
 * Resolves a route or image path against the configured site base.
 * @param {string} path
 * @param {string} siteBase
 * @returns {string}
 */
function getAbsoluteUrl(path, siteBase) {
  if (typeof path !== "string" || path.trim() === "") {
    throw new TypeError("SEO paths must be non-empty strings")
  }

  const relativePath = path.replace(/^\/+/, "")
  const absoluteUrl = new URL(relativePath, siteBase)
  if (!HTTP_PROTOCOLS.has(absoluteUrl.protocol)) {
    throw new TypeError("SEO URLs must use HTTP or HTTPS")
  }

  return absoluteUrl.toString()
}

module.exports = { createSeoMetadata }
