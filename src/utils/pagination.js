/**
 * Returns a bounded project page and its display range.
 * @template T
 * @param {T[]} projects
 * @param {number} page
 * @param {number} pageSize
 * @returns {{items: T[], firstItem: number, lastItem: number, pageCount: number}}
 */
function paginateProjects(projects, page, pageSize) {
  if (!Number.isInteger(pageSize) || pageSize < 1) {
    throw new RangeError("Project page size must be a positive integer")
  }

  const pageCount = Math.ceil(projects.length / pageSize)
  if (!Number.isInteger(page) || page < 1 || page > pageCount) {
    throw new RangeError("Project page is outside the available range")
  }

  const startIndex = (page - 1) * pageSize
  const items = projects.slice(startIndex, startIndex + pageSize)

  return {
    items,
    firstItem: startIndex + 1,
    lastItem: startIndex + items.length,
    pageCount,
  }
}

module.exports = { paginateProjects }
