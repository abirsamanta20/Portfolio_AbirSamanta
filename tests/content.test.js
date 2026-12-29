import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { portal, profile, sites, skills } from '../src/data.js'

const exists = (path) => existsSync(new URL(path, import.meta.url))

test('every skill has a logo file', () => {
  for (const [name, logo] of skills.flatMap((g) => g.items)) {
    assert.ok(exists(`../src/assets/logos/${logo}.svg`), `${name} needs src/assets/logos/${logo}.svg`)
  }
})

test('every website picture and the resume exist', () => {
  for (const file of [profile.resume, ...[...sites, ...portal.sides].map((s) => s.image).filter(Boolean)]) {
    assert.ok(exists(`../public/${file}`), `public/${file} is missing`)
  }
})
