import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import SportlasedPage from './pages/HomePage'
import LisaSportlane from './pages/LisaSportlane'
import LisaTulemus from './pages/LisaTulemus'

function App() {
  return (
    <>
      <Link to="/">
        <button>Sportlased</button>
      </Link>

      <Link to="/lisa-sportlane">
        <button>Lisa sportlane</button>
      </Link>

      <Link to="/lisa-tulemus">
        <button>Lisa tulemus</button>
      </Link>

      <Routes>
        <Route path="/" element={<SportlasedPage />} />
        <Route path="/lisa-sportlane" element={<LisaSportlane />} />
        <Route path="/lisa-tulemus" element={<LisaTulemus />} />
      </Routes>
    </>
  )
}

export default App
