import { useState } from 'react'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'

export const EXISTING_EMAIL = 'aanya@example.com'
export const EXISTING_PHONE = '9876543210'
export const emailOk = (v) => /^\S+@\S+\.\S+$/.test(v)
export const login = (u) => localStorage.setItem('user', JSON.stringify(u))

export function Shell({ children, width = 'max-w-[584px]', pad = 'px-[61px]' }) {
  return (
    <div className="min-h-screen bg-[#fafafa] grid place-items-center p-4">
      <div className={`w-full ${width} ${pad} bg-white rounded-[32px] border border-[#e3e3e3] shadow-[0_12px_40px_rgba(0,0,0,0.08)]`}>
        {children}
      </div>
    </div>
  )
}

export const Btn = ({ children, disabled, ...p }) => (
  <button disabled={disabled} {...p}
    className={`w-full h-12 rounded-xl text-[16px] font-semibold transition ${disabled ? 'bg-[#e4e4e6] text-[#a9a9ae] cursor-not-allowed' : 'bg-[#1a1a1f] text-white hover:bg-black'}`}>
    {children}
  </button>
)

export const Input = ({ error, right, ...p }) => (
  <div>
    <div className="relative">
      <input {...p}
        className={`w-full h-14 rounded-xl border bg-white px-4 text-[16px] text-[#2f2f3a] placeholder:text-[#6b6b78] outline-none focus:border-[#1a1a1f] ${error ? 'border-red-500' : 'border-[#e3e3e6]'} ${right ? 'pr-12' : ''}`} />
      {right && <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[#2f2f3a]">{right}</div>}
    </div>
    {error && <p className="mt-2 text-[13px] text-red-600">{error}</p>}
  </div>
)

export function PasswordInput({ error, ...p }) {
  const [show, setShow] = useState(false)
  return (
    <Input {...p} type={show ? 'text' : 'password'} error={error}
      right={<button type="button" onClick={() => setShow(!show)} aria-label="Toggle password">{show ? <EyeOff size={20} /> : <Eye size={20} />}</button>} />
  )
}

export const Back = ({ onClick }) => (
  <button type="button" onClick={onClick} aria-label="Back" className="text-[#6b6b78]"><ArrowLeft size={20} /></button>
)

export const EmailChip = ({ value, onEdit }) => (
  <div className="flex items-center justify-between h-14 rounded-xl bg-[#f0efec] px-4 text-[16px] text-[#2f2f3a]">
    <span className="truncate">{value}</span>
    <button type="button" onClick={onEdit} className="font-semibold text-[#1a1a1f]">Edit</button>
  </div>
)

export const CheckerCircle = () => (
  <div className="mx-auto w-[72px] h-[72px] rounded-full"
    style={{ backgroundImage: 'conic-gradient(#ececec 25%, #f8f8f8 0 50%, #ececec 0 75%, #f8f8f8 0)', backgroundSize: '12px 12px' }} />
)

export const GoogleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
)

export const AppleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="#000">
    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
  </svg>
)