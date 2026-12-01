import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section id="about">
      <div className="about">
        <Reveal className="portrait">Portrait — Victor Aguda</Reveal>
        <Reveal>
          <div className="num" style={{ marginBottom: 18 }}>About me</div>
          <h2 style={{ marginBottom: 30 }}>Story first.<br />Always.</h2>
          <p>I’m Victor, a creative video editor who is passionate about storytelling and visual creativity. I turn ideas into films that feel alive, shaping pace, sound, colour and emotion until every frame earns its place.</p>
        </Reveal>
      </div>
    </section>
  )
}
