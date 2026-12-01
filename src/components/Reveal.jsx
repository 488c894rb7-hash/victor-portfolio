import { useEffect, useRef } from 'react'

// Fades and lifts an element in when it scrolls into view
export default function Reveal({ as: T = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.disconnect() }
    }, { threshold: 0.1 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <T ref={ref} className={('reveal ' + className).trim()} {...rest}>{children}</T>
}
