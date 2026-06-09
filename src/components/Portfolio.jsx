import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { User } from 'lucide-react'

const projectColors = [
  { accent: '#3b82f6', bg: 'rgba(59,130,246,0.06)', border: '59,130,246' },
  { accent: '#a855f7', bg: 'rgba(168,85,247,0.06)', border: '168,85,247' },
  { accent: '#14b8a6', bg: 'rgba(20,184,166,0.06)', border: '20,184,166' },
  { accent: '#f59e0b', bg: 'rgba(245,158,11,0.06)', border: '245,158,11' },
]

const projectEmojis = ['📅', '🔌', '🖥️', '🏫']

export default function Portfolio() {
  const { t } = useTranslation()
  const projects = t('portfolio.projects', { returnObjects: true })

  return (
    <section id="portfolio" className="section-padding" style={{ background: 'linear-gradient(180deg, #0d1526 0%, #0f1117 100%)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ display: 'inline-block', background: 'rgba(20,184,166,0.1)', border: '1px solid rgba(20,184,166,0.3)', borderRadius: '999px', padding: '6px 16px', color: '#14b8a6', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}
          >
            {t('portfolio.badge')}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.02em', marginBottom: '1rem' }}
          >
            {t('portfolio.title')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ color: '#64748b', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}
          >
            {t('portfolio.subtitle')}
          </motion.p>
        </div>

        {/* Project cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
          {projects.map((project, i) => {
            const color = projectColors[i]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                style={{
                  background: 'rgba(22,27,39,0.8)',
                  border: `1px solid rgba(${color.border},0.15)`,
                  borderRadius: '16px',
                  overflow: 'hidden',
                  cursor: 'default',
                }}
              >
                {/* Project image area */}
                <div style={{ height: '160px', background: `linear-gradient(135deg, ${color.bg}, rgba(15,17,23,0.5))`, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ fontSize: '4rem', opacity: 0.15 }}>
                    {projectEmojis[i]}
                  </div>

                  {/* Author badge */}
                  <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(15,17,23,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <User size={12} color="#64748b" />
                    <span style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: 600 }}>{project.author}</span>
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.75rem' }}>
                    {project.title}
                  </h3>
                  <p style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                    {project.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {project.tags.map(tag => (
                      <span key={tag} style={{ background: color.bg, border: `1px solid ${color.accent}30`, borderRadius: '5px', padding: '3px 10px', fontSize: '0.75rem', color: color.accent, fontWeight: 600 }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
