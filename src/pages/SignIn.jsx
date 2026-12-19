import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Smartphone, Mail } from 'lucide-react'
import { Shell, Btn, Input, CheckerCircle, GoogleIcon, AppleIcon, emailOk, EXISTING_EMAIL } from '../components/auth'

const fmt = (d) => (d.length > 5 ? `${d.slice(0, 5)} ${d.slice(5)}` : d)
const socialBtn = 'w-full h-[42px] rounded-xl bg-[#faf9f7] border border-[#e3e3e0] text-[16px] font-semibold text-[#2f2f3a] flex items-center justify-center gap-3 hover:bg-[#f3f2ef]'

export default function SignIn() {
  const nav = useNavigate()
  const [mode, setMode] = useState('email')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')

  const switchMode = () => { setMode(mode === 'email' ? 'phone' : 'email'); setError('') }

  const onPhone = (e) => {
    const raw = e.target.value
    const digits = (raw.startsWith('+') ? raw.slice(3) : raw).replace(/\D/g, '').slice(0, 10)
    setPhone(digits); setError('')
  }

  const submit = (e) => {
    e.preventDefault()
    if (mode === 'email') {
      if (!emailOk(email)) return setError('Enter a valid email address.')
      nav(email.toLowerCase() === EXISTING_EMAIL ? '/password' : '/create-password', { state: { email } })
    } else {
      if (phone.length !== 10) return setError('Enter a valid 10-digit mobile number.')
      nav('/otp', { state: { phone } })
    }
  }

  return (
    <Shell>
      <form onSubmit={submit} noValidate className="pt-[54px]">
        <CheckerCircle />
        <h1 className="mt-10 text-center text-[22px] font-semibold text-[#2f2f3a]">Welcome to Creators.app</h1>
        <p className="mt-2 text-center text-[16px] text-[#6b6b78]">Please sign in or sign up below.</p>

        <div className="mt-9 flex items-center justify-between">
          <span className="text-[16px] font-semibold text-[#2f2f3a]">{mode === 'email' ? 'Email' : 'Mobile number'}</span>
          <button type="button" onClick={switchMode} className="flex items-center gap-2 text-[16px] font-semibold text-[#6b6b78]">
            {mode === 'email' ? <><Smartphone size={16} /> Use Mobile Number</> : <><Mail size={16} /> Use Email</>}
          </button>
        </div>

        <div className="mt-5">
          {mode === 'email' ? (
            <Input value={email} onChange={(e) => { setEmail(e.target.value); setError('') }} placeholder="you@email.com" error={error} autoComplete="email" />
          ) : (
            <Input value={phone ? `+91 ${fmt(phone)}` : ''} onChange={onPhone} placeholder="+91 00000 00000" inputMode="tel" error={error} />
          )}
        </div>

        <div className="mt-6">
          <Btn type="submit" disabled={mode === 'email' ? !email : !phone}>
            {mode === 'email' ? 'Continue with Email' : 'Send Code'}
          </Btn>
        </div>
      </form>

      {mode === 'email' ? (
        <div className="mt-9 -mx-[61px] px-[61px] border-t border-[#ececec] pt-8 pb-[54px] space-y-3">
          <button className={socialBtn} onClick={() => nav('/profile')}><GoogleIcon /> Sign in with Google</button>
          <button className={socialBtn} onClick={() => nav('/profile')}><AppleIcon /> Sign in with Apple</button>
        </div>
      ) : <div className="h-12" />}
    </Shell>
  )
}