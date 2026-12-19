import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import SignIn from './pages/SignIn'
import Password from './pages/Password'
import CreatePassword from './pages/CreatePassword'
import Forgot from './pages/Forgot'
import Otp from './pages/Otp'
import ProfileCompletion from './pages/ProfileCompletion'
import Welcome from './pages/Welcome'
import Booking from './booking/Booking'
import Availability from './booking/Availability'

const Protected = ({ children }) => (localStorage.getItem('user') ? children : <Navigate to="/signin" replace />)

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/password" element={<Password />} />
      <Route path="/create-password" element={<CreatePassword />} />
      <Route path="/forgot" element={<Forgot />} />
      <Route path="/otp" element={<Otp />} />
      <Route path="/profile" element={<ProfileCompletion />} />
      <Route path="/welcome" element={<Welcome />} />
      <Route path="/booking" element={<Protected><Booking /></Protected>} />
      <Route path="/booking/availability" element={<Protected><Availability /></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}