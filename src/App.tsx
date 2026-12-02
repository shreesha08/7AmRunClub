import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import Home from './pages/Home'
import Placeholder from './pages/Placeholder'
import AdminLogin from './pages/auth/AdminLogin'
import ForgotPassword from './pages/auth/ForgotPassword'
import Login from './pages/auth/Login'
import SignUp from './pages/auth/SignUp'

function ScrollToTop() {
  const { pathname } = useLocation()
  // Block body on purpose: newer Chrome returns a Promise from scrollTo, and an
  // effect must not return anything except a cleanup function.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// The 10 screens = 10 pages.
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/register"
          element={<Placeholder eyebrow="Harbour Sunrise Run — Batch 04" title="Registration" description="Early miles. Good people. Every run starts at 7." />}
        />
        <Route
          path="/gallery"
          element={<Placeholder eyebrow="Archive · Full-Colour Frames" title="Gallery" description="Every morning run, captured in full colour." />}
        />
        <Route path="/profile" element={<Placeholder eyebrow="01 · Runner Dossier" title="User Profile" description="Your runs, registrations and kilometres." />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={<Placeholder eyebrow="Harbour Sunrise Run — Batch 04" title="Event & Registrations" description="Publish the next run and verify payments." />}
        />
        <Route
          path="/admin/media"
          element={<Placeholder eyebrow="Harbour Sunrise Run — Batch 04" title="Photo Upload" description="Choose what appears on Home and in the Gallery." />}
        />
      </Routes>
    </BrowserRouter>
  )
}
