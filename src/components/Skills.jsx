import Reveal from './Reveal.jsx'

const SKILLS = ['CapCut Desktop', 'Adobe Premiere Pro', 'Video Editing', 'Motion Graphics', 'Colour Grading', 'Sound Design', 'Visual Storytelling']

export default function Skills() {
  return (
    <section id="skills">
      <Reveal className="sh"><h2>Skills</h2><span className="num">Tools &amp; craft</span></Reveal>
      <Reveal as="ul" className="skills">{SKILLS.map((s) => <li key={s}>{s}</li>)}</Reveal>
    </section>
  )
}
