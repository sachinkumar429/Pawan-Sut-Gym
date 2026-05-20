import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa';

const trainers = [
  {
    name: 'Pawan Sut',
    role: 'Head Trainer & Founder',
    specialization: 'Strength Training · Bodybuilding',
    image: '/trainer1.png',
    exp: '10+ Years',
    color: '#e63946',
    social: {
      instagram: 'https://www.instagram.com/pawansutgym/',
      facebook: 'https://www.facebook.com/pawansut.gym/',
    },
  },
  {
    name: 'Rahul Kumar',
    role: 'Senior Fitness Coach',
    specialization: 'Muscle Building · Fat Loss',
    image: '/trainer2.png',
    exp: '6+ Years',
    color: '#ff6b35',
    social: {
      instagram: 'https://www.instagram.com/pawansutgym/',
      facebook: 'https://www.facebook.com/pawansut.gym/',
    },
  },
  {
    name: 'Priya Singh',
    role: 'Cardio & Wellness Coach',
    specialization: 'Cardio · Yoga · Weight Loss',
    image: '/trainer3.png',
    exp: '4+ Years',
    color: '#9b59b6',
    social: {
      instagram: 'https://www.instagram.com/pawansutgym/',
      facebook: 'https://www.facebook.com/pawansut.gym/',
    },
  },
];

export default function Trainers() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="trainers" style={{ background: '#111111', padding: '6rem 0' }}>
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>Meet the Team</div>
          <h2 style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            color: '#fff', marginBottom: '1rem', lineHeight: 1,
          }}>
            OUR EXPERT <span className="gradient-text">TRAINERS</span>
          </h2>
          <div className="red-divider" style={{ margin: '0 auto 1.5rem' }} />
          <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>
            Our certified trainers bring passion, expertise, and personalized attention to every session.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
        }}>
          {trainers.map(({ name, role, specialization, image, exp, color, social }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 20, overflow: 'hidden',
                cursor: 'default',
                transition: 'border-color 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${color}40`;
                e.currentTarget.style.boxShadow = `0 24px 60px ${color}12`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Image */}
              <div style={{
                position: 'relative', overflow: 'hidden',
                height: 320,
              }}>
                <img
                  src={image}
                  alt={name}
                  style={{
                    width: '100%', height: '100%', objectFit: 'cover',
                    objectPosition: 'center top',
                    transition: 'transform 0.5s ease',
                  }}
                  onMouseEnter={e => { e.target.style.transform = 'scale(1.05)'; }}
                  onMouseLeave={e => { e.target.style.transform = 'scale(1)'; }}
                />

                {/* Gradient overlay */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: `linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)`,
                }} />

                {/* Experience badge */}
                <div style={{
                  position: 'absolute', top: 16, right: 16,
                  background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
                  border: `1px solid ${color}40`,
                  borderRadius: 8, padding: '0.3rem 0.75rem',
                  fontFamily: 'Oswald, sans-serif', fontWeight: 600,
                  fontSize: '0.75rem', color, letterSpacing: '0.08em',
                }}>
                  {exp}
                </div>

                {/* Social icons overlay */}
                <div style={{
                  position: 'absolute', bottom: 16, right: 16,
                  display: 'flex', gap: '0.5rem',
                }}>
                  <a
                    href={social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      width: 34, height: 34, borderRadius: 8,
                      background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#fff', transition: 'all 0.2s', textDecoration: 'none',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#e1306c'; e.currentTarget.style.borderColor = '#e1306c'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.6)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
                  >
                    <FaInstagram size={14} />
                  </a>
                  <a
                    href={social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      width: 34, height: 34, borderRadius: 8,
                      background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#fff', transition: 'all 0.2s', textDecoration: 'none',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#1877f2'; e.currentTarget.style.borderColor = '#1877f2'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.6)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
                  >
                    <FaFacebook size={14} />
                  </a>
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: '1.5rem' }}>
                {/* Color accent bar */}
                <div style={{
                  width: 32, height: 3, borderRadius: 2,
                  background: `linear-gradient(90deg, ${color}, transparent)`,
                  marginBottom: '0.875rem',
                }} />

                <h3 style={{
                  fontFamily: 'Oswald, sans-serif', fontWeight: 700,
                  fontSize: '1.3rem', color: '#fff', marginBottom: '0.25rem',
                }}>
                  {name}
                </h3>
                <p style={{
                  color, fontFamily: 'Oswald, sans-serif',
                  fontWeight: 500, fontSize: '0.8rem',
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  marginBottom: '0.5rem',
                }}>
                  {role}
                </p>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem' }}>
                  {specialization}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
