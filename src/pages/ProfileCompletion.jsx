import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Plus } from 'lucide-react'
import { Shell, Btn, Input, login } from '../components/auth'
import CropModal from '../components/CropModal'

const TAKEN = ['admin', 'creators', 'support', 'test', 'taken']
const label = 'block mb-2 text-[14px] text-[#6b6b78]'

export default function ProfileCompletion() {
  const nav = useNavigate()
  const fileRef = useRef(null)
  const [first, setFirst] = useState('')
  const [last, setLast] = useState('')
  const [username, setUsername] = useState('')
  const [photo, setPhoto] = useState('')
  const [cropSrc, setCropSrc] = useState('')
  const [photoError, setPhotoError] = useState('')
  const [userErr, setUserErr] = useState('')
  const [warned, setWarned] = useState(false)

  const onFile = (e) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    setPhotoError('')
    if (!/^image\/(png|jpe?g)$/.test(f.type)) return setPhotoError('Please upload a PNG or JPG image.')
    const r = new FileReader()
    r.onerror = () => setPhotoError('Upload failed. Please try again.')
    r.onload = () => {
      const im = new Image()
      im.onerror = () => setPhotoError('Upload failed. Please try again.')
      im.onload = () => (im.naturalWidth < 300 || im.naturalHeight < 300
        ? setPhotoError('Image must be at least 300 × 300px.')
        : setCropSrc(r.result))
      im.src = r.result
    }
    r.readAsDataURL(f)
  }

  const submit = (e) => {
    e.preventDefault()
    if (TAKEN.includes(username.toLowerCase())) return setUserErr('That username is taken. Try another.')
    if (!/^[a-z0-9_.]{3,20}$/i.test(username)) return setUserErr('Use 3–20 letters, numbers, "." or "_".')
    if (!photo && !warned) return setWarned(true)
    login({ first, last, username, photo })
    nav('/welcome')
  }

  return (
    <Shell width="max-w-[440px]" pad="px-10">
      <form onSubmit={submit} noValidate className="pt-12 pb-10">
        <h1 className="text-center text-[28px] font-bold text-[#2f2f3a]">Complete your profile</h1>
        <p className="mt-3 text-center text-[16px] text-[#6b6b78]">This is how fans will see you.</p>

        <div className="mt-6 flex justify-center">
          <div className="relative">
            <button type="button" onClick={() => fileRef.current.click()} aria-label="Upload photo"
              className="w-[90px] h-[90px] rounded-full bg-[#d9d9d9] overflow-hidden grid place-items-center">
              {photo ? <img src={photo} alt="Profile" className="w-full h-full object-cover" /> : <User size={40} strokeWidth={1.75} className="text-[#888]" />}
            </button>
            <button type="button" onClick={() => fileRef.current.click()} aria-label="Add photo"
              className="absolute -right-1 -bottom-1 w-[24px] h-[24px] rounded-full bg-[#2f2f3a] text-white grid place-items-center border-2 border-white">
              <Plus size={12} strokeWidth={3} />
            </button>
          </div>
        </div>
        <input ref={fileRef} type="file" accept="image/png,image/jpeg" className="hidden" onChange={onFile} />
        {photoError && <p className="mt-3 text-center text-[13px] text-red-600">{photoError}</p>}
        {warned && !photo && !photoError && (
          <p className="mt-3 text-center text-[13px] text-amber-700">Add a photo so fans can recognise you — or tap Continue again to skip.</p>
        )}

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div><label className={label}>First Name</label><Input value={first} onChange={(e) => setFirst(e.target.value)} placeholder="First name" /></div>
          <div><label className={label}>Last Name</label><Input value={last} onChange={(e) => setLast(e.target.value)} placeholder="Last name" /></div>
        </div>

        <div className="mt-5">
          <label className={label}>Username</label>
          <Input value={username} onChange={(e) => { setUsername(e.target.value.replace(/\s/g, '')); setUserErr('') }}
            placeholder="Choose a username" error={userErr} />
        </div>
        <p className="mt-4 text-center text-[14px] text-[#6b6b78]">creators.app/{username || 'username'}</p>

        <div className="mt-5"><Btn type="submit" disabled={!first || !last || !username}>Continue</Btn></div>
      </form>

      {cropSrc && <CropModal src={cropSrc} onCancel={() => setCropSrc('')} onSave={(d) => { setPhoto(d); setCropSrc(''); setWarned(false) }} />}
    </Shell>
  )
}