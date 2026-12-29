// Minimal X12 850 line-item reader/writer used by the converter demo.
export const SAMPLE = [
  'ST*850*0001~',
  'BEG*00*SA*PO-4471**20261201~',
  'PO1*1*24*EA*9.50**VN*KB-114~',
  'PO1*2*10*BX*32.00**VN*MS-208~',
  'PO1*3*6*EA*145.75**VN*MN-027~',
  'CTT*3~',
  'SE*7*0001~',
].join('\n')

const split = (text) => text.split('~').map((s) => s.trim()).filter(Boolean)
const isNumber = (v) => /^\d+(\.\d+)?$/.test(v || '')

export function parse(text) {
  const rows = []
  const errors = []
  split(text).forEach((seg) => {
    const f = seg.split('*')
    if (f[0] !== 'PO1') return
    const row = { line: f[1] || '', qty: f[2] || '', unit: f[3] || '', price: f[4] || '', sku: f[7] || '' }
    const n = rows.push(row)
    if (!isNumber(row.qty)) errors.push(`Item ${n}: quantity should be a number.`)
    if (!isNumber(row.price)) errors.push(`Item ${n}: price should be a number.`)
    if (!row.sku) errors.push(`Item ${n}: SKU is missing.`)
  })
  if (!rows.length) errors.push('No PO1 line items found.')
  return { rows, errors }
}

const FIELD = { line: 1, qty: 2, unit: 3, price: 4, sku: 7 }

// Writes one table cell back into its segment and leaves everything else as it was.
export function setCell(text, index, key, value) {
  let n = -1
  return split(text)
    .map((seg) => {
      const f = seg.split('*')
      if (f[0] === 'PO1' && ++n === index) {
        while (f.length < 8) f.push('')
        f[FIELD[key]] = value.replace(/[*~\n]/g, '')
      }
      return `${f.join('*')}~`
    })
    .join('\n')
}
