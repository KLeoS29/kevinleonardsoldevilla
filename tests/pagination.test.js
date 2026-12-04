const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const test = require("node:test")

const helperPath = path.join(__dirname, "..", "src", "utils", "pagination.js")
const projects = Array.from({ length: 12 }, (_, index) => ({ id: index + 1 }))

function loadPagination() {
  assert.ok(fs.existsSync(helperPath), "pagination helper should exist")
  return require(helperPath)
}

test("first project page contains projects one through six", () => {
  const { paginateProjects } = loadPagination()
  const page = paginateProjects(projects, 1, 6)

  assert.deepEqual(page.items.map(project => project.id), [1, 2, 3, 4, 5, 6])
  assert.equal(page.firstItem, 1)
  assert.equal(page.lastItem, 6)
  assert.equal(page.pageCount, 2)
})

test("last project page contains projects seven through twelve", () => {
  const { paginateProjects } = loadPagination()
  const page = paginateProjects(projects, 2, 6)

  assert.deepEqual(page.items.map(project => project.id), [7, 8, 9, 10, 11, 12])
  assert.equal(page.firstItem, 7)
  assert.equal(page.lastItem, 12)
  assert.equal(page.pageCount, 2)
})

test("pagination rejects an out-of-range page", () => {
  const { paginateProjects } = loadPagination()

  assert.throws(() => paginateProjects(projects, 3, 6), RangeError)
})
