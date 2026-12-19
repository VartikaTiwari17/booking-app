import { useState } from 'react'
import { useLocation, useNavigate, Navigate } from 'react-router-dom'
import { Shell, Btn, Back, EmailChip } from '../components/auth'

export default function Forgot() {
  const nav = useNavigate()
  const { state } = useLocation()
  const [sent, setSent] = useState(false)
  if (!state?.email) return <Navigate to="/signin" replace />

  return (
    <Shell>
      <div className="pt-10 pb-12">
        <Back onClick={() => nav('/password', { state })} />
        <div className="mt-6"><EmailChip value={state.email} onEdit={() => nav('/signin')} /></div>
        {!sent ? (
          <>
            <h1 className="mt-8 text-[22px] font-medium text-[#2f2f3a]">Reset your password</h1>
            <p className="mt-2 text-[16px] text-[#6b6b78]">We'll send a reset link to the email above.</p>
            <div className="mt-6"><Btn onClick={() => setSent(true)}>Send Reset Link</Btn></div>
          </>
        ) : (
          <>
            <h1 className="mt-8 text-[22px] font-medium text-[#2f2f3a]">Check your email</h1>
            <p className="mt-2 text-[16px] text-[#6b6b78]">We sent a password reset link to {state.email}.</p>
            <div className="mt-6"><Btn onClick={() => nav('/password', { state })}>Back to Log In</Btn></div>
          </>
        )}
      </div>
    </Shell>
  )
}