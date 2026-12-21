import { readFileSync } from 'node:fs'

const css = readFileSync(new URL('../client/src/index.css', import.meta.url), 'utf8')
const readBlock = (pattern) => {
  const match = css.match(pattern)
  if (!match) throw new Error(`Could not find CSS block: ${pattern}`)
  return Object.fromEntries([...match[1].matchAll(/(--portal-[\w-]+):\s*(#[0-9a-fA-F]{6})/g)].map((m) => [m[1], m[2]]))
}
const light = readBlock(/:root\s*\{([\s\S]*?)\n\}/)
const dark = readBlock(/\.dark\s*\{([\s\S]*?)\n\}/)
const luminance = (hex) => {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const linear = channels.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]
}
const contrast = (a, b) => {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (lighter + 0.05) / (darker + 0.05)
}
const pairs = [
  ['text', 'canvas', 4.5], ['text', 'surface', 4.5], ['text', 'subtle', 4.5],
  ['muted', 'canvas', 4.5], ['muted', 'surface', 4.5],
  ['success-text', 'success-surface', 4.5], ['warning-text', 'warning-surface', 4.5],
  ['danger-text', 'danger-surface', 4.5], ['on-primary', 'primary', 4.5],
  ['on-danger', 'danger-action', 4.5], ['disabled-text', 'disabled-bg', 4.5],
  ['focus', 'canvas', 3], ['focus', 'surface', 3],
  ['control', 'surface', 3], ['control', 'canvas', 3],
  ['on-primary', 'primary-hover', 4.5], ['on-danger', 'danger-hover', 4.5],
]
let failed = false
for (const [mode, tokens] of [['Light', light], ['Dark', dark]]) {
  console.log(`\n${mode} theme`)
  for (const [foreground, background, minimum] of pairs) {
    const value = contrast(tokens[`--portal-${foreground}`], tokens[`--portal-${background}`])
    const pass = value >= minimum
    if (!pass) failed = true
    console.log(`${pass ? 'PASS' : 'FAIL'} ${foreground} on ${background}: ${value.toFixed(2)}:1 (minimum ${minimum}:1)`)
  }
}
if (failed) process.exitCode = 1
