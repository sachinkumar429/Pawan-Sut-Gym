import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaDumbbell, FaFire, FaTrophy } from 'react-icons/fa';

const milestones = [
  { year: '2015', event: 'Pawan Sut Gym founded in Durgapur' },
  { year: '2018', event: 'Expanded to full strength + cardio facility' },
  { year: '2021', event: 'Crossed 300+ active members milestone' },
  { year: '2024', event: '4.7★ Google Rating with 500+ members' },
];

export default function Timeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section style={{
      background: '#111111', padding: '5rem 0',
      borderTop: '1px solid rgba(255,255,255,0.04)',
      borderBottom: '1px solid rgba(255,255,255,0.04)',
    }}>
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>Our Journey</div>
          <h2 style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(2rem, 5vw, 3.25rem)',
            color: '#fff', lineHeight: 1,
          }}>
            A DECADE OF <span className="gradient-text">TRANSFORMATION</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative', maxWidth: 700, margin: '0 auto' }}>
          {/* Center line */}
          <div style={{
            position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2,
            background: 'linear-gradient(to bottom, #e63946, rgba(230,57,70,0.1))',
            transform: 'translateX(-50%)',
          }} />

          {milestones.map(({ year, event }, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={year}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.15 }}
                style={{
                  display: 'flex',
                  justifyContent: isLeft ? 'flex-end' : 'flex-start',
                  paddingRight: isLeft ? 'calc(50% + 1.5rem)' : 0,
                  paddingLeft: isLeft ? 0 : 'calc(50% + 1.5rem)',
                  marginBottom: '2.5rem',
                  position: 'relative',
                }}
              >
                {/* Dot */}
                <div style={{
                  position: 'absolute', left: '50%', top: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: 14, height: 14, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #e63946, #ff6b35)',
                  boxShadow: '0 0 0 4px rgba(230,57,70,0.2)',
                  zIndex: 1,
                }} />

                <div style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 12, padding: '1rem 1.25rem',
                  maxWidth: 260,
                }}>
                  <div style={{
                    fontFamily: 'Bebas Neue, sans-serif', fontSize: '1.6rem',
                    color: '#e63946', lineHeight: 1, marginBottom: '0.3rem',
                  }}>
                    {year}
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', lineHeight: 1.5, margin: 0 }}>
                    {event}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          /* Stack timeline on mobile */
        }
      `}</style>
    </section>
  );
}
