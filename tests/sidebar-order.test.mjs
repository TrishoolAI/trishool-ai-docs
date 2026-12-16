import path from 'node:path'
import test from 'node:test'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

import { normalizePageMap } from 'nextra/page-map'

import { convertToPageMap } from '../node_modules/nextra/dist/server/page-map/to-page-map.js'
import { findMetaAndPageFilePaths } from '../node_modules/nextra/dist/server/page-map/find-meta-and-page-file-paths.js'

const cwd = process.cwd()
const dir = path.join(cwd, 'app')

async function materializePageMap(items) {
  const materializedItems = []

  for (const item of items) {
    if ('children' in item) {
      materializedItems.push({
        name: item.name,
        route: item.route,
        children: await materializePageMap(item.children),
      })
      continue
    }

    if ('__metaPath' in item) {
      const metaModule = await import(pathToFileURL(path.join(cwd, item.__metaPath)).href)

      materializedItems.push({ data: metaModule.default })
      continue
    }

    materializedItems.push({
      name: item.name,
      route: item.route,
      frontMatter: {},
    })
  }

  return materializedItems
}

test('sidebar keeps FAQ as the last top-level item', async () => {
  const filePaths = await findMetaAndPageFilePaths({ dir, cwd, contentDir: 'content' })
  const { pageMap } = convertToPageMap({ filePaths, basePath: '', locale: '' })
  const normalizedPageMap = normalizePageMap(await materializePageMap(pageMap))

  const topLevelRoutes = normalizedPageMap
    .filter((item) => 'route' in item)
    .map((item) => item.route)

  assert.deepEqual(topLevelRoutes, [
    '/',
    '/getting-started',
    '/how-challenges-work',
    '/validation-scoring-and-rewards',
    '/verification',
    '/faq',
  ])
})

test('the Verification section holds the receipt vs attestation report comparison', async () => {
  const filePaths = await findMetaAndPageFilePaths({ dir, cwd, contentDir: 'content' })
  const { pageMap } = convertToPageMap({ filePaths, basePath: '', locale: '' })
  const normalizedPageMap = normalizePageMap(await materializePageMap(pageMap))

  const verification = normalizedPageMap.find((item) => item.route === '/verification')
  assert.ok(verification, 'no /verification section')
  assert.deepEqual(
    verification.children.filter((item) => 'route' in item).map((item) => item.route),
    ['/verification/receipt-vs-attestation-report'],
  )
})
