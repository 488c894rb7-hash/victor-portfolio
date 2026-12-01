import { useState } from 'react'
import Reveal from './Reveal.jsx'
import { CATEGORIES } from '../lib/portfolio.js'
import { ph, safe } from '../lib/media.js'

export default function Work({ items, onOpen }) {
  const [filter, setFilter] = useState('All')
  return (
    <section id="work">
      <Reveal className="sh"><h2>Selected<br />Works</h2><span className="num">Cinematic edits · Events · BTS · Talking heads · Music videos · Stories</span></Reveal>
      <Reveal className="chips">
        {['All', ...CATEGORIES].map((k) => (
          <button key={k} className={'chip' + (k === filter ? ' on' : '')} onClick={() => setFilter(k)}>{k}</button>
        ))}
      </Reveal>
      <div className="grid">
        {items.map((p, i) => (filter === 'All' || p.cat === filter) && (
          <Reveal as="article" key={p.id} className="card" tabIndex={0} onClick={() => onOpen(p)} onKeyDown={(e) => e.key === 'Enter' && onOpen(p)}>
            <div className="th" style={{ background: ph(i) }}>
              {safe(p.thumb) && <img src={p.thumb} alt={p.title + ' thumbnail'} loading="lazy" />}
              <span className="pl">▶</span>
            </div>
            <div className="meta">
              <span className="cat">{p.cat}</span><h3>{p.title}</h3><p>{p.desc}</p><span className="w">Watch full video →</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
