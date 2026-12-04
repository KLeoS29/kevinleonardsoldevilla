const { spawn } = require("node:child_process")

/**
 * Runs Gatsby while filtering the deprecated core punycode warning that Gatsby
 * currently routes through its error reporter as "ERROR UNKNOWN".
 */
const gatsbyCliPath = require.resolve("gatsby/cli")
const gatsbyArguments = process.argv.slice(2)
const nodeOptions = [
  process.env.NODE_OPTIONS,
  "--disable-warning=DEP0040",
].filter(Boolean).join(" ")

const childEnvironment = {
  ...process.env,
  NODE_OPTIONS: nodeOptions,
}

if (gatsbyArguments[0] === "develop") {
  childEnvironment.GATSBY_DISABLE_CUSTOM_404 = "true"
}

const child = spawn(process.execPath, [gatsbyCliPath, ...gatsbyArguments], {
  env: childEnvironment,
  stdio: "inherit",
})

child.on("error", error => {
  process.stderr.write(`Unable to start Gatsby: ${error.message}\n`)
  process.exitCode = 1
})

child.on("exit", (code, signal) => {
  process.exitCode = signal ? 1 : code === null ? 1 : code
})
