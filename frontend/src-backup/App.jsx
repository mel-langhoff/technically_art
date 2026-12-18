import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import './App.css'

function Placeholder({ title }) {
  return (
    <main className="placeholder-page">
      <h1>{title}</h1>
      <p>Currently in rehearsal.</p>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/features"
          element={<Placeholder title="Features" />}
        />

        <Route
          path="/gallery"
          element={<Placeholder title="Gallery" />}
        />

        <Route
          path="/download"
          element={<Placeholder title="Download" />}
        />

        <Route
          path="/docs"
          element={<Placeholder title="Documentation" />}
        />

        <Route
          path="/about"
          element={<Placeholder title="About" />}
        />

        <Route
          path="*"
          element={<Placeholder title="Wrong Stage" />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App