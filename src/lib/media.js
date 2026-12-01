// Cinematic gradient used when a project has no thumbnail
export const ph = (i) => {
  const h = (i * 47 + 210) % 360
  return `radial-gradient(120% 90% at 25% 15%,hsl(${h} 42% 30%),transparent 60%),radial-gradient(90% 90% at 85% 95%,hsl(${h + 45} 50% 18%),transparent 55%),#0a0a0a`
}
export const safe = (u) => /^(\/|https:\/\/)/.test(u || '')

// Turns a YouTube / Vimeo / Google Drive / direct video link into something we can play
export function embed(u) {
  u = (u || '').trim()
  let m
  if ((m = u.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/))) return { t: 'f', s: 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0' }
  if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/))) return { t: 'f', s: 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1' }
  if ((m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/))) return { t: 'f', s: 'https://drive.google.com/file/d/' + m[1] + '/preview' }
  if (/^https:\/\/\S+\.(mp4|webm|mov)(\?\S*)?$/i.test(u)) return { t: 'v', s: u }
  return null
}
