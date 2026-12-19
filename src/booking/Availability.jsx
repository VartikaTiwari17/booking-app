import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Globe, ChevronDown, Plus, Check as CheckIcon, X, Shield, CalendarDays,
  CircleDollarSign, ChevronLeft, ChevronRight, TriangleAlert, ArrowUpRight,
} from 'lucide-react'
import Sidebar from '../components/Sidebar'

/* ---------- helpers ---------- */
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const TIMES = Array.from({ length: 48 }, (_, i) => i * 30)
const TODAY = '2026-10-12' // mock "today" so calendar matches the Figma (Oct 2026)

const parts = (m) => {
  const h24 = Math.floor(m / 60)
  return { t: `${h24 % 12 || 12}:${String(m % 60).padStart(2, '0')}`, mer: h24 >= 12 ? 'PM' : 'AM' }
}
const full = (m) => { const p = parts(m); return `${p.t} ${p.mer}` }
const label = (r) => {
  const a = parts(r.start), b = parts(r.end)
  return a.mer === b.mer ? `${a.t} – ${b.t} ${b.mer}` : `${a.t} ${a.mer} – ${b.t} ${b.mer}`
}
const rangesLabel = (rs) => rs.map(label).join(', ')

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const pd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) }
const nice = (s) => pd(s).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

const RECOMMENDED = { brk: 15, notice: 24, ahead: 30 }
const INITIAL = {
  tz: 'Asia/Kolkata (IST)',
  days: [
    { on: true, ranges: [{ start: 600, end: 780 }, { start: 900, end: 1080 }] },
    { on: true, ranges: [{ start: 600, end: 780 }, { start: 840, end: 1080 }] },
    { on: true, ranges: [{ start: 600, end: 1080 }] },
    { on: true, ranges: [{ start: 660, end: 780 }, { start: 840, end: 1080 }] },
    { on: true, ranges: [{ start: 600, end: 960 }] },
    { on: true, ranges: [{ start: 660, end: 840 }] },
    { on: false, ranges: [] },
  ],
  off: [{ id: 1, start: '2026-10-15', end: '2026-10-18', note: 'Travelling' }],
  rules: { ...RECOMMENDED },
}
const BOOKED = [
  { name: 'Ananya Rao', date: '2026-10-21', time: '6:00 PM', type: 'Voice' },
  { name: 'Mamaearth', date: '2026-10-22', time: '2:00 PM', type: 'Video' },
]

/* ---------- small UI pieces ---------- */
const Box = ({ checked, onChange }) => (
  <button type="button" role="checkbox" aria-checked={checked} onClick={onChange}
    className={`w-5 h-5 shrink-0 rounded-md grid place-items-center border transition ${checked ? 'bg-[#1a1a22] border-[#1a1a22] text-white' : 'bg-white border-neutral-300'}`}>
    {checked && <CheckIcon size={13} strokeWidth={2.5} />}
  </button>
)

const Sel = ({ value, onChange, children, className = '', selectClass = '' }) => (
  <div className={`relative inline-block ${className}`}>
    <select value={value} onChange={onChange}
      className={`appearance-none cursor-pointer pr-8 pl-4 text-[14px] outline-none ${selectClass}`}>
      {children}
    </select>
    <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500" />
  </div>
)

const Modal = ({ children, onClose, width = 'max-w-[440px]' }) => (
  <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
    onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
    <div className={`w-full ${width} bg-white rounded-3xl shadow-2xl p-7 max-h-[92vh] overflow-y-auto`}>{children}</div>
  </div>
)

const btnDark = 'h-11 px-5 rounded-xl bg-[#1a1a22] text-white text-[14px] font-semibold disabled:opacity-40'
const btnLight = 'h-11 px-5 rounded-xl border border-neutral-200 bg-white text-[14px] font-semibold hover:bg-neutral-50'

/* ---------- Calendar modal ---------- */
function UnavailableModal({ existing, onClose, onAdd }) {
  const [month, setMonth] = useState(new Date(2026, 9, 1))
  const [a, setA] = useState(null)
  const [b, setB] = useState(null)
  const [note, setNote] = useState('')

  const y = month.getFullYear(), m = month.getMonth()
  const offset = (new Date(y, m, 1).getDay() + 6) % 7
  const count = new Date(y, m + 1, 0).getDate()
  const cells = [...Array(offset).fill(null), ...Array.from({ length: count }, (_, i) => iso(new Date(y, m, i + 1)))]

  const blocked = (d) => d < TODAY || existing.some((e) => d >= e.start && d <= e.end)
  const pick = (d) => {
    if (blocked(d)) return
    if (!a || b) { setA(d); setB(null) }
    else if (d < a) { setB(a); setA(d) }
    else setB(d)
  }
  const s = a, e = a ? (b || a) : null
  const inRange = (d) => s && d >= s && d <= e
  const days = s ? Math.round((pd(e) - pd(s)) / 86400000) + 1 : 0
  const conflicts = s ? BOOKED.filter((c) => c.date >= s && c.date <= e) : []

  return (
    <Modal onClose={onClose} width="max-w-[560px]">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-[26px] font-semibold leading-tight">Add unavailable days</h3>
          <p className="text-sm text-neutral-500 mt-1">Pick the days you’re not available. No one can book you on these days.</p>
        </div>
        <button onClick={onClose} aria-label="Close"><X size={20} /></button>
      </div>

      <div className="mt-5 border border-neutral-200 rounded-3xl p-5">
        <div className="flex items-center justify-between">
          <button onClick={() => setMonth(new Date(y, m - 1, 1))} aria-label="Previous month"><ChevronLeft size={18} /></button>
          <span className="font-semibold">{month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
          <button onClick={() => setMonth(new Date(y, m + 1, 1))} aria-label="Next month"><ChevronRight size={18} /></button>
        </div>
        <div className="grid grid-cols-7 mt-4 text-center text-[13px] text-neutral-400">
          {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => <div key={d} className="py-1">{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-y-1 mt-1">
          {cells.map((d, i) => {
            if (!d) return <div key={i} />
            const dis = blocked(d)
            const isS = d === s, isE = d === e, mid = inRange(d) && !isS && !isE
            return (
              <button key={d} disabled={dis} onClick={() => pick(d)}
                className={`h-11 text-[15px] ${dis ? 'text-neutral-300 cursor-not-allowed' : 'text-neutral-900'}
                ${isS || isE ? 'bg-[#1a1a22] text-white font-semibold' : ''} ${mid ? 'bg-[#e2e1e6] font-semibold' : ''}
                ${isS ? 'rounded-l-xl' : ''} ${isE ? 'rounded-r-xl' : ''}`}>
                {Number(d.slice(8))}
              </button>
            )
          })}
        </div>
        {existing[0] && (
          <p className="text-[13px] text-neutral-400 mt-4">
            {pd(existing[0].start).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}–{pd(existing[0].end).getDate()} is already unavailable ({existing[0].note})
          </p>
        )}
      </div>

      {s && (
        <div className="mt-4 flex items-center gap-3 bg-[#f3f2f1] rounded-xl px-4 py-3 text-[14px] font-semibold">
          <CalendarDays size={16} />
          {s === e ? nice(s) : `${nice(s)} – ${nice(e)}`} · {days} {days === 1 ? 'day' : 'days'} unavailable
        </div>
      )}

      <label className="block mt-5 text-[14px] font-semibold">Note for yourself (optional)</label>
      <input value={note} onChange={(ev) => setNote(ev.target.value)} placeholder="Goa shoot"
        className="mt-2 w-full h-12 rounded-xl border border-neutral-200 px-4 text-[15px] outline-none focus:border-neutral-400" />

      {conflicts.length > 0 && (
        <div className="mt-5 rounded-2xl bg-[#fff3e3] text-[#b45309] p-4 text-[14px]">
          <p className="flex items-center gap-2 font-semibold"><TriangleAlert size={16} /> {conflicts.length} booked {conflicts.length === 1 ? 'call falls' : 'calls fall'} on these days</p>
          {conflicts.map((c) => (
            <p key={c.name} className="mt-2"><b className="text-neutral-900">{c.name}</b> <span className="text-neutral-500">{nice(c.date)} · {c.time} · {c.type}</span></p>
          ))}
          <p className="mt-3">These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick another time.</p>
        </div>
      )}

      <div className="mt-6 flex justify-end gap-3">
        <button onClick={onClose} className={btnLight}>Cancel</button>
        <button disabled={!s} onClick={() => onAdd({ id: Date.now(), start: s, end: e, note: note.trim() || 'Unavailable' })} className={btnDark}>
          Add unavailable days
        </button>
      </div>
    </Modal>
  )
}

/* ---------- Copy modal ---------- */
function CopyModal({ from, days, onClose, onApply }) {
  const [sel, setSel] = useState(DAYS.map((_, i) => i < 5 && i !== from))
  const n = sel.filter(Boolean).length
  return (
    <Modal onClose={onClose} width="max-w-[420px]">
      <h3 className="text-[20px] font-semibold">Copy {DAYS[from]}’s hours to</h3>
      <p className="text-[15px] text-neutral-500 mt-3">{rangesLabel(days[from].ranges)}</p>
      <div className="mt-5 space-y-4">
        {DAYS.map((d, j) => j !== from && (
          <div key={d} className="flex items-center gap-4">
            <Box checked={sel[j]} onChange={() => setSel((s) => s.map((v, k) => (k === j ? !v : v)))} />
            <span className="text-[16px] flex-1">{d}</span>
            {!days[j].on && <span className="text-[13px] text-neutral-400">Turns it on</span>}
          </div>
        ))}
      </div>
      <p className="text-[13px] text-neutral-400 mt-5">Replaces the hours on the days you pick.</p>
      <div className="mt-4 flex justify-end gap-3">
        <button onClick={onClose} className={btnLight}>Cancel</button>
        <button disabled={!n} onClick={() => onApply(sel.map((v, k) => v && k).filter((v) => v !== false))} className={btnDark}>
          Copy to {n} {n === 1 ? 'day' : 'days'}
        </button>
      </div>
    </Modal>
  )
}

/* ---------- Main page ---------- */
export default function Availability() {
  const nav = useNavigate()
  const [cfg, setCfg] = useState(INITIAL)
  const [saved, setSaved] = useState(INITIAL)
  const [tab, setTab] = useState('availability')
  const [editing, setEditing] = useState(null)
  const [copyFrom, setCopyFrom] = useState(null)
  const [showOff, setShowOff] = useState(false)
  const [confirm, setConfirm] = useState(null)
  const [toast, setToast] = useState('')
  const [pricing, setPricing] = useState({ duration: 30, price: 1500 })

  const dirty = JSON.stringify(cfg) !== JSON.stringify(saved)
  const mutate = (fn) => setCfg((c) => { const n = structuredClone(c); fn(n); return n })
  const flash = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2200) }

  useEffect(() => {
    if (!dirty) return
    const h = (e) => { e.preventDefault(); e.returnValue = '' }
    window.addEventListener('beforeunload', h)
    return () => window.removeEventListener('beforeunload', h)
  }, [dirty])

  const save = () => { setSaved(cfg); flash('Availability saved') }

  /* editing a time slot */
  const startAdd = (i) => {
    const rs = cfg.days[i].ranges
    const last = rs[rs.length - 1]
    const start = last ? Math.min(last.end + 60, 1320) : 600
    setEditing({ day: i, index: null, start, end: Math.min(start + 120, 1410) })
  }
  const startEdit = (i, r) => setEditing({ day: i, index: r, ...cfg.days[i].ranges[r] })
  const editError = () => {
    if (!editing) return ''
    if (editing.end <= editing.start) return 'End time must be after start time'
    const others = cfg.days[editing.day].ranges.filter((_, k) => k !== editing.index)
    if (others.some((o) => editing.start < o.end && editing.end > o.start)) return 'This overlaps another slot'
    return ''
  }
  const commit = () => {
    if (editError()) return
    mutate((n) => {
      const rs = n.days[editing.day].ranges
      const r = { start: editing.start, end: editing.end }
      if (editing.index == null) rs.push(r); else rs[editing.index] = r
      rs.sort((x, y) => x.start - y.start)
    })
    setEditing(null)
  }
  const removeSlot = () => {
    mutate((n) => {
      const d = n.days[editing.day]
      d.ranges.splice(editing.index, 1)
      if (!d.ranges.length) d.on = false
    })
    setEditing(null)
  }
  const toggleDay = (i) => {
    if (editing?.day === i) setEditing(null)
    mutate((n) => {
      const d = n.days[i]
      d.on = !d.on
      if (d.on && !d.ranges.length) d.ranges = [{ start: 600, end: 1080 }]
    })
  }

  /* leave / tab guards */
  const goBack = () => (dirty ? setConfirm({ type: 'leave' }) : nav('/booking'))
  const switchTab = (t) => {
    if (t === tab) return
    if (dirty && tab === 'availability') setConfirm({ type: 'tab', to: t })
    else setTab(t)
  }
  const discard = () => setCfg(saved)

  const err = editError()
  const rules = cfg.rules
  const setRule = (k, v) => mutate((n) => { n.rules[k] = Number(v) })

  return (
    <div className="flex min-h-screen bg-white text-[#1a1a22]">
      <Sidebar />

      <main className="flex-1 min-w-0 px-12 pt-9 pb-32">
        <div className="max-w-[1250px]">
          <button onClick={goBack} className="flex items-center gap-2 text-[14px] text-neutral-500 hover:text-neutral-900">
            <ArrowLeft size={16} /> Bookings
          </button>

          <div className="mt-6 flex items-start justify-between gap-6 flex-wrap">
            <div>
              <h1 className="text-[32px] font-semibold leading-tight">Availability &amp; pricing</h1>
              <p className="text-[15px] text-neutral-500 mt-1">Set when people can book you, and what your calls cost.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Globe size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                <select value={cfg.tz} onChange={(e) => mutate((n) => { n.tz = e.target.value })}
                  className="appearance-none h-11 rounded-xl border border-neutral-200 bg-white pl-11 pr-10 text-[14px] font-medium outline-none">
                  {['Asia/Kolkata (IST)', 'Europe/London (GMT)', 'America/New_York (EST)', 'Asia/Dubai (GST)'].map((t) => <option key={t}>{t}</option>)}
                </select>
                <ChevronDown size={14} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500" />
              </div>
              <button onClick={save} disabled={!dirty}
                className={`h-11 px-5 rounded-xl text-[14px] font-semibold transition ${dirty ? 'bg-[#1a1a22] text-white' : 'bg-[#ebeae8] text-neutral-400 cursor-not-allowed'}`}>
                Save availability
              </button>
            </div>
          </div>

          {/* tabs */}
          <div className="mt-6 inline-flex gap-1 p-1.5 rounded-2xl border border-neutral-200">
            {[['availability', 'Availability', CalendarDays], ['pricing', 'Pricing', CircleDollarSign]].map(([k, l, Icon]) => (
              <button key={k} onClick={() => switchTab(k)}
                className={`flex items-center gap-2 h-10 px-4 rounded-xl text-[14px] font-semibold ${tab === k ? 'bg-[#1a1a22] text-white' : 'text-neutral-500'}`}>
                <Icon size={16} /> {l}
              </button>
            ))}
          </div>

          {tab === 'pricing' ? (
            <section className="mt-6 max-w-[520px] rounded-3xl border border-neutral-200 p-8">
              <h2 className="text-lg font-semibold">Call pricing</h2>
              <p className="text-sm text-neutral-500 mt-1">Set how long each call is and what it costs.</p>
              <label className="block mt-5 text-sm font-medium">Duration</label>
              <Sel value={pricing.duration} onChange={(e) => setPricing({ ...pricing, duration: +e.target.value })}
                className="mt-2 w-full" selectClass="w-full h-12 rounded-xl border border-neutral-200 bg-white">
                {[15, 30, 45, 60].map((d) => <option key={d} value={d}>{d} min</option>)}
              </Sel>
              <label className="block mt-5 text-sm font-medium">Price (₹)</label>
              <input type="number" min="0" value={pricing.price} onChange={(e) => setPricing({ ...pricing, price: +e.target.value })}
                className="mt-2 w-full h-12 rounded-xl border border-neutral-200 px-4 outline-none focus:border-neutral-400" />
              <button onClick={() => flash('Pricing saved')} className={`${btnDark} mt-6`}>Save pricing</button>
            </section>
          ) : (
            <div className="mt-6 grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_340px] gap-6 items-start">
              {/* weekly hours */}
              <section className="rounded-3xl border border-[#e6e6e6] p-8">
                <h2 className="text-[20px] font-semibold">Weekly hours</h2>
                <p className="text-[15px] text-neutral-500 mt-2 leading-relaxed">
                  Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent’s hours while it’s on.
                </p>

                <div className="mt-6">
                  {cfg.days.map((d, i) => (
                    <div key={DAYS[i]} className="flex items-start gap-4 py-4 border-b border-neutral-200">
                      <div className="w-[190px] shrink-0 flex items-center gap-4 h-11">
                        <Box checked={d.on} onChange={() => toggleDay(i)} />
                        <span className={`text-[16px] font-semibold ${d.on ? '' : 'text-neutral-400 font-medium'}`}>{DAYS[i]}</span>
                      </div>

                      <div className="flex-1 flex flex-wrap items-center gap-2 min-h-11">
                        {!d.on && <span className="text-[15px] text-neutral-400">Unavailable</span>}
                        {d.on && d.ranges.map((r, k) => (
                          <button key={k} onClick={() => startEdit(i, k)}
                            className={`h-11 px-4 rounded-xl border text-[14px] bg-white ${editing?.day === i && editing.index === k ? 'border-[#1a1a22]' : 'border-neutral-300 hover:border-neutral-400'}`}>
                            {label(r)}
                          </button>
                        ))}
                        {d.on && !(editing?.day === i && editing.index === null) && (
                          <button onClick={() => startAdd(i)} aria-label={`Add hours on ${DAYS[i]}`}
                            className="h-11 w-11 rounded-xl border border-neutral-300 grid place-items-center hover:border-neutral-400">
                            <Plus size={16} />
                          </button>
                        )}

                        {editing?.day === i && (
                          <div className="basis-full mt-1">
                            <div className="inline-flex items-center gap-2 bg-[#f3f2f1] rounded-2xl p-1.5">
                              <Sel value={editing.start} onChange={(e) => setEditing({ ...editing, start: +e.target.value })}
                                selectClass={`h-11 rounded-xl bg-white border-2 ${err ? 'border-red-400' : 'border-[#1a1a22]'}`}>
                                {TIMES.map((t) => <option key={t} value={t}>{full(t)}</option>)}
                              </Sel>
                              <span className="text-neutral-400">–</span>
                              <Sel value={editing.end} onChange={(e) => setEditing({ ...editing, end: +e.target.value })}
                                selectClass={`h-11 rounded-xl bg-white border ${err ? 'border-red-400' : 'border-neutral-200'}`}>
                                {TIMES.map((t) => <option key={t} value={t}>{full(t)}</option>)}
                              </Sel>
                              <button onClick={commit} aria-label="Confirm"
                                className="h-11 w-11 rounded-xl bg-[#1a1a22] text-white grid place-items-center"><CheckIcon size={18} /></button>
                              <button onClick={() => setEditing(null)} aria-label="Cancel"
                                className="h-11 w-11 rounded-xl bg-neutral-200 text-neutral-600 grid place-items-center"><X size={18} /></button>
                            </div>
                            {err && <p className="text-[13px] text-red-600 mt-2">{err}</p>}
                            {editing.index !== null && (
                              <button onClick={removeSlot} className="ml-3 text-[13px] text-neutral-500 underline">Remove slot</button>
                            )}
                          </div>
                        )}
                      </div>

                      <button onClick={() => setCopyFrom(i)} disabled={!d.on}
                        className="h-11 text-[14px] text-neutral-400 hover:text-neutral-900 disabled:opacity-60 disabled:hover:text-neutral-400">
                        Copy
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex gap-3 bg-[#f3f2f1] rounded-2xl p-4 text-[14px] text-neutral-700 leading-relaxed">
                  <Shield size={16} className="mt-1 shrink-0 text-neutral-500" />
                  <p>Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.</p>
                </div>
              </section>

              {/* right column */}
              <div className="space-y-6">
                <section className="rounded-3xl border border-[#e6e6e6] p-6">
                  <h2 className="text-[18px] font-semibold">Unavailable days</h2>
                  <p className="text-[14px] text-neutral-500 mt-3 leading-relaxed">No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
                  <div className="mt-4 space-y-2">
                    {cfg.off.map((o) => {
                      const a = pd(o.start), b = pd(o.end)
                      return (
                        <div key={o.id} className="flex items-center gap-4 bg-[#f3f2f1] rounded-2xl px-4 py-3">
                          <div className="text-center leading-tight">
                            <p className="text-[11px] tracking-wide text-neutral-500">{a.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}</p>
                            <p className="text-[17px] font-semibold">{o.start === o.end ? a.getDate() : `${a.getDate()}–${b.getDate()}`}</p>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[15px] font-semibold truncate">{o.note}</p>
                            <p className="text-[13px] text-neutral-500">Unavailable all day</p>
                          </div>
                          <button onClick={() => mutate((n) => { n.off = n.off.filter((x) => x.id !== o.id) })} aria-label="Remove">
                            <X size={16} className="text-neutral-500" />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                  <button onClick={() => setShowOff(true)}
                    className="mt-3 w-full h-12 rounded-xl border border-neutral-200 text-[14px] font-semibold hover:bg-neutral-50">
                    Add unavailable days
                  </button>
                </section>

                <section className="rounded-3xl border border-[#e6e6e6] p-6">
                  <h2 className="text-[18px] font-semibold">Booking rules</h2>
                  <p className="text-[14px] text-neutral-500 mt-3">Recommended settings — most creators keep these.</p>
                  <div className="mt-4 space-y-4">
                    {[
                      ['Break between calls', 'brk', [0, 5, 10, 15, 30], (v) => `${v} min`],
                      ['Notice before a booking', 'notice', [1, 2, 4, 12, 24, 48], (v) => `${v} hours`],
                      ['Book up to', 'ahead', [7, 14, 30, 60, 90], (v) => `${v} days ahead`],
                    ].map(([l, k, opts, f]) => (
                      <div key={k} className="flex items-center justify-between gap-3">
                        <span className="text-[15px]">{l}</span>
                        <Sel value={rules[k]} onChange={(e) => setRule(k, e.target.value)}
                          selectClass="h-10 rounded-xl bg-[#f3f2f1] text-[14px]">
                          {opts.map((v) => <option key={v} value={v}>{f(v)}</option>)}
                        </Sel>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => mutate((n) => { n.rules = { ...RECOMMENDED } })}
                    className="mt-5 text-[14px] font-semibold">Reset to recommended</button>
                </section>

                <section className="rounded-3xl border border-[#e6e6e6] p-6">
                  <h2 className="text-[18px] font-semibold">Barter collaborations</h2>
                  <p className="text-[14px] text-neutral-500 mt-3 leading-relaxed">
                    Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.
                  </p>
                  <p className="mt-4 flex items-center gap-2 text-[14px] font-semibold">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1a1a22]" /> Available to you — under 10,000 Instagram followers
                  </p>
                  <p className="text-[14px] text-neutral-500 mt-4 leading-relaxed">AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.</p>
                </section>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* floating booking page pill */}
      <div className="fixed right-6 bottom-6 flex items-center gap-3 bg-white border border-neutral-200 rounded-full pl-4 pr-2 py-2 shadow-lg">
        <Globe size={18} className="text-neutral-500" />
        <div className="leading-tight">
          <p className="text-[11px] text-neutral-500">Your booking page</p>
          <p className="text-[14px] font-semibold">creator.link/aisha</p>
        </div>
        <button onClick={() => { navigator.clipboard?.writeText('https://creator.link/aisha'); flash('Link copied') }}
          className="h-10 px-4 rounded-full border border-neutral-200 text-[14px] font-semibold">Copy</button>
        <button className="h-10 px-4 rounded-full bg-[#1a1a22] text-white text-[14px] font-semibold flex items-center gap-1.5">
          <ArrowUpRight size={14} /> Open
        </button>
      </div>

      {toast && <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-[#1a1a22] text-white text-sm px-4 py-2.5 rounded-xl shadow-lg z-50">{toast}</div>}

      {/* modals */}
      {copyFrom !== null && (
        <CopyModal from={copyFrom} days={cfg.days} onClose={() => setCopyFrom(null)}
          onApply={(targets) => {
            mutate((n) => targets.forEach((j) => { n.days[j].on = true; n.days[j].ranges = structuredClone(n.days[copyFrom].ranges) }))
            setCopyFrom(null)
          }} />
      )}

      {showOff && (
        <UnavailableModal existing={cfg.off} onClose={() => setShowOff(false)}
          onAdd={(o) => { mutate((n) => { n.off.push(o) }); setShowOff(false) }} />
      )}

      {confirm && (
        <Modal onClose={() => setConfirm(null)} width="max-w-[480px]">
          <h3 className="text-[24px] font-semibold">Save changes to availability?</h3>
          <p className="text-[16px] text-neutral-500 mt-4 leading-relaxed">
            {confirm.type === 'leave'
              ? 'You changed your weekly hours. If you leave now, these changes won’t be saved.'
              : 'You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost.'}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button className={btnLight} onClick={() => { discard(); confirm.type === 'leave' ? nav('/booking') : setTab(confirm.to); setConfirm(null) }}>Discard</button>
            <button className={btnDark} onClick={() => { save(); confirm.type === 'leave' ? nav('/booking') : setTab(confirm.to); setConfirm(null) }}>
              {confirm.type === 'leave' ? 'Save and leave' : 'Save availability'}
            </button>
          </div>
          <button onClick={() => setConfirm(null)} className="mt-4 w-full text-[15px] font-semibold">
            {confirm.type === 'leave' ? 'Keep editing' : 'Stay on Availability'}
          </button>
        </Modal>
      )}
    </div>
  )
}