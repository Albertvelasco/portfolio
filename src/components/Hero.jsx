import React from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight, FiMail } from 'react-icons/fi'
import profileImg from '../profile.jpg'


export default function Hero() {
  return (
    <section id="home" className="hero container">
      <motion.div
        className="hero-left"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          Hi, I'm <span>Albert Velasco</span>
        </motion.h1>
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          style={{ fontSize: '1.5rem', color: 'var(--text-muted)', marginTop: '-0.5rem', marginBottom: '1rem', fontWeight: 500 }}
        >
          IT Specialist & Web Developer
        </motion.h2>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Specializing in technical support, printer maintenance, and modern web development. Passionate about solving complex problems.
        </motion.p>
        <motion.div
          className="hero-ctas"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <a className="btn primary" href="#contact">
            Hire me <FiMail />
          </a>
        </motion.div>
      </motion.div>
      <motion.div
        className="hero-right avatar-container"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
      >
        <div className="avatar-blob"></div>
        <img
          src={profileImg}
          alt="Profile Avatar"
          className="avatar"
          style={{ objectFit: 'cover' }}
        />
      </motion.div>
    </section>
  )
}
