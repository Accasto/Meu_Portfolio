import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const halo = useRef(null)
  const dot = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    setEnabled(window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('has-cursor')
    let x = 0
    let y = 0
    let hx = 0
    let hy = 0
    let raf = 0
    let first = true

    const tick = () => {
      hx += (x - hx) * 0.18
      hy += (y - hy) * 0.18
      halo.current.style.transform = `translate3d(${hx}px, ${hy}px, 0)`
      raf = Math.abs(x - hx) + Math.abs(y - hy) > 0.4 ? requestAnimationFrame(tick) : 0
    }
    const show = (v) => {
      halo.current.style.opacity = v
      dot.current.style.opacity = v
    }
    const move = (e) => {
      x = e.clientX
      y = e.clientY
      if (first) {
        hx = x
        hy = y
        first = false
      }
      dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      show(1)
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const over = (e) => {
      root.dataset.hover = e.target.closest?.('a, button, [role="button"], input, textarea') ? 'true' : 'false'
    }
    const down = () => (root.dataset.press = 'true')
    const up = () => (root.dataset.press = 'false')
    const leave = () => show(0)

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over, { passive: true })
    document.addEventListener('pointerdown', down, { passive: true })
    document.addEventListener('pointerup', up, { passive: true })
    root.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      root.classList.remove('has-cursor')
      delete root.dataset.hover
      delete root.dataset.press
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      document.removeEventListener('pointerdown', down)
      document.removeEventListener('pointerup', up)
      root.removeEventListener('pointerleave', leave)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <>
      <div ref={halo} className="cur cur-halo opacity-0" aria-hidden="true">
        <i />
      </div>
      <div ref={dot} className="cur cur-dot opacity-0" aria-hidden="true">
        <i />
      </div>
    </>
  )
}
