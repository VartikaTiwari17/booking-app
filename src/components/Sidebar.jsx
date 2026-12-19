import { Link } from 'react-router-dom'
import { Home, CalendarDays, MessageCircle, BarChart3, Briefcase, Zap, FileText, Wallet, BookOpen, ChevronRight, ChevronsUpDown } from 'lucide-react'

const Section = ({ title, children }) => (
  <div className="mt-5">
    <p className="px-3 mb-1 text-[10px] tracking-wider text-neutral-400 uppercase">{title}</p>
    <div className="space-y-0.5">{children}</div>
  </div>
)

const Item = ({ icon: Icon, label, active, badge, to = '#' }) => (
  <Link to={to}
    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] ${active ? 'bg-white shadow-sm border border-neutral-200 font-medium' : 'text-neutral-600 hover:bg-neutral-100'}`}>
    <Icon size={14} />
    <span className="flex-1">{label}</span>
    {badge && <span className="bg-red-500 text-white text-[10px] w-4 h-4 rounded-full grid place-items-center">{badge}</span>}
  </Link>
)

export default function Sidebar() {
  return (
    <aside className="w-[266px] shrink-0 bg-[#fafafa] border-r border-neutral-200 p-4 flex flex-col min-h-screen">
      <div className="flex items-center gap-2 px-1 py-2">
        <div className="w-5 h-5 rounded bg-black" />
        <span className="font-semibold text-sm">Creators.app</span>
      </div>

      <p className="mt-4 px-1 mb-1 text-[10px] tracking-wider text-neutral-400">YOUR WEBSITE</p>
      <div className="flex items-center gap-2 bg-white border border-neutral-200 rounded-lg px-3 py-2">
        <div className="w-5 h-5 rounded-full bg-neutral-200 text-[8px] grid place-items-center">AK</div>
        <span className="text-xs flex-1">creators.app/aanya</span>
        <ChevronRight size={12} />
      </div>

      <Section title="Overview">
        <Item icon={Home} label="Home" />
        <Item icon={CalendarDays} label="Bookings" active to="/booking" />
        <Item icon={MessageCircle} label="Messages" />
        <Item icon={BarChart3} label="Analytics" />
      </Section>
      <Section title="Main">
        <Item icon={Briefcase} label="Brands & Work" badge="3" />
        <Item icon={Zap} label="DM Automation" />
        <Item icon={FileText} label="Scheduling Posts" />
      </Section>
      <Section title="More">
        <Item icon={Wallet} label="Wallet & Earnings" />
        <Item icon={BookOpen} label="Learn & Earn" />
      </Section>

      <div className="mt-auto flex items-center gap-2 bg-white border border-neutral-200 rounded-lg p-2">
        <div className="w-7 h-7 rounded-full bg-neutral-200 text-[10px] grid place-items-center">KD</div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium">Karina Dang</p>
          <p className="text-[10px] text-neutral-400 truncate">karinadang.design@gmail.com</p>
        </div>
        <ChevronsUpDown size={12} />
      </div>
    </aside>
  )
}