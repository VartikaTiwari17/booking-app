import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, CalendarClock } from 'lucide-react'
import Sidebar from '../components/Sidebar'

export default function Booking() {
  const nav = useNavigate()

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar />

      <main className="flex-1 flex flex-col gap-5 pt-10 pr-10 pb-12 pl-10 max-w-[1174px]">
        <header>
          <h1 className="text-2xl font-semibold">Bookings</h1>
          <p className="text-xs text-neutral-500 mt-1">Get booked for 1:1 calls by fans and brands.</p>
        </header>

        <section className="relative overflow-hidden rounded-2xl bg-[#17171f] text-white px-10 py-12 min-h-[403px] flex items-center">
          <div className="max-w-[460px] z-10">
            <p className="text-[10px] tracking-[0.15em] text-neutral-400">BOOKINGS · 1:1 CALLS</p>
            <h2 className="mt-4 text-[32px] leading-[1.15] font-semibold">
              Get paid for your time, and let brands come to you
            </h2>
            <p className="mt-4 text-xs text-neutral-400 leading-relaxed">
              Fans book paid video or voice calls with you. Brands book calls to talk collabs.
              You set the hours and prices — and approve every request.
            </p>
            <button onClick={() => nav('/booking/availability')}
              className="mt-6 inline-flex items-center gap-1.5 bg-white text-black text-xs font-medium px-4 py-2.5 rounded-lg">
              Set up bookings <ArrowUpRight size={12} />
            </button>
            <p className="mt-4 text-[10px] text-neutral-500">Takes about 3 minutes. Nothing goes live until you share your link.</p>
          </div>

          <div className="absolute right-0 top-0 h-full w-[45%] hidden md:block">
            <div className="absolute right-12 top-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full border border-white/10" />
            <div className="absolute right-24 top-1/2 -translate-y-1/2 w-[230px] h-[230px] rounded-full border border-white/10" />
            <div className="absolute right-28 top-[32%] -rotate-6 bg-white text-black rounded-xl p-3 w-[230px] shadow-xl">
              <div className="flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-neutral-200 text-[7px] grid place-items-center">P</div>
                  <div>
                    <p className="font-semibold">Priya Sharma</p>
                    <p className="text-neutral-400 text-[8px]">Video · 30 min · Thu 4:00 PM</p>
                  </div>
                </div>
                <span className="font-semibold">₹1,500</span>
              </div>
              <div className="mt-2 flex gap-2">
                <button className="flex-1 border border-neutral-200 rounded-md text-[9px] py-1">Decline</button>
                <button className="flex-1 bg-black text-white rounded-md text-[9px] py-1">Accept</button>
              </div>
            </div>
            <div className="absolute right-20 bottom-[24%] bg-white/95 text-black text-[9px] px-3 py-1.5 rounded-full shadow">
              Nike wants a collab call
            </div>
          </div>
        </section>

        <section className="border border-neutral-200 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-3 border-b border-neutral-200">
            <p className="text-[10px] tracking-wider text-neutral-500">GET STARTED · 2 STEPS + 2 OPTIONAL</p>
            <div className="flex items-center gap-2 text-[10px] text-neutral-400">
              <span className="w-8 h-[2px] bg-neutral-200" />
              <span>0 of 2 done</span>
            </div>
          </div>
          <div className="grid grid-cols-2 divide-x divide-neutral-200">
            <div className="p-6">
              <span className="w-5 h-5 rounded-full bg-neutral-100 text-[10px] grid place-items-center">1</span>
              <h3 className="mt-3 text-[13px] font-semibold">Set your hours & prices</h3>
              <p className="mt-1 text-[11px] text-neutral-500">Pick when people can book you and what each call costs — all on one page.</p>
              <button onClick={() => nav('/booking/availability')}
                className="mt-4 inline-flex items-center gap-1.5 bg-black text-white text-[10px] font-medium px-3 py-2 rounded-md">
                <CalendarClock size={11} /> Set hours & prices
              </button>
            </div>
            <div className="p-6">
              <span className="w-5 h-5 rounded-full bg-neutral-100 text-[10px] grid place-items-center">2</span>
              <h3 className="mt-3 text-[13px] font-semibold flex items-center gap-2">
                Let AI take brand calls
                <span className="text-[8px] font-normal text-neutral-500 bg-neutral-100 border border-neutral-200 rounded px-1.5 py-0.5">Optional</span>
              </h3>
              <p className="mt-1 text-[11px] text-neutral-500">Your AI agent talks in your voice, finds out brand budget and timeline, and sends you a summary.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}