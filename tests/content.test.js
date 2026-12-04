const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const test = require("node:test")

const contentPath = path.join(__dirname, "..", "src", "data", "portfolio.json")

test("portfolio content exposes editable sections and six projects per page", () => {
  assert.ok(fs.existsSync(contentPath), "portfolio JSON content file should exist")

  const portfolio = JSON.parse(fs.readFileSync(contentPath, "utf8"))

  for (const section of [
    "site",
    "navigation",
    "hero",
    "projects",
    "profile",
    "expertise",
    "approach",
    "contact",
    "seo",
  ]) {
    assert.ok(section in portfolio, `portfolio JSON should include ${section}`)
  }
  assert.ok(Array.isArray(portfolio.projects.items))
  assert.ok(portfolio.projects.items.length > 0)
  assert.equal(portfolio.projects.pageSize, 6)
  assert.equal(portfolio.expertise.groups.length, 8)
})
