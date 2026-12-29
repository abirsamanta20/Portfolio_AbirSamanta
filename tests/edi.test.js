import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parse, SAMPLE, setCell } from '../src/utils/edi.js'

test('reads every line item in the sample', () => {
  const { rows, errors } = parse(SAMPLE)
  assert.deepEqual(errors, [])
  assert.deepEqual(rows.map((r) => r.sku), ['KB-114', 'MS-208', 'MN-027'])
  assert.deepEqual(rows[0], { line: '1', qty: '24', unit: 'EA', price: '9.50', sku: 'KB-114' })
})

test('reports bad quantities, bad prices and missing SKUs', () => {
  const { errors } = parse('PO1*1*many*EA*cheap~')
  assert.equal(errors.length, 3)
})

test('reports text with no line items', () => {
  assert.deepEqual(parse('ST*850*0001~').errors, ['No PO1 line items found.'])
})

test('changes one cell and leaves the rest alone', () => {
  const next = setCell(SAMPLE, 1, 'qty', '99')
  assert.equal(next, SAMPLE.replace('PO1*2*10*', 'PO1*2*99*'))
})

test('removes EDI separators from typed values', () => {
  assert.equal(parse(setCell(SAMPLE, 0, 'sku', 'A*B~C')).rows[0].sku, 'ABC')
})
