import { useNavigate } from 'react-router-dom'
import { Image as ImageIcon, CreditCard, Link2 } from 'lucide-react'
import { Btn } from '../components/auth'

const rows = [
  [ImageIcon, 'Post exclusive content for your subscribers'],
  [CreditCard, 'Sell memberships & one-off unlocks'],
  [Link2, 'Replace every other bio link with this one'],
]

export default function Welcome() {
  const nav = useNavigate()
  const u = JSON.parse(localStorage.getItem('user') || '{}')
  return (
    <div className="min-h-screen bg-[#fafafa] grid place-items-center p-4">
      <div className="w-full max-w-[540px]">
        <h1 className="text-center text-[28px] font-bold text-[#2f2f3a]">You're all set{u.first ? `, ${u.first}` : ''}!</h1>
        <p className="mt-2 text-center text-[16px] text-[#6b6b78]">creators.app/{u.username || 'username'}</p>
        <div className="mt-8 bg-white rounded-3xl border border-[#e3e3e3] shadow-[0_8px_30px_rgba(0,0,0,0.06)] px-8 py-7 space-y-6">
          {rows.map(([Icon, t]) => (
            <div key={t} className="flex items-center gap-4 text-[17px] text-[#6b6b78]"><Icon size={18} className="text-[#2f2f3a]" /> {t}</div>
          ))}
        </div>
        <div className="mt-6"><Btn onClick={() => nav('/booking')}>Go to dashboard</Btn></div>
      </div>
    </div>
  )
}