import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Experiences from './pages/Experiences.jsx'
import Events from './pages/Events.jsx'
import PracticalInfo from './pages/PracticalInfo.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="experiences" element={<Experiences />} />
        <Route path="evenements" element={<Events />} />
        <Route path="infos-pratiques" element={<PracticalInfo />} />
      </Route>
    </Routes>
  )
}
