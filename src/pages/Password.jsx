import { useState } from 'react'
import { useLocation, useNavigate, Navigate } from 'react-router-dom'
import { Shell, Btn, PasswordInput, Back, EmailChip, login } from '../components/auth'

export default function Password() {
  const nav = useNavigate()
  const { state } = useLocation()
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')
  if (!state?.email) return <Navigate to="/signin" replace />

  const submit = (e) => {
    e.preventDefault()
    if (pw.length < 8 || pw === 'wrongpass') return setError('Incorrect password. Please try again.')
    login({ email: state.email })
    nav('/booking')
  }

  return (
    <Shell>
      <form onSubmit={submit} className="pt-10 pb-12">
        <Back onClick={() => nav('/signin')} />
        <div className="mt-6"><EmailChip value={state.email} onEdit={() => nav('/signin')} /></div>
        <h1 className="mt-8 text-[22px] font-medium text-[#2f2f3a]">Enter your password</h1>
        <p className="mt-2 text-[16px] text-[#6b6b78]">Welcome back! Enter your password to continue.</p>
        <div className="mt-6">
          <PasswordInput value={pw} onChange={(e) => { setPw(e.target.value); setError('') }} placeholder="Password" error={error} autoFocus />
        </div>
        <div className="mt-3 text-right">
          <button type="button" onClick={() => nav('/forgot', { state })} className="text-[16px] font-semibold text-[#1a1a1f]">Forgot password?</button>
        </div>
        <div className="mt-6"><Btn type="submit" disabled={!pw}>Log In</Btn></div>
      </form>
    </Shell>
  )
}