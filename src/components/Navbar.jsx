import React, { useState, useEffect } from 'react'
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  const links = ['home', 'about', 'education', 'skills', 'experience', 'contact']

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#home" className="brand">IT Portfolio</a>
        
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(l => (
            <a 
              key={l} 
              href={`#${l}`} 
              onClick={() => setOpen(false)}
            >
              {l.charAt(0).toUpperCase() + l.slice(1)}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <FiMoon /> : <FiSun />}
          </button>
          <button className="hamburger" onClick={() => setOpen(v => !v)} aria-label="Menu">
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  )
}
