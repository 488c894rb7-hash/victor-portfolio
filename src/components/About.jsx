import { useState } from 'react'
import Reveal from './Reveal.jsx'

export default function About() {
  const [hasPhoto, setHasPhoto] = useState(true)
  return (
    <section id="about">
      <div className="about">
        <Reveal className="portrait" style={hasPhoto ? { position: 'relative', padding: 0, overflow: 'hidden' } : undefined}>
          {hasPhoto ? (
            <img
              src="/portrait.jpg"
              alt="Victor Aguda"
              onError={() => setHasPhoto(false)}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
            />
          ) : 'Portrait — Victor Aguda'}
        </Reveal>
        <Reveal>
          <div className="num" style={{ marginBottom: 18 }}>About me</div>
          <h2 style={{ marginBottom: 30 }}>Story first.<br />Always.</h2>
          <p>I’m Victor, a creative video editor who is passionate about storytelling and visual creativity. I turn ideas into films that feel alive, shaping pace, sound, colour and emotion until every frame earns its place.</p>
        </Reveal>
      </div>
    </section>
  )
}
