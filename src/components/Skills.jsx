import React from 'react'
import { motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'

const SKILLS = [
  'Printer (Basic only)',
  'Web Development (React.js)',
  'Microsoft Office Support',
  'Technical Support',
  'Basic Network Setup',
  'HTML & CSS JavaScript',
  'UI/UX Fundamentals'
]

export default function Skills() {
  return (
    <section id="skills" className="section container">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        My Skills
      </motion.h2>
      <div className="skills-grid">
        {SKILLS.map((s, i) => (
          <motion.div
            key={s}
            className="skill-tag"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4, scale: 1.05 }}
          >
            <FiCheckCircle className="text-accent" />
            <span>{s}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
