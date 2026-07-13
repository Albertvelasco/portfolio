import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSend, FiCheckCircle, FiXCircle, FiMail, FiFacebook, FiInstagram } from 'react-icons/fi'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('') // '', 'sending', 'success', 'error'

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch("https://formsubmit.co/ajax/velasco.albert2030@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: "New Contact from IT Portfolio!"
        })
      })

      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
        setTimeout(() => setStatus(''), 5000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus(''), 5000)
      }
    } catch (err) {
      setStatus('error')
      setTimeout(() => setStatus(''), 5000)
    }
  }

  return (
    <section id="contact" className="section container">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Contact Me
      </motion.h2>
      <div className="contact-grid">
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        >
          <div className="card" style={{ gap: '1.5rem', justifyContent: 'center' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Let's Connect</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              I'm open to discussing new projects, creative ideas, or opportunities. Feel free to contact me directly via email or reach out on social media.
            </p>

            <div className="contact-info-list" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="contact-info-item" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div className="info-icon" style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', display: 'flex', background: 'rgba(129, 140, 248, 0.1)', padding: '0.75rem', borderRadius: '50%' }}>
                  <FiMail />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '600' }}>Email</h4>
                  <a href="mailto:velasco.albert2030@gmail.com" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}>
                    velasco.albert2030@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-info-item" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div className="info-icon" style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', display: 'flex', background: 'rgba(129, 140, 248, 0.1)', padding: '0.75rem', borderRadius: '50%' }}>
                  <FiFacebook />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '600' }}>Facebook Chat</h4>
                  <a
                    href="https://m.me/albert.velasco.725318"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = 'var(--accent-primary)'}
                    onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
                  >
                    Chat on Messenger
                  </a>
                </div>
              </div>

              <div className="contact-info-item" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div className="info-icon" style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', display: 'flex', background: 'rgba(129, 140, 248, 0.1)', padding: '0.75rem', borderRadius: '50%' }}>
                  <FiInstagram />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '600' }}>Instagram</h4>
                  <a
                    href="https://www.instagram.com/albert90244?igsh=M2M5dHlxbmRlN2Y0"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = 'var(--accent-primary)'}
                    onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
                  >
                    @albert90244
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form
          className="card"
          onSubmit={onSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="form-group">
            <label>Name</label>
            <input className="form-control" name="name" value={form.name} onChange={onChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input className="form-control" name="email" type="email" value={form.email} onChange={onChange} required />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea className="form-control" name="message" value={form.message} onChange={onChange} rows="5" required />
          </div>
          <div className="form-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button className="btn primary" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : <>Send Message <FiSend /></>}
            </button>
            {status === 'success' && <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiCheckCircle /> Message sent!</span>}
            {status === 'error' && <span style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiXCircle /> Failed to send.</span>}
          </div>
        </motion.form>
      </div>
    </section>
  )
}
