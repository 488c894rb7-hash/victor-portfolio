import { useCallback, useEffect, useState } from 'react'
import { fallbackData, getPortfolio } from './lib/portfolio.js'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Showreel from './components/Showreel.jsx'
import Work from './components/Work.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import VideoModal from './components/VideoModal.jsx'

export default function App() {
  const [data, setData] = useState(fallbackData)
  const [open, setOpen] = useState(null)
  useEffect(() => { getPortfolio().then(setData).catch(() => {}) }, [])
  const close = useCallback(() => setOpen(null), [])
  return (
    <>
      <Nav />
      <Hero />
      {data.reel && <Showreel url={data.reel} />}
      <Work items={data.items} onOpen={setOpen} />
      <About />
      <Skills />
      <Contact cfg={data.cfg} />
      <Footer />
      <VideoModal project={open} onClose={close} />
    </>
  )
}
