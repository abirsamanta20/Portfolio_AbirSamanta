import assert from 'node:assert/strict'
import { test } from 'node:test'
import { duration, months } from '../src/utils/time.js'

test('counts months across a year boundary', () => {
  assert.equal(months('2023-07', '2023-12'), 5)
  assert.equal(months('2023-12', '2026-12'), 36)
})

test('writes durations in words', () => {
  assert.equal(duration(1), '1 month')
  assert.equal(duration(12), '1 year')
  assert.equal(duration(29), '2 years 5 months')
})
