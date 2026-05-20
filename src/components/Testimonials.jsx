import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Member since 2022',
    stars: 5,
    text: 'Pawan Sut Gym completely changed my life! The trainers are incredibly supportive, and the atmosphere keeps you motivated every single day. Lost 15 kg in 4 months!',
    initial: 'R',
    color: '#e63946',
  },
  {
    name: 'Priya Das',
    role: 'Member since 2023',
    stars: 5,
    text: 'Best gym in Durgapur, hands down. Very well-equipped, clean, and the staff is so friendly. The personal training sessions are absolutely worth it. Highly recommended!',
    initial: 'P',
    color: '#ff6b35',
  },
  {
    name: 'Amit Ghosh',
    role: 'Member since 2021',
    stars: 5,
    text: 'I joined as a complete beginner and the trainers made me feel comfortable from day one. Amazing guidance and affordable fees. My strength has improved dramatically!',
    initial: 'A',
    color: '#4a90d9',
  },
  {
    name: 'Suman Roy',
    role: 'Member since 2023',
    stars: 5,
    text: 'The environment here is unmatched. Coaches are knowledgeable, the equipment is top-notch, and the energy in this gym pushes you to give your absolute best!',
    initial: 'S',
    color: '#9b59b6',
  },
  {
    name: 'Kartik Mondal',
    role: 'Member since 2022',
    stars: 5,
    text: 'Excellent coaching and great facilities. The gym is always clean and well-maintained. My trainer helped me design a custom workout plan that gave real results.',
    initial: 'K',
    color: '#27ae60',
  },
];

function StarRating({ count }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {[1, 2, 3, 4, 5].map(s => (
        <FaStar key={s} style={{ color: s <= count ? '#ffd700' : '#333', fontSize: '0.9rem' }} />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setCurrent(c => (c + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [paused]);

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent(c => (c + 1) % testimonials.length);

  // Visible indices: center ± 1
  const getVisible = () => {
    const prev1 = (current - 1 + testimonials.length) % testimonials.length;
    const next1 = (current + 1) % testimonials.length;
    return [prev1, current, next1];
  };
  const visible = getVisible();

  return (
    <section id="testimonials" style={{
      padding: '6rem 0', position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(180deg, #111111 0%, #0a0a0a 100%)',
    }}>
      {/* BG decoration */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(230,57,70,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>Member Reviews</div>
          <h2 style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            color: '#fff', marginBottom: '1rem', lineHeight: 1,
          }}>
            WHAT OUR <span className="gradient-text">MEMBERS SAY</span>
          </h2>
          <div className="red-divider" style={{ margin: '0 auto 1rem' }} />
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginTop: '0.75rem' }}>
            <StarRating count={5} />
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', marginLeft: '0.25rem' }}>
              4.7/5 · 22 Google Reviews
            </span>
          </div>
        </motion.div>

        {/* Slider */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          style={{ position: 'relative' }}
        >
          {/* Cards row */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.15fr 1fr',
            gap: '1.25rem',
            alignItems: 'center',
            marginBottom: '2rem',
          }}>
            {visible.map((idx, pos) => {
              const t = testimonials[idx];
              const isCenter = pos === 1;
              return (
                <motion.div
                  key={idx}
                  animate={{
                    opacity: isCenter ? 1 : 0.45,
                    scale: isCenter ? 1 : 0.93,
                    y: isCenter ? 0 : 12,
                  }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  style={{
                    background: isCenter
                      ? 'linear-gradient(145deg, rgba(230,57,70,0.08), rgba(255,107,53,0.04))'
                      : 'rgba(255,255,255,0.02)',
                    border: isCenter
                      ? '1px solid rgba(230,57,70,0.25)'
                      : '1px solid rgba(255,255,255,0.05)',
                    borderRadius: 16, padding: '2rem',
                    position: 'relative', overflow: 'hidden',
                    cursor: isCenter ? 'default' : 'pointer',
                    transition: 'all 0.4s',
                  }}
                  onClick={() => !isCenter && setCurrent(idx)}
                >
                  {isCenter && (
                    <div style={{
                      position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                      background: 'linear-gradient(90deg, #e63946, #ff6b35)',
                    }} />
                  )}

                  <FaQuoteLeft style={{
                    color: isCenter ? 'rgba(230,57,70,0.3)' : 'rgba(255,255,255,0.06)',
                    fontSize: '2rem', marginBottom: '1rem',
                  }} />

                  <p style={{
                    color: isCenter ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.4)',
                    fontSize: isCenter ? '1rem' : '0.875rem',
                    lineHeight: 1.75,
                    marginBottom: '1.5rem',
                    fontStyle: 'italic',
                  }}>
                    "{t.text}"
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: '50%',
                      background: `linear-gradient(135deg, ${t.color}, ${t.color}88)`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'Bebas Neue, sans-serif', fontSize: '1.3rem', color: '#fff',
                      flexShrink: 0,
                    }}>
                      {t.initial}
                    </div>
                    <div>
                      <div style={{
                        fontFamily: 'Oswald, sans-serif', fontWeight: 600,
                        color: isCenter ? '#fff' : 'rgba(255,255,255,0.5)',
                        fontSize: '0.95rem',
                      }}>
                        {t.name}
                      </div>
                      <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.78rem' }}>
                        {t.role}
                      </div>
                    </div>
                    <div style={{ marginLeft: 'auto' }}>
                      <StarRating count={t.stars} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
            <button
              id="testimonial-prev"
              onClick={prev}
              style={{
                width: 44, height: 44, borderRadius: '50%',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#fff', cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#e63946'; e.currentTarget.style.borderColor = '#e63946'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
            >
              <FaChevronLeft size={14} />
            </button>

            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{
                  width: i === current ? 28 : 8,
                  height: 8, borderRadius: 4,
                  background: i === current
                    ? 'linear-gradient(90deg, #e63946, #ff6b35)'
                    : 'rgba(255,255,255,0.15)',
                  border: 'none', cursor: 'pointer',
                  transition: 'all 0.3s', padding: 0,
                }}
              />
            ))}

            <button
              id="testimonial-next"
              onClick={next}
              style={{
                width: 44, height: 44, borderRadius: '50%',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#fff', cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#e63946'; e.currentTarget.style.borderColor = '#e63946'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
            >
              <FaChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #testimonials .container-max > div:nth-child(2) > div:first-child {
            grid-template-columns: 1fr !important;
          }
          #testimonials .container-max > div:nth-child(2) > div:first-child > div:first-child,
          #testimonials .container-max > div:nth-child(2) > div:first-child > div:last-child {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
