#!/usr/bin/env node
// Creates the backlog issues from scripts/issues.json using the GitHub CLI (`gh`).
//
// Usage (from the repo root):
//   node scripts/create-issues.js --dry-run   # print what would be created
//   node scripts/create-issues.js             # create the issues for real
//
// Issues are created strictly in order (1 -> 76) so GitHub issue numbers match
// the "number" field. Issues and PRs share one number sequence, so this only
// works on a repo whose existing issues/PRs are exactly the first N backlog
// issues (zero on a fresh repo, or a partial earlier run of this script).
// The script checks this before creating anything, and stops at the first error.

import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const REPO = process.env.REPO || 'GDG-WEB-KIIT/gdg-chapter-portal'
const DRY_RUN = process.argv.includes('--dry-run')
const SLEEP_MS = 1500 // pause between API calls to stay clear of rate limits

const issues = JSON.parse(readFileSync(new URL('./issues.json', import.meta.url), 'utf8'))
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const gh = (args) => execFileSync('gh', args, { encoding: 'utf8' }).trim()

function fail(message) {
  console.error(`\nERROR: ${message}`)
  process.exit(1)
}

// 1. Check the data file itself.
issues.forEach((issue, i) => {
  if (issue.number !== i + 1) fail(`entry ${i} has number ${issue.number}, expected ${i + 1}`)
  for (const key of ['title', 'milestone', 'labels', 'body']) {
    if (!issue[key] || issue[key].length === 0) fail(`#${issue.number} is missing "${key}"`)
  }
})
const titles = new Set(issues.map((issue) => issue.title))
if (titles.size !== issues.length) fail('issues.json has duplicate titles')

// 2. Check every label and milestone exists on GitHub.
const repoLabels = new Set(
  JSON.parse(gh(['label', 'list', '-R', REPO, '--limit', '200', '--json', 'name'])).map(
    (l) => l.name,
  ),
)
const repoMilestones = new Set(
  JSON.parse(gh(['api', `repos/${REPO}/milestones?state=all&per_page=100`])).map((m) => m.title),
)
for (const issue of issues) {
  for (const label of issue.labels) {
    if (!repoLabels.has(label))
      fail(`#${issue.number} uses label "${label}", which does not exist in ${REPO}`)
  }
  if (!repoMilestones.has(issue.milestone))
    fail(`#${issue.number} uses milestone "${issue.milestone}", which does not exist`)
}

// 3. Check existing issues/PRs so numbers will line up.
// The issues API returns both issues and PRs (PRs have a "pull_request" field).
const existing = JSON.parse(
  gh(['api', '--paginate', `repos/${REPO}/issues?state=all&per_page=100`]),
)
  .map((item) => ({ number: item.number, title: item.title, isPR: Boolean(item.pull_request) }))
  .sort((a, b) => a.number - b.number)

existing.forEach((item, i) => {
  const expected = issues[i]
  if (item.isPR || item.number !== i + 1 || !expected || item.title !== expected.title) {
    fail(
      `${REPO} already has ${item.isPR ? 'PR' : 'issue'} #${item.number} "${item.title}", which is not backlog issue #${i + 1}.\n` +
        'Creating issues now would give them the wrong numbers. Use a fresh repo, or delete/transfer the extra items first.',
    )
  }
})

const toCreate = issues.slice(existing.length)
console.log(`Repo: ${REPO}`)
console.log(`Already present (skipped): ${existing.length}`)
console.log(
  `To create: ${toCreate.length}${DRY_RUN ? ' (dry run, nothing will be created)' : ''}\n`,
)

// 4. Create the issues in order.
const tempDir = mkdtempSync(join(tmpdir(), 'issues-'))

for (const issue of toCreate) {
  console.log(
    `#${issue.number} ${issue.title}\n    milestone: ${issue.milestone} | labels: ${issue.labels.join(', ')}`,
  )
  if (DRY_RUN) continue

  const bodyFile = join(tempDir, `${issue.number}.md`)
  writeFileSync(bodyFile, issue.body)
  const args = [
    'issue',
    'create',
    '-R',
    REPO,
    '--title',
    issue.title,
    '--body-file',
    bodyFile,
    '--milestone',
    issue.milestone,
  ]
  for (const label of issue.labels) args.push('--label', label)

  let url = null
  for (let attempt = 1; attempt <= 3 && !url; attempt++) {
    try {
      url = gh(args)
    } catch (error) {
      console.error(`    attempt ${attempt} failed: ${error.stderr || error.message}`)
      await sleep(5000)
      // The request may have succeeded even though we got an error back.
      // Check before retrying so we never create a duplicate.
      try {
        const created = JSON.parse(gh(['api', `repos/${REPO}/issues/${issue.number}`]))
        if (created.title === issue.title) url = created.html_url
      } catch {
        // Not created yet; retry.
      }
    }
  }
  if (!url)
    fail(
      `could not create #${issue.number}. Fix the problem and rerun; already created issues will be skipped.`,
    )

  const createdNumber = Number(url.split('/').pop())
  if (createdNumber !== issue.number)
    fail(`"${issue.title}" was created as #${createdNumber}, expected #${issue.number}. Stopping.`)
  console.log(`    created ${url}`)
  await sleep(SLEEP_MS)
}

console.log(`\nDone. ${DRY_RUN ? 'Would create' : 'Created'} ${toCreate.length} issue(s).`)
