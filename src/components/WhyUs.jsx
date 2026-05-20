import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FaCertificate, FaCogs, FaSmile, FaTag,
  FaUserCheck, FaHeartbeat,
} from 'react-icons/fa';

const reasons = [
  {
    icon: FaCertificate, title: 'Certified Trainers',
    desc: 'All our coaches are certified fitness professionals with years of hands-on training experience.',
    color: '#e63946',
  },
  {
    icon: FaCogs, title: 'Modern Equipment',
    desc: 'Top-of-the-line machines, free weights, and cardio gear updated regularly for peak performance.',
    color: '#ff6b35',
  },
  {
    icon: FaSmile, title: 'Friendly Environment',
    desc: 'A welcoming, inclusive space where beginners and pros feel equally at home and motivated.',
    color: '#e63946',
  },
  {
    icon: FaTag, title: 'Affordable Fees',
    desc: 'Premium fitness experience at budget-friendly prices with flexible monthly & annual plans.',
    color: '#ff6b35',
  },
  {
    icon: FaUserCheck, title: 'Personal Guidance',
    desc: 'One-on-one attention to ensure correct form, prevent injury, and maximize your gains.',
    color: '#e63946',
  },
  {
    icon: FaHeartbeat, title: 'Strength & Cardio',
    desc: 'Complete training programs covering strength, endurance, fat loss and overall fitness.',
    color: '#ff6b35',
  },
];

export default function WhyUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="why-us" style={{
      padding: '6rem 0', position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(180deg, #0a0a0a 0%, #0f0f0f 100%)',
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute', top: '50%', right: '-200px',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(230,57,70,0.06) 0%, transparent 70%)',
        transform: 'translateY(-50%)',
        pointerEvents: 'none',
      }} />

      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>Why Choose Us</div>
          <h2 style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            color: '#fff', marginBottom: '1rem', lineHeight: 1,
          }}>
            THE <span className="gradient-text">PAWAN SUT</span> ADVANTAGE
          </h2>
          <div className="red-divider" style={{ margin: '0 auto 1.5rem' }} />
          <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 560, margin: '0 auto', lineHeight: 1.7, fontSize: '1rem' }}>
            Discover why hundreds of Durgapur residents trust Pawan Sut Gym for their fitness journey.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}>
          {reasons.map(({ icon: Icon, title, desc, color }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1, ease: 'easeOut' }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 16, padding: '2rem',
                position: 'relative', overflow: 'hidden',
                cursor: 'default',
                transition: 'border-color 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(230,57,70,0.3)';
                e.currentTarget.style.boxShadow = '0 20px 60px rgba(230,57,70,0.1)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Top accent bar */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                background: `linear-gradient(90deg, ${color}, transparent)`,
                opacity: 0.7,
              }} />

              {/* Number */}
              <div style={{
                position: 'absolute', top: 16, right: 20,
                fontFamily: 'Bebas Neue, sans-serif', fontSize: '3.5rem',
                color: 'rgba(255,255,255,0.04)', lineHeight: 1,
                userSelect: 'none',
              }}>
                {String(i + 1).padStart(2, '0')}
              </div>

              <div style={{
                width: 56, height: 56, borderRadius: 14,
                background: `linear-gradient(135deg, ${color}20, ${color}08)`,
                border: `1px solid ${color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.25rem',
              }}>
                <Icon style={{ color, fontSize: '1.5rem' }} />
              </div>

              <h3 style={{
                fontFamily: 'Oswald, sans-serif', fontWeight: 600,
                fontSize: '1.15rem', color: '#fff', marginBottom: '0.625rem',
              }}>
                {title}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
