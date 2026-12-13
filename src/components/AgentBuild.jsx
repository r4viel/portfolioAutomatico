import { useLayoutEffect, useRef, useState } from 'react'

// Efeito "agentic build": um agente monta cada bloco da página quando ele aparece na tela.
const BLOCKS = [
  ['.site-header', 'Header'], ['.hero .eyebrow', 'Eyebrow'], ['.hero h1', 'Título'],
  ['.hero-subtitle', 'Descrição'], ['.hero .primary-button', 'Botão'], ['.hero-logo', 'Logo'],
  ['.section-heading', 'Cabeçalho'], ['.intro-card', 'Introdução'], ['.projects-toolbar', 'Barra'],
  ['.project-card', 'Projeto'], ['.info-card', 'Card'], ['.social-card', 'Rede social'],
  ['.contact-panel', 'Contato'], ['.site-footer', 'Rodapé'],
]
const SELECTOR = BLOCKS.map(([s]) => s).join(',')

export default function AgentBuild() {
  const [log, setLog] = useState([])
  const [pos, setPos] = useState(null)
  const skipRef = useRef(() => {})

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const seen = new Set()
    const queue = []
    let timer = null

    const reveal = (el) => {
      el.classList.remove('agent-pending')
      el.classList.add('agent-in')
    }
    const step = () => {
      const el = queue.shift()
      if (!el) { timer = null; setPos(null); setLog([]); return }
      const r = el.getBoundingClientRect()
      reveal(el)
      if (r.bottom > 0) { // blocos que já passaram são montados sem o cursor
        const name = BLOCKS.find(([s]) => el.matches(s))[1]
        setPos({ x: Math.min(r.left + r.width * 0.6, window.innerWidth - 80), y: Math.max(r.top + Math.min(r.height / 2, 120), 0) })
        setLog((l) => [...l, { id: seen.size - queue.length, text: `✓ ${name} renderizado` }].slice(-3))
      }
      timer = setTimeout(step, queue.length > 4 ? 110 : 320)
    }

    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e) => { io.unobserve(e.target); queue.push(e.target) })
      if (queue.length && !timer) timer = setTimeout(step, 250)
    }, { threshold: 0.1 })

    const scan = () => document.querySelectorAll(SELECTOR).forEach((el) => {
      if (seen.has(el)) return
      seen.add(el)
      el.classList.add('agent-pending')
      io.observe(el)
    })
    scan()
    const mo = new MutationObserver(scan) // projetos do GitHub chegam depois
    mo.observe(document.querySelector('main'), { childList: true, subtree: true })

    const stop = () => {
      clearTimeout(timer); io.disconnect(); mo.disconnect()
      seen.forEach((el) => el.classList.remove('agent-pending'))
      setPos(null); setLog([])
    }
    skipRef.current = stop
    return () => { stop(); seen.forEach((el) => el.classList.remove('agent-in')) }
  }, [])

  return (
    <>
      {log.length > 0 && (
        <button className="agent-log" onClick={() => skipRef.current()}>
          {log.map((line) => <span key={line.id}>{line.text}</span>)}
          <small>toque aqui para pular</small>
        </button>
      )}
      {pos && <span className="agent-cursor" aria-hidden="true" style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}>agente</span>}
    </>
  )
}
