import React from 'react'
import { motion } from 'framer-motion'
import { FiBriefcase } from 'react-icons/fi'

const EXPERIENCE_DATA = [
  {
    role: "Office Staff",
    company: "Private Attorney Office",
    highlights: [
      "Assisted with document notarization processes and organised legal filings.",
      "Drafted, edited, and formatted legal documents, contracts, and office forms.",
      "Managed online communications and assisted customers with internet transactions and digital submissions."
    ]
  },
  {
    role: "On-the-Job Trainee (OJT)",
    company: "IT Services Unit (ITSU)",
    highlights: [
      "Provided hardware and software troubleshooting for end-users within the organization.",
      "Performed printer maintenance and preventative care.",
      "Assisted with network setup, basic diagnostics, and IT support operations."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section container">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Work Experience
      </motion.h2>
      <div className="card-grid" style={{ gridTemplateColumns: 'minmax(0, 1fr)', gap: '1.5rem' }}>
        {EXPERIENCE_DATA.map((item, index) => (
          <motion.article
            key={index}
            className="card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexDirection: 'row' }}
          >
            <div style={{ padding: '1rem', background: 'rgba(79, 70, 229, 0.1)', color: 'var(--accent-primary)', borderRadius: '1rem', flexShrink: 0 }}>
              <FiBriefcase size={28} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '0.2rem' }}>{item.role}</h3>
              <p className="muted" style={{ fontWeight: '500', marginBottom: '1rem', color: 'var(--accent-secondary)' }}>
                {item.company}
              </p>
              <ul style={{ color: 'var(--text-muted)', paddingLeft: '1.2rem', listStyleType: 'disc' }}>
                {item.highlights.map((highlight, idx) => (
                  <li key={idx} style={{ marginBottom: '0.5rem' }}>{highlight}</li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

