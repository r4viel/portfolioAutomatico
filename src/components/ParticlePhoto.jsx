import { useEffect, useRef } from 'react'

const AVATAR = 'https://avatars.githubusercontent.com/u/127047447?v=4&s=460'
const FALLBACK = '/imgs/fotosite.jpeg'
const SIZE = 340 // área do canvas
const PHOTO = 260 // área da foto
const STEP = 2.5 // tamanho de cada partícula

// Foto feita de partículas: se desintegra na lateral e se espalha com o mouse/toque.
export default function ParticlePhoto() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = canvas.height = SIZE * dpr
    ctx.scale(dpr, dpr)
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: -999, y: -999 }
    let parts = [], frame = 0, visible = true, alive = true

    const load = (src) => {
      const img = new Image()
      img.crossOrigin = 'anonymous' // necessário para ler os pixels
      img.onload = () => alive && build(img)
      img.onerror = () => alive && src !== FALLBACK && load(FALLBACK)
      img.src = src
    }

    const build = (img) => {
      const n = Math.round(PHOTO / STEP)
      const off = document.createElement('canvas')
      off.width = off.height = n
      const o = off.getContext('2d', { willReadFrequently: true })
      const side = Math.min(img.width, img.height)
      o.drawImage(img, (img.width - side) / 2, (img.height - side) * 0.3, side, side, 0, 0, n, n)
      const data = o.getImageData(0, 0, n, n).data
      const gap = (SIZE - PHOTO) / 2
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const k = (j * n + i) * 4
        if (data[k + 3] < 128) continue
        const x = gap + i * STEP, y = gap + j * STEP
        // quanto mais à direita, maior a chance de a partícula ficar solta
        const t = Math.max(0, (i / n - 0.68) / 0.32)
        const loose = Math.random() < t * 0.7
        parts.push({ hx: x, hy: y, x: Math.random() * SIZE, y: Math.random() * SIZE, vx: 0, vy: 0, loose,
          seed: Math.random() * 6.28, color: `rgb(${data[k]},${data[k + 1]},${data[k + 2]})` })
      }
    }

    const draw = (time) => {
      frame = requestAnimationFrame(draw)
      if (!visible) return
      ctx.clearRect(0, 0, SIZE, SIZE)
      for (const p of parts) {
        let tx = p.hx, ty = p.hy
        if (p.loose && !calm) { // deriva para a direita e para cima, em ciclo
          const c = (time / 3000 + p.seed) % 1
          tx += c * 55; ty -= c * 22 + Math.sin(p.seed * 9) * 8 * c
        }
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy)
        if (d < 55 && d > 0) { const f = (55 - d) / 55 * 5; p.vx += dx / d * f; p.vy += dy / d * f }
        p.vx = (p.vx + (tx - p.x) * 0.04) * 0.84
        p.vy = (p.vy + (ty - p.y) * 0.04) * 0.84
        p.x += p.vx; p.y += p.vy
        ctx.fillStyle = p.color
        ctx.fillRect(p.x, p.y, STEP + 0.3, STEP + 0.3)
      }
    }

    const move = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = (e.clientX - r.left) * (SIZE / r.width)
      mouse.y = (e.clientY - r.top) * (SIZE / r.height)
    }
    const leave = () => { mouse.x = mouse.y = -999 }
    const events = { pointermove: move, pointerdown: move, pointerleave: leave, pointerup: leave, pointercancel: leave }
    Object.entries(events).forEach(([name, fn]) => canvas.addEventListener(name, fn))
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(canvas)
    load(AVATAR)
    frame = requestAnimationFrame(draw)

    return () => {
      alive = false
      cancelAnimationFrame(frame)
      io.disconnect()
      Object.entries(events).forEach(([name, fn]) => canvas.removeEventListener(name, fn))
    }
  }, [])

  return <canvas ref={ref} className="particle-photo" role="img" aria-label="Foto de Raviel em partículas" />
}
