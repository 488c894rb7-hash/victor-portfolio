import { embed } from '../lib/media.js'

export default function Player({ url, title }) {
  const m = embed(url)
  if (!m) return <div className="nov"><b>Video coming soon</b><span>Add a YouTube, Vimeo or Google Drive link to this project.</span></div>
  if (m.t === 'v') return <video src={m.s} controls autoPlay playsInline />
  return <iframe src={m.s} title={title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
}
