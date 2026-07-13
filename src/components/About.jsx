import React from 'react'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="card"
        style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}
      >
        <h2>About Me</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
          I am a dedicated and resilient Information Technology professional, well-equipped to support office operations and technical workflows. I have practical experience in hardware/software troubleshooting, printer maintenance, network setup, and Microsoft Office administration, alongside building responsive web interfaces with HTML, CSS, and React.js. I thrive in fast-paced environments, work hard under pressure, and quickly adapt to administrative demands. My goal is to bring a strong work ethic and proactive problem-solving to your team, bridging the gap between robust IT support and user-friendly digital solutions.
        </p>
      </motion.div>
    </section>
  )
}
