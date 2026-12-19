import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const nav = useNavigate()
  return (
    <div className="min-h-screen bg-neutral-100">
      <nav className="flex justify-between items-center px-8 py-4 bg-white shadow">
        <span className="font-semibold">Logo</span>
        <button onClick={() => nav('/signin')} className="bg-black text-white px-4 py-2 rounded">Sign In</button>
      </nav>
      <section className="text-center py-32">
        <h1 className="text-4xl font-bold">Hero heading</h1>
        <p className="mt-4 text-neutral-500">Hero subtext</p>
      </section>
    </div>
  )
}