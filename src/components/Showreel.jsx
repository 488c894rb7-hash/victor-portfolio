import { useState } from 'react'
import Reveal from './Reveal.jsx'
import Player from './Player.jsx'
import { ph } from '../lib/media.js'

export default function Showreel({ url }) {
  const [on, setOn] = useState(false)
  return (
    <section id="reel-s" style={{ paddingTop: 0 }}>
      <Reveal className="sh"><h2>Showreel</h2><span className="num">The best of my work, in one reel</span></Reveal>
      <Reveal className="reel" id="reel" style={{ background: ph(2) }}>
        {on ? <Player url={url} title="Showreel" /> : (
          <button className="play" aria-label="Play showreel" onClick={() => setOn(true)}><i /><span>Watch showreel</span></button>
        )}
      </Reveal>
    </section>
  )
}
