import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { User } from 'lucide-react'

function DevCard({ nameKey, delay }) {
  const { t } = useTranslation()
  const data = t(`about.${nameKey}`, { returnObjects: true })
  const isLucas = nameKey === 'lucas'

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      style={{
        background: 'rgba(22,27,39,0.8)',
        border: '1px solid rgba(59,130,246,0.15)',
        borderRadius: '20px',
        overflow: 'hidden',
        transition: 'border-color 0.3s, transform 0.3s',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(59,130,246,0.4)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(59,130,246,0.15)'; e.currentTarget.style.transform = 'translateY(0)' }}
    >
      {/* Card header */}
      <div style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(129,140,248,0.1))', padding: '2rem', display: 'flex', alignItems: 'center', gap: '1.25rem', borderBottom: '1px solid rgba(59,130,246,0.1)' }}>
        <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'linear-gradient(135deg, #3b82f6, #818cf8)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '1.8rem', fontWeight: 800, color: 'white', boxShadow: '0 0 20px rgba(59,130,246,0.3)' }}>
          {isLucas ? 'L' : 'L'}
        </div>
        <div>
          <h3 style={{ color: '#f1f5f9', fontWeight: 800, fontSize: '1.3rem', marginBottom: '4px' }}>
            {isLucas ? 'Lucas' : 'Luan'}
          </h3>
          <p style={{ color: '#60a5fa', fontSize: '0.85rem', fontWeight: 600 }}>{data.role}</p>
        </div>
      </div>

      {/* Bio */}
      <div style={{ padding: '1.75rem' }}>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
          {data.bio}
        </p>


        {/* Skills */}
        <div>
          <p style={{ color: '#475569', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>Skills</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {data.skills.map(skill => (
              <span
                key={skill}
                style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)', borderRadius: '6px', padding: '4px 12px', fontSize: '0.8rem', color: '#60a5fa', fontWeight: 600 }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function About() {
  const { t } = useTranslation()

  return (
    <section id="about" className="section-padding" style={{ background: '#0f1117' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ display: 'inline-block', background: 'rgba(129,140,248,0.1)', border: '1px solid rgba(129,140,248,0.3)', borderRadius: '999px', padding: '6px 16px', color: '#818cf8', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}
          >
            {t('about.badge')}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}
          >
            {t('about.title')}{' '}
            <span className="gradient-text">{t('about.titleHighlight')}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ color: '#64748b', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}
          >
            {t('about.subtitle')}
          </motion.p>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2rem' }}>
          <DevCard nameKey="lucas" delay={0} />
          <DevCard nameKey="luan" delay={0.15} />
        </div>
      </div>
    </section>
  )
}
