import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Mail, ExternalLink } from 'lucide-react'

const WORKANA_URL = 'https://www.workana.com/freelancer/6fcabb981131bf87b32f957da2b0a950'
const EMAILS = ['lucasantonnio12@gmail.com', 'luan.vfv@gmail.com']

export default function Contact() {
  const { t } = useTranslation()

  return (
    <section id="contact" className="section-padding" style={{ background: 'linear-gradient(180deg, #0f1117 0%, #0a0e1a 100%)' }}>
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ display: 'inline-block', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: '999px', padding: '6px 16px', color: '#60a5fa', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}
          >
            {t('contact.badge')}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.02em', marginBottom: '1rem' }}
          >
            {t('contact.title')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ color: '#64748b', fontSize: '1.05rem', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}
          >
            {t('contact.subtitle')}
          </motion.p>
        </div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{ background: 'rgba(22,27,39,0.7)', border: '1px solid rgba(59,130,246,0.15)', borderRadius: '20px', padding: '2.5rem', backdropFilter: 'blur(12px)' }}
        >
          {/* Emails */}
          <p style={{ color: '#475569', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem', textAlign: 'center' }}>
            {t('contact.emailTitle')}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
            {EMAILS.map(mail => (
              <a
                key={mail}
                href={`mailto:${mail}`}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', background: 'rgba(15,17,23,0.6)', border: '1px solid rgba(59,130,246,0.15)', borderRadius: '12px', padding: '14px 20px', color: '#e2e8f0', fontSize: '0.95rem', fontWeight: 500, textDecoration: 'none', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(59,130,246,0.5)'; e.currentTarget.style.color = '#60a5fa' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(59,130,246,0.15)'; e.currentTarget.style.color = '#e2e8f0' }}
              >
                <Mail size={18} color="#60a5fa" />
                {mail}
              </a>
            ))}
          </div>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '0 0 2rem' }}>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
            <span style={{ color: '#334155', fontSize: '0.75rem', fontWeight: 600 }}>•</span>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
          </div>

          {/* Workana button */}
          <a
            href={WORKANA_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', background: 'linear-gradient(135deg, #3b82f6, #6366f1)', color: 'white', padding: '16px 28px', borderRadius: '12px', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none', transition: 'all 0.2s', boxShadow: '0 4px 20px rgba(59,130,246,0.3)' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <ExternalLink size={18} />
            {t('contact.workana')}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
