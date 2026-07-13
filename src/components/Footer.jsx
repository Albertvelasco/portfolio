import React from 'react'
import { FiFacebook, FiLinkedin, FiInstagram } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="social-links">
          <a href="https://m.me/albert.velasco.725318" target="_blank" rel="noopener noreferrer" aria-label="Facebook Chat"><FiFacebook /></a>
          <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href="https://www.instagram.com/albert90244?igsh=M2M5dHlxbmRlN2Y0" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FiInstagram /></a>
        </div>
        <p>© {new Date().getFullYear()} IT Portfolio. All rights reserved.</p>
        <p className="muted" style={{ fontSize: '0.9rem' }}>Built with React & Framer Motion</p>
      </div>
    </footer>
  )
}
