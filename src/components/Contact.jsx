import { useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { Send, CheckCircle, Mail } from 'lucide-react'

// Configure suas credenciais do EmailJS em https://emailjs.com
// Substitua os valores abaixo após criar sua conta
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'

export default function Contact() {
  const { t } = useTranslation()
  const formRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)
  const [sending, setSending] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setSending(true)
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    } finally {
      setSending(false)
    }
  }

  const inputStyle = {
    width: '100%',
    background: 'rgba(15,17,23,0.8)',
    border: '1px solid rgba(59,130,246,0.15)',
    borderRadius: '10px',
    padding: '14px 16px',
    color: '#e2e8f0',
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box',
    fontFamily: 'Inter, sans-serif',
  }

  return (
    <section id="contact" className="section-padding" style={{ background: 'linear-gradient(180deg, #0f1117 0%, #0a0e1a 100%)' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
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
            style={{ color: '#64748b', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}
          >
            {t('contact.subtitle')}
          </motion.p>

          {/* Email display */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1.5rem', flexWrap: 'wrap' }}
          >
            {['lucasantonnio12@gmail.com', 'luan.vfv@gmail.com'].map(mail => (
              <a
                key={mail}
                href={`mailto:${mail}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#60a5fa', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#93c5fd'}
                onMouseLeave={e => e.currentTarget.style.color = '#60a5fa'}
              >
                <Mail size={14} />
                {mail}
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{ background: 'rgba(22,27,39,0.7)', border: '1px solid rgba(59,130,246,0.15)', borderRadius: '20px', padding: '2.5rem', backdropFilter: 'blur(12px)' }}
        >
          {status === 'success' ? (
            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
              <CheckCircle size={56} color="#22c55e" style={{ margin: '0 auto 1rem', display: 'block' }} />
              <p style={{ color: '#22c55e', fontWeight: 600, fontSize: '1.1rem' }}>{t('contact.success')}</p>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit}>
              {/* Hidden fields for EmailJS — destinatários fixos */}
              <input type="hidden" name="to_email_1" value="lucasantonnio12@gmail.com" />
              <input type="hidden" name="to_email_2" value="luan.vfv@gmail.com" />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t('contact.name')}
                  required
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'rgba(59,130,246,0.5)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(59,130,246,0.15)'}
                />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={t('contact.email')}
                  required
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'rgba(59,130,246,0.5)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(59,130,246,0.15)'}
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder={t('contact.message')}
                  required
                  rows={5}
                  style={{ ...inputStyle, resize: 'vertical', minHeight: '140px' }}
                  onFocus={e => e.target.style.borderColor = 'rgba(59,130,246,0.5)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(59,130,246,0.15)'}
                />
              </div>

              {status === 'error' && (
                <p style={{ color: '#f87171', fontSize: '0.85rem', marginBottom: '1rem' }}>{t('contact.error')}</p>
              )}

              <button
                type="submit"
                disabled={sending}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #3b82f6, #6366f1)', color: 'white', border: 'none', padding: '14px 32px', borderRadius: '10px', fontWeight: 700, fontSize: '0.95rem', cursor: sending ? 'not-allowed' : 'pointer', opacity: sending ? 0.7 : 1, transition: 'all 0.2s', fontFamily: 'Inter, sans-serif', boxShadow: '0 4px 20px rgba(59,130,246,0.3)' }}
              >
                <Send size={18} />
                {sending ? t('contact.sending') : t('contact.send')}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
