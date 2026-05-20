import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaWhatsapp, FaPhone, FaInstagram, FaFacebook, FaMapMarkerAlt, FaClock, FaEnvelope, FaPaperPlane } from 'react-icons/fa';

const PHONE = '07872654647';
const WHATSAPP_NUM = '917872654647';
const ADDRESS = 'Sammilani Park, Sector 2, Dgp-06, Durgapur, West Bengal 713206';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    const text = encodeURIComponent(`Hi Pawan Sut Gym! 👋\n\nName: ${form.name}\nPhone: ${form.phone}\nMessage: ${form.message}`);
    window.open(`https://wa.me/${WHATSAPP_NUM}?text=${text}`, '_blank');
    setSent(true);
    setTimeout(() => { setSent(false); setForm({ name: '', phone: '', message: '' }); }, 4000);
  };

  const inputStyle = {
    width: '100%', background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10,
    padding: '0.9rem 1rem', color: '#fff', fontSize: '0.95rem',
    outline: 'none', transition: 'border-color 0.2s, box-shadow 0.2s',
    fontFamily: 'Inter, sans-serif',
  };

  return (
    <section id="contact" style={{ background: '#0a0a0a', padding: '6rem 0' }}>
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>Get In Touch</div>
          <h2 style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            color: '#fff', marginBottom: '1rem', lineHeight: 1,
          }}>
            CONTACT <span className="gradient-text">US</span>
          </h2>
          <div className="red-divider" style={{ margin: '0 auto 1.5rem' }} />
          <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>
            Ready to start your fitness journey? Reach out — we'd love to hear from you!
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '2.5rem',
        }}>
          {/* Contact Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            {/* Info cards */}
            {[
              {
                icon: FaMapMarkerAlt, color: '#e63946',
                title: 'Our Location',
                content: ADDRESS,
              },
              {
                icon: FaPhone, color: '#ff6b35',
                title: 'Phone Number',
                content: '078726 54647',
                link: `tel:${PHONE}`,
              },
              {
                icon: FaClock, color: '#27ae60',
                title: 'Working Hours',
                content: 'Mon – Sat: 5:00 AM – 10:30 PM\nSunday: Closed',
              },
            ].map(({ icon: Icon, color, title, content, link }) => (
              <div
                key={title}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 14, padding: '1.25rem 1.5rem',
                  display: 'flex', gap: '1rem', alignItems: 'flex-start',
                  transition: 'border-color 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${color}30`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                  background: `${color}12`, border: `1px solid ${color}25`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon style={{ color, fontSize: '1.1rem' }} />
                </div>
                <div>
                  <div style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 600, color: '#fff', fontSize: '0.95rem', marginBottom: '0.3rem' }}>
                    {title}
                  </div>
                  {link ? (
                    <a href={link} style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.875rem', textDecoration: 'none', lineHeight: 1.6 }}
                      onMouseEnter={e => { e.target.style.color = color; }}
                      onMouseLeave={e => { e.target.style.color = 'rgba(255,255,255,0.55)'; }}
                    >
                      {content}
                    </a>
                  ) : (
                    <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.875rem', lineHeight: 1.6, whiteSpace: 'pre-line', margin: 0 }}>
                      {content}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {/* Quick action buttons */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a
                id="whatsapp-contact-btn"
                href={`https://wa.me/${WHATSAPP_NUM}?text=Hi%20Pawan%20Sut%20Gym!%20I%27d%20like%20to%20know%20more%20about%20memberships.`}
                target="_blank" rel="noopener noreferrer"
                style={{
                  flex: 1, minWidth: 140,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                  padding: '0.875rem', background: '#25d366',
                  borderRadius: 10, color: '#fff', textDecoration: 'none',
                  fontFamily: 'Oswald, sans-serif', fontWeight: 600,
                  fontSize: '0.9rem', letterSpacing: '0.05em',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(37,211,102,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <FaWhatsapp size={16} /> WhatsApp
              </a>
              <a
                id="call-now-btn"
                href={`tel:${PHONE}`}
                style={{
                  flex: 1, minWidth: 130,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                  padding: '0.875rem', background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 10, color: '#fff', textDecoration: 'none',
                  fontFamily: 'Oswald, sans-serif', fontWeight: 600,
                  fontSize: '0.9rem', letterSpacing: '0.05em',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(230,57,70,0.12)'; e.currentTarget.style.borderColor = 'rgba(230,57,70,0.3)'; e.currentTarget.style.color = '#e63946'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = '#fff'; }}
              >
                <FaPhone size={14} /> Call Now
              </a>
              <a
                id="instagram-contact-btn"
                href="https://www.instagram.com/pawansutgym/"
                target="_blank" rel="noopener noreferrer"
                style={{
                  flex: 1, minWidth: 130,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                  padding: '0.875rem',
                  background: 'linear-gradient(45deg, #405de6, #5851db, #833ab4, #c13584, #e1306c, #fd1d1d)',
                  borderRadius: 10, color: '#fff', textDecoration: 'none',
                  fontFamily: 'Oswald, sans-serif', fontWeight: 600,
                  fontSize: '0.9rem', letterSpacing: '0.05em',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(193,53,132,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <FaInstagram size={16} /> Instagram
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 20, padding: '2.25rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem' }}>
              <div style={{
                width: 44, height: 44, borderRadius: 10,
                background: 'rgba(230,57,70,0.12)', border: '1px solid rgba(230,57,70,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <FaEnvelope style={{ color: '#e63946', fontSize: '1.1rem' }} />
              </div>
              <h3 style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 600, fontSize: '1.2rem', color: '#fff' }}>
                Send Us a Message
              </h3>
            </div>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  textAlign: 'center', padding: '3rem 1rem',
                  background: 'rgba(39,174,96,0.08)',
                  border: '1px solid rgba(39,174,96,0.2)',
                  borderRadius: 12,
                }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
                <h4 style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 600, fontSize: '1.2rem', color: '#27ae60', marginBottom: '0.5rem' }}>
                  Message Sent!
                </h4>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem' }}>
                  We'll get back to you shortly on WhatsApp.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem', fontFamily: 'Oswald, sans-serif' }}>
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name" type="text"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = '#e63946'; e.target.style.boxShadow = '0 0 0 3px rgba(230,57,70,0.1)'; }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem', fontFamily: 'Oswald, sans-serif' }}>
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone" type="tel"
                    placeholder="Your WhatsApp number"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = '#e63946'; e.target.style.boxShadow = '0 0 0 3px rgba(230,57,70,0.1)'; }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem', fontFamily: 'Oswald, sans-serif' }}>
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="How can we help you? (e.g. membership enquiry, personal training...)"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: 110 }}
                    onFocus={e => { e.target.style.borderColor = '#e63946'; e.target.style.boxShadow = '0 0 0 3px rgba(230,57,70,0.1)'; }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
                <motion.button
                  id="contact-submit-btn"
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary"
                  style={{ justifyContent: 'center', padding: '1rem' }}
                >
                  <FaPaperPlane /> Send via WhatsApp
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Google Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{
            borderRadius: 20, overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.07)',
            height: 340,
          }}
        >
          <iframe
            title="Pawan Sut Gym Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3647.1!2d87.3!3d23.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f71e3d6b29e5c9%3A0x25e43b3edc5c4e8c!2sSammilani%20Park%2C%20Sector%202%2C%20Durgapur%2C%20West%20Bengal%20713206!5e0!3m2!1sen!2sin!4v1"
            width="100%" height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
            allowFullScreen loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}
