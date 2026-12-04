const assert = require("node:assert/strict")
const test = require("node:test")

const { createSeoMetadata } = require("../src/utils/seo")

const input = {
  title: "Kevin Soldevilla — Full-Stack Web Developer",
  description: "Building dependable web experiences.",
  siteName: "Kevin Soldevilla",
  image: "/images/kevin-portrait.jpg",
  personName: "Kevin Leonard D. Soldevilla",
  jobTitle: "Senior Full-Stack Web Developer",
}

test("SEO metadata omits absolute URLs when the site URL is blank", () => {
  const metadata = createSeoMetadata({ ...input, siteUrl: " " })

  assert.equal(metadata.title, input.title)
  assert.equal(metadata.description, input.description)
  assert.equal(metadata.canonicalUrl, undefined)
  assert.equal(metadata.openGraph.url, undefined)
  assert.equal(metadata.openGraph.image, undefined)
  assert.equal(metadata.twitter.image, undefined)
  assert.equal(metadata.person.url, undefined)
  assert.equal(metadata.person.image, undefined)
})

test("SEO metadata builds canonical and social URLs from the configured site URL", () => {
  const metadata = createSeoMetadata({
    ...input,
    siteUrl: "https://example.com/portfolio/",
    pagePath: "/",
  })

  assert.equal(metadata.canonicalUrl, "https://example.com/portfolio/")
  assert.equal(metadata.openGraph.url, metadata.canonicalUrl)
  assert.equal(metadata.openGraph.image, "https://example.com/portfolio/images/kevin-portrait.jpg")
  assert.equal(metadata.twitter.image, metadata.openGraph.image)
  assert.equal(metadata.person.url, metadata.canonicalUrl)
  assert.equal(metadata.person.image, metadata.openGraph.image)
})

test("SEO metadata rejects non-HTTP site URLs", () => {
  assert.throws(
    () => createSeoMetadata({ ...input, siteUrl: "javascript:alert(1)" }),
    TypeError
  )
})
