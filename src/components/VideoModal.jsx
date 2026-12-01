import { useEffect } from 'react'
import Player from './Player.jsx'

export default function VideoModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  if (!project) return null
  return (
    <div id="modal" className="open" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="mi">
        <button className="x" aria-label="Close" onClick={onClose}>✕</button>
        <div id="mv"><Player url={project.url} title={project.title} /></div>
        <h3>{project.title}</h3>
        <p>{project.cat + (project.desc ? ' — ' + project.desc : '')}</p>
      </div>
    </div>
  )
}
