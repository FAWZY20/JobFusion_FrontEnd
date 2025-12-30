import './App.css'
import Header from './component/header'
import Hero from './component/hero'
import Sections from './component/sections'
import Footer from './component/footer'
import Contact from './component/contact'
import Search from './component/search'
import About from './component/about'
import HowItWorks from './component/howitworks'
import Legal from './component/legal'
import Privacy from './component/privacy'
import Terms from './component/terms'
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Sections />
              </>
            }
          />
          <Route path="/contact" element={<Contact />} />
          <Route path="/search" element={<Search />} />
          <Route path="/about" element={<About />} />
          <Route path="/howitworks" element={<HowItWorks />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
