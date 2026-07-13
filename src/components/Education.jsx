import React from 'react'
import { motion } from 'framer-motion'
import { FiBookOpen } from 'react-icons/fi'

const EDUCATION_DATA = [
  {
    level: "College Graduate",
    school: "Davao Oriental State University (DOrSU)",
    year: "2025-2026",
    description: "Bachelor of Science in Information Technology (BSIT)"
  },
  {
    level: "Secondary Graduate",
    school: "Jose Atop Sr. San Isidro Integrated School",
    year: "2021-2022",
    description: "Completed Junior and Senior High School curriculum."
  },
  {
    level: "Elementary Graduate",
    school: "Jose Antop Sr. Elementary School",
    year: "2014-2015",
    description: "Completed basic elementary education."
  }
];

export default function Education() {
  return (
    <section id="education" className="section container">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Educational Background
      </motion.h2>
      <div className="card-grid" style={{ gridTemplateColumns: 'minmax(0, 1fr)', gap: '1.5rem' }}>
        {EDUCATION_DATA.map((item, index) => (
          <motion.article
            key={index}
            className="card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexDirection: 'row' }}
          >
            <div style={{ padding: '1rem', background: 'rgba(236, 72, 153, 0.1)', color: 'var(--accent-secondary)', borderRadius: '1rem', flexShrink: 0 }}>
              <FiBookOpen size={28} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '0.2rem' }}>{item.level}</h3>
              <p className="muted" style={{ fontWeight: '500', marginBottom: '1rem', color: 'var(--accent-primary)' }}>
                {item.school} — {item.year}
              </p>
              <p style={{ color: 'var(--text-muted)' }}>
                {item.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
