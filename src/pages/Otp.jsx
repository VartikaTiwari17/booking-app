import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate, Navigate } from 'react-router-dom'
import { Shell, Btn, Back, login, EXISTING_PHONE } from '../components/auth'

export default function Otp() {
  const nav = useNavigate()
  const { state } = useLocation()
  const [d, setD] = useState(Array(6).fill(''))
  const [error, setError] = useState('')
  const [secs, setSecs] = useState(30)
  const refs = useRef([])

  useEffect(() => { refs.current[0]?.focus() }, [])
  useEffect(() => {
    if (secs <= 0) return
    const t = setTimeout(() => setSecs((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [secs])

  if (!state?.phone) return <Navigate to="/signin" replace />
  const phone = state.phone
  const shown = `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`
  const code = d.join('')

  const onChange = (i, v) => {
    const c = v.replace(/\D/g, '').slice(-1)
    setError('')
    setD((x) => x.map((y, k) => (k === i ? c : y)))
    if (c && i < 5) refs.current[i + 1]?.focus()
  }
  const onKey = (i, e) => {
    if (e.key === 'Backspace' && !d[i] && i > 0) {
      setD((x) => x.map((y, k) => (k === i - 1 ? '' : y)))
      refs.current[i - 1]?.focus()
    }
  }
  const onPaste = (e) => {
    const t = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!t) return
    e.preventDefault()
    setD(Array.from({ length: 6 }, (_, k) => t[k] || ''))
    refs.current[Math.min(t.length, 5)]?.focus()
  }
  const resend = () => { setSecs(30); setD(Array(6).fill('')); setError(''); refs.current[0]?.focus() }

  const verify = (e) => {
    e.preventDefault()
    if (code === '000000') return setError('Incorrect code. Please try again.')
    if (phone === EXISTING_PHONE) { login({ phone }); nav('/booking') }
    else nav('/profile', { state: { phone } })
  }

  return (
    <Shell>
      <form onSubmit={verify} className="pt-10 pb-12">
        <Back onClick={() => nav('/signin')} />
        <h1 className="mt-8 text-[22px] font-medium text-[#2f2f3a]">Enter verification code</h1>
        <p className="mt-2 text-[16px] text-[#6b6b78]">We sent a 6-digit code to {shown}.</p>

        <div className="mt-7 flex justify-between" onPaste={onPaste}>
          {d.map((v, i) => (
            <input key={i} ref={(el) => (refs.current[i] = el)} value={v} inputMode="numeric" maxLength={1}
              onChange={(e) => onChange(i, e.target.value)} onKeyDown={(e) => onKey(i, e)}
              className={`w-14 h-14 rounded-xl border text-center text-[22px] text-[#1a1a1f] outline-none focus:border-[#1a1a1f] ${error ? 'border-red-500' : 'border-[#e3e3e6]'}`} />
          ))}
        </div>
        {error && <p className="mt-3 text-center text-[13px] text-red-600">{error}</p>}

        <p className="mt-6 text-center text-[14px] text-[#6b6b78]">
          Didn't get a code?{' '}
          {secs > 0
            ? <span className="text-[#2f2f3a]">Resend in 00:{String(secs).padStart(2, '0')}</span>
            : <button type="button" onClick={resend} className="font-semibold text-[#2f2f3a] underline">Resend</button>}
        </p>
        <div className="mt-6"><Btn type="submit" disabled={code.length !== 6}>Verify</Btn></div>
      </form>
    </Shell>
  )
}