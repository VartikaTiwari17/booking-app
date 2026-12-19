import { useState } from 'react'
import { useLocation, useNavigate, Navigate } from 'react-router-dom'
import { Shell, Btn, PasswordInput, Back, EmailChip } from '../components/auth'

export default function CreatePassword() {
  const nav = useNavigate()
  const { state } = useLocation()
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')
  if (!state?.email) return <Navigate to="/signin" replace />

  const submit = (e) => {
    e.preventDefault()
    if (!/[a-z]/i.test(pw) || !/\d/.test(pw) || !/[^a-z0-9]/i.test(pw)) return setError('Use a mix of letters, numbers & symbols.')
    nav('/profile', { state })
  }

  return (
    <Shell>
      <form onSubmit={submit} className="pt-10 pb-12">
        <Back onClick={() => nav('/signin')} />
        <div className="mt-6"><EmailChip value={state.email} onEdit={() => nav('/signin')} /></div>
        <h1 className="mt-8 text-[22px] font-medium text-[#2f2f3a]">Create a password</h1>
        <p className="mt-2 text-[16px] text-[#6b6b78]">You're creating a new Creators.app account.</p>
        <div className="mt-6">
          <PasswordInput value={pw} onChange={(e) => { setPw(e.target.value); setError('') }} placeholder="Create a password" error={error} autoFocus />
        </div>
        <p className="mt-3 text-[14px] text-[#6b6b78]">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>
        <div className="mt-6"><Btn type="submit" disabled={pw.length < 8}>Create Account</Btn></div>
      </form>
    </Shell>
  )
}