import { useEffect, useRef, useState } from 'react'

const links = [
  ['Início', '#inicio'],
  ['Introdução', '#introducao'],
  ['Projetos', '#projetos'],
  ['Sobre', '#sobre'],
  ['Social', '#redes'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const headerRef = useRef(null)

  // Fecha ao clicar/tocar fora ou apertar Esc
  useEffect(() => {
    if (!open) return
    const outside = (e) => { if (!headerRef.current.contains(e.target)) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  return (
    <header ref={headerRef} className="site-header">
      <div className="nav-container">
        <a className="logo" href="#inicio" onClick={() => setOpen(false)}>RavielDev</a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open}>
          <i /><i /><i />
        </button>
        <nav className={open ? 'nav-menu open' : 'nav-menu'}>
          {links.map(([label, href], i) => (
            <a key={href} style={{ '--i': i }} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
