import { Outlet } from 'react-router-dom'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'

export default function Layout() {
  return (
    <div className="min-h-screen bg-white text-immersia-neutral">
      <Navbar />
      <main id="contenu" className="relative">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
