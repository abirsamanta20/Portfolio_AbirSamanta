import { useEffect, useRef, useState } from 'react'
import { intro, profile, topics } from '../data.js'
import { useCopy } from '../hooks/useCopy.js'

const links = [
  { name: 'LinkedIn', text: 'Connect with me', href: profile.linkedin },
  { name: 'GitHub', text: 'See my code', href: profile.github },
  { name: 'LeetCode', text: 'See my solutions', href: profile.leetcode },
  { name: 'Resume', text: 'Download the PDF', href: profile.resume, file: true },
]

const clock = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' })

function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10000)
    return () => clearInterval(id)
  }, [])
  return <time>{clock.format(now)}</time>
}

const MAX_MB = 25 // the most Gmail accepts
const size = (bytes) => (bytes < 1e6 ? `${Math.max(1, Math.round(bytes / 1e3))} KB` : `${(bytes / 1e6).toFixed(1)} MB`)

// A message form shaped like a ticket. It checks itself while you type,
// then opens the finished message in the visitor's own email app. A mailto link
// cannot carry a file, so the form names it and reminds the visitor to attach it.
function Ticket() {
  const [picked, setPicked] = useState([])
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)
  const [copied, copy] = useCopy()
  const [file, setFile] = useState(null)
  const [fileError, setFileError] = useState('')
  const form = useRef(null)
  const fileInput = useRef(null)

  const checks = [
    { id: 'topic', label: 'Topic', ok: picked.length > 0, fix: 'Pick at least one topic.' },
    { id: 'name', label: 'Name', ok: name.trim().length > 1, fix: 'Add your name.' },
    { id: 'message', label: 'Message', ok: message.trim().length > 9, fix: 'Write at least 10 characters.' },
  ]
  const ready = checks.every((c) => c.ok)
  const error = (id) => {
    const c = checks.find((x) => x.id === id)
    return tried && !c.ok ? c.fix : ''
  }
  const invalid = (id) => (error(id) ? { 'aria-invalid': true, 'aria-describedby': `${id}-error` } : {})
  const note = (id) => error(id) && <span className="fault" id={`${id}-error`}>{error(id)}</span>
  const edit = (set) => (e) => {
    set(e.target.value)
    setSent(false)
  }

  const toggle = (t) => {
    // Filtering the full list keeps the topics in their display order.
    setPicked((now) => topics.filter((x) => (x === t) !== now.includes(x)))
    setSent(false)
  }

  const choose = (e) => {
    const next = e.target.files[0]
    if (!next) return // the file picker was cancelled
    const tooBig = next.size > MAX_MB * 1e6
    setFile(tooBig ? null : next)
    setFileError(tooBig ? `That file is over ${MAX_MB} MB. Pick a smaller one, or put a link to it in your message.` : '')
    e.target.value = '' // lets the same file be picked again
    setSent(false)
  }
  const removeFile = () => {
    setFile(null)
    setSent(false)
    fileInput.current.focus()
  }

  const body = `Hi Abir,\n\n${message.trim()}\n\n${file ? `Attached file: ${file.name}\n\n` : ''}${name.trim()}`
  const submit = (e) => {
    e.preventDefault()
    setTried(true)
    const missing = checks.find((c) => !c.ok)
    if (missing) {
      form.current.querySelector(`[name="${missing.id}"]`).focus()
      return
    }
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`${picked.join(', ')}: message from ${name.trim()}`)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`
    setSent(true)
  }

  return (
    <form className="ticket" ref={form} onSubmit={submit} noValidate>
      <div className="ticket-main">
        <div className="ticket-top">
          <h3>New ticket</h3>
          <span className={`status ${ready ? 'ready' : ''}`}>{ready ? 'Ready to send' : 'Draft'}</span>
        </div>
        <fieldset {...invalid('topic')}>
          <legend>What is it about?<span className="star" aria-hidden="true">*</span><span className="sr"> Required.</span> <small>Pick all that apply</small></legend>
          <div className="topics">
            {topics.map((t) => (
              <label key={t}>
                <input type="checkbox" name="topic" value={t} checked={picked.includes(t)} onChange={() => toggle(t)} />
                <span>{t}</span>
              </label>
            ))}
          </div>
          {note('topic')}
        </fieldset>
        <div className="field">
          <label htmlFor="c-name">Your name<span className="star" aria-hidden="true">*</span></label>
          <input id="c-name" name="name" required autoComplete="name" value={name} onChange={edit(setName)} {...invalid('name')} />
          {note('name')}
        </div>
        <div className="field">
          <label htmlFor="c-message">Your message<span className="star" aria-hidden="true">*</span></label>
          <textarea id="c-message" name="message" required rows="4" value={message} onChange={edit(setMessage)} {...invalid('message')} />
          {note('message')}
        </div>
        <div className="field">
          <label htmlFor="c-file">Attach a file <small>Optional, up to {MAX_MB} MB</small></label>
          <div className={`attach ${file ? 'has' : ''}`}>
            <div className="pick">
              <input id="c-file" type="file" ref={fileInput} onChange={choose} aria-describedby="c-file-state" />
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m20 11-8.500 8.500a5.500 5.500 0 0 1-7.800-7.800l8.800-8.700a3.700 3.700 0 0 1 5.200 5.200l-8.700 8.700a1.800 1.800 0 0 1-2.600-2.600L14.500 6.200" /></svg>
              <span id="c-file-state">{file ? <><b>{file.name}</b> {size(file.size)}</> : 'Choose a file'}</span>
            </div>
            {file && <button type="button" onClick={removeFile} aria-label={`Remove ${file.name}`}>Remove</button>}
          </div>
          {fileError && <span className="fault" role="alert">{fileError}</span>}
          {file && <p className="hint">You will add this file yourself when your email app opens.</p>}
        </div>
      </div>
      <div className="stub">
        <ul className="checks" aria-label="Checks">
          {checks.map((c) => (
            <li key={c.id} className={c.ok ? 'ok' : ''}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.500" /><path d="m7 12.500 3.500 3.500L17 9" pathLength="1" /></svg>
              {c.label}<span className="sr">{c.ok ? ' done' : ' to do'}</span>
            </li>
          ))}
        </ul>
        <button className="btn dark fill" type="submit">Write the email</button>
        <div className="after" role="status">
          {sent && file && <p className="remind">One more step: attach <b>{file.name}</b> to the email before you send it.</p>}
          {sent && (
            <p>
              Your email app should open with the message filled in. If it does not,{' '}
              <button type="button" onClick={() => copy(`To: ${profile.email}\n\n${body}`)}>
                {{ done: 'copied', failed: 'copying is blocked' }[copied] || 'copy the message'}
              </button>.
            </p>
          )}
        </div>
      </div>
    </form>
  )
}

export default function Contact() {
  const [copied, copy] = useCopy()
  return (
    <section className="band blue contact" id="contact">
      <div className="wrap">
        <div className="reach">
          <div className="direct">
            <h2 className="reveal">Have something that needs testing?</h2>
            <p className="pitch reveal">Fill in the ticket, or reach me directly.</p>
            <dl className="reveal">
              <div>
                <dt>Email</dt>
                <dd className="address">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  <button type="button" onClick={() => copy(profile.email)} aria-label="Copy email address">
                    <span aria-live="polite">{{ done: 'Copied', failed: 'Blocked' }[copied] || 'Copy'}</span>
                  </button>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd><a href={profile.phoneHref}>{profile.phone}</a></dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{profile.location}<small><LocalTime /> there now</small></dd>
              </div>
            </dl>
          </div>
          <div className="reveal"><Ticket /></div>
        </div>
        <ul className="links reveal">
          {links.map((l) => (
            <li key={l.name}>
              <a className="fill" href={l.href} {...(l.file ? { download: true } : { target: '_blank', rel: 'noreferrer' })}>
                <strong>{l.name}</strong>
                <span>{l.text}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={l.file ? 'M12 4v14M6 12l6 6 6-6' : 'M6 18 18 6M8 6h10v10'} /></svg>
              </a>
            </li>
          ))}
        </ul>
        <footer>© {new Date().getFullYear()} {intro.name}. All rights reserved.</footer>
      </div>
    </section>
  )
}
