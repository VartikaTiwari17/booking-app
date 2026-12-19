import { useEffect, useRef, useState } from 'react'
import { Image as ImageIcon } from 'lucide-react'

const BOX = 307
const CIRCLE = 228

export default function CropModal({ src, onCancel, onSave }) {
  const imgRef = useRef(null)
  const drag = useRef(null)
  const [nat, setNat] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [off, setOff] = useState({ x: 0, y: 0 })

  const base = nat ? Math.max(CIRCLE / nat.w, CIRCLE / nat.h) : 1
  const s = base * zoom
  const clamp = (o) => {
    if (!nat) return o
    const mx = (nat.w * s - CIRCLE) / 2, my = (nat.h * s - CIRCLE) / 2
    return { x: Math.max(-mx, Math.min(mx, o.x)), y: Math.max(-my, Math.min(my, o.y)) }
  }
  useEffect(() => { setOff((o) => clamp(o)) }, [zoom, nat]) // eslint-disable-line

  const down = (e) => { drag.current = { x: e.clientX, y: e.clientY, o: off }; e.currentTarget.setPointerCapture(e.pointerId) }
  const move = (e) => {
    if (!drag.current) return
    setOff(clamp({ x: drag.current.o.x + e.clientX - drag.current.x, y: drag.current.o.y + e.clientY - drag.current.y }))
  }
  const up = () => { drag.current = null }

  const save = () => {
    const c = document.createElement('canvas')
    c.width = c.height = 400
    const sx = (nat.w * s / 2 - CIRCLE / 2 - off.x) / s
    const sy = (nat.h * s / 2 - CIRCLE / 2 - off.y) / s
    c.getContext('2d').drawImage(imgRef.current, sx, sy, CIRCLE / s, CIRCLE / s, 0, 0, 400, 400)
    onSave(c.toDataURL('image/jpeg', 0.9))
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/25 backdrop-blur-md p-4">
      <div className="w-full max-w-[360px] bg-white rounded-[28px] shadow-2xl px-6 py-7">
        <h2 className="text-center text-[20px] font-semibold text-[#2f2f3a]">Crop your photo</h2>
        <p className="mt-3 text-center text-[13px] leading-snug text-[#6b6b78]">For best results, use a PNG or JPG image at least 300 × 300px.</p>

        <div className="mt-5 relative mx-auto overflow-hidden rounded-2xl bg-black touch-none cursor-grab select-none"
          style={{ width: BOX, height: BOX }} onPointerDown={down} onPointerMove={move} onPointerUp={up}>
          <img ref={imgRef} src={src} alt="" draggable={false}
            onLoad={(e) => setNat({ w: e.target.naturalWidth, h: e.target.naturalHeight })}
            style={nat
              ? { position: 'absolute', maxWidth: 'none', width: nat.w * s, height: nat.h * s, left: BOX / 2 + off.x - (nat.w * s) / 2, top: BOX / 2 + off.y - (nat.h * s) / 2 }
              : { position: 'absolute', opacity: 0 }} />
          <div className="absolute rounded-full border-2 border-white pointer-events-none"
            style={{ width: CIRCLE, height: CIRCLE, left: (BOX - CIRCLE) / 2, top: (BOX - CIRCLE) / 2, boxShadow: '0 0 0 999px rgba(0,0,0,0.45)' }} />
        </div>

        <div className="mt-5 flex items-center gap-3 text-[#2f2f3a]">
          <ImageIcon size={14} />
          <input type="range" min="1" max="3" step="0.01" value={zoom} onChange={(e) => setZoom(+e.target.value)} className="flex-1 accent-[#d0d0d3]" />
          <ImageIcon size={20} />
        </div>

        <div className="mt-5 grid grid-cols-[1fr_1.4fr] gap-3">
          <button onClick={onCancel} className="h-11 text-[15px] text-[#6b6b78]">Cancel</button>
          <button onClick={save} disabled={!nat} className="h-11 rounded-xl bg-[#1a1a1f] text-white text-[15px] font-medium disabled:opacity-40">Save Photo</button>
        </div>
      </div>
    </div>
  )
}