import { useMemo, useState } from 'react'
import { parse, SAMPLE, setCell } from '../utils/edi.js'

const COLS = [['line', 'Line'], ['qty', 'Qty'], ['unit', 'Unit'], ['price', 'Price'], ['sku', 'SKU']]

export default function Converter() {
  const [text, setText] = useState(SAMPLE)
  const [dir, setDir] = useState('right')
  const { rows, errors } = useMemo(() => parse(text), [text])

  return (
    <section className="band sky" id="converter">
      <div className="wrap">
        <div className="head reveal">
          <h2>EDI to Excel, and back again</h2>
          <p>
            At GB Tech Service I built this in Python for real files. Here is the idea in miniature: edit either side
            and the other follows.
          </p>
        </div>
        <div className="conv reveal">
          <div className="pane edi">
            <label htmlFor="edi">EDI file</label>
            <textarea id="edi" spellCheck="false" rows="9" value={text} onChange={(e) => { setDir('right'); setText(e.target.value) }} />
          </div>
          <div className={`flow ${dir}`} aria-hidden="true">
            <svg viewBox="0 0 48 48"><path d="M8 24h30M27 12l12 12-12 12" /></svg>
          </div>
          <div className="pane sheet">
            <div className="label">Excel sheet</div>
            <table>
              <thead><tr>{COLS.map(([k, l]) => <th key={k} scope="col">{l}</th>)}</tr></thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    {COLS.map(([k, l]) => (
                      <td key={k}>
                        <input id={`cell-${i}-${k}`} aria-label={`${l}, item ${i + 1}`} value={r[k]}
                          onChange={(e) => { setDir('left'); setText(setCell(text, i, k, e.target.value)) }} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={`check ${errors.length ? 'bad' : ''}`} role="status">
              {errors.length ? errors[0] : `${rows.length} ${rows.length === 1 ? 'item' : 'items'} read, all fields valid.`}
            </p>
          </div>
        </div>
        <p className="small">
          Sample purchase order, not client data.{' '}
          {text !== SAMPLE && <button className="textlink" onClick={() => { setText(SAMPLE); setDir('right') }}>Reset the sample</button>}
        </p>
      </div>
    </section>
  )
}
