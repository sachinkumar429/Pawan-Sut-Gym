import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaPhone, FaChevronDown } from 'react-icons/fa';

function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

const stats = [
  { label: 'Members', value: 500, suffix: '+' },
  { label: 'Trainers', value: 8, suffix: '+' },
  { label: 'Equipment', value: 50, suffix: '+' },
  { label: 'Years Exp.', value: 10, suffix: '+' },
];

function StatCard({ label, value, suffix, started }) {
  const count = useCounter(value, 2000, started);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        textAlign: 'center', padding: '1rem 1.5rem',
        borderRight: '1px solid rgba(255,255,255,0.08)',
        flex: '1 1 120px',
      }}
    >
      <div style={{
        fontFamily: 'Bebas Neue, sans-serif',
        fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
        lineHeight: 1,
        background: 'linear-gradient(135deg, #e63946, #ff6b35)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}>
        {count}{suffix}
      </div>
      <div style={{
        fontFamily: 'Oswald, sans-serif', fontWeight: 400,
        fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase',
        color: 'rgba(255,255,255,0.55)', marginTop: '0.25rem',
      }}>
        {label}
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const [statsStarted, setStatsStarted] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setStatsStarted(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const scrollDown = () => {
    const el = document.querySelector('#about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      style={{
        position: 'relative', minHeight: '100vh', display: 'flex',
        alignItems: 'center', overflow: 'hidden',
      }}
    >
      {/* Background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(/gym_hero_bg.png)',
        backgroundSize: 'cover', backgroundPosition: 'center 30%',
        backgroundRepeat: 'no-repeat',
      }} />

      {/* Dark gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(0,0,0,0.88) 0%, rgba(10,10,10,0.75) 50%, rgba(0,0,0,0.65) 100%)',
      }} />

      {/* Red accent overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 20% 50%, rgba(230,57,70,0.12) 0%, transparent 60%)',
      }} />

      {/* Animated grid pattern */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.03,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Content */}
      <div className="container-max" style={{ position: 'relative', zIndex: 2, paddingTop: '7rem', paddingBottom: '8rem', width: '100%' }}>
        <div style={{ maxWidth: 780 }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              background: 'rgba(230,57,70,0.15)', border: '1px solid rgba(230,57,70,0.3)',
              borderRadius: 100, padding: '0.4rem 1rem', marginBottom: '1.5rem',
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#e63946', animation: 'pulse 2s infinite' }} />
            <span style={{ fontFamily: 'Oswald, sans-serif', fontSize: '0.75rem', letterSpacing: '0.15em', color: '#ff8a95', textTransform: 'uppercase' }}>
              #1 Gym in Durgapur · ⭐ 4.7/5
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(3.5rem, 10vw, 7rem)',
              lineHeight: 0.95, letterSpacing: '0.02em',
              color: '#fff', marginBottom: '0.5rem',
            }}
          >
            TRAIN HARD.{' '}
            <span style={{
              background: 'linear-gradient(135deg, #e63946, #ff6b35)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              STAY STRONG.
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={{
              fontFamily: 'Oswald, sans-serif', fontWeight: 400,
              fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
              color: 'rgba(255,255,255,0.65)', letterSpacing: '0.15em',
              textTransform: 'uppercase', marginBottom: '1.25rem',
            }}
          >
            Build Strength. Transform Yourself.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            style={{
              color: 'rgba(255,255,255,0.6)', fontSize: '1.05rem', lineHeight: 1.7,
              maxWidth: 520, marginBottom: '2.5rem',
            }}
          >
            Durgapur's premium fitness destination. Expert trainers, state-of-the-art equipment,
            and a community that drives results. Your transformation starts here.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '4rem' }}
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 12px 30px rgba(230,57,70,0.5)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleNav('#plans')}
              className="btn-primary"
              style={{ fontSize: '1rem' }}
            >
              Join Now <FaArrowRight />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleNav('#contact')}
              className="btn-outline"
            >
              <FaPhone /> Contact Us
            </motion.button>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            ref={statsRef}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            style={{
              display: 'flex', flexWrap: 'wrap',
              background: 'rgba(0,0,0,0.5)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 12,
              overflow: 'hidden',
              maxWidth: 600,
            }}
          >
            {stats.map((s, i) => (
              <StatCard key={s.label} {...s} started={statsStarted} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.5, duration: 0.5 }, y: { repeat: Infinity, duration: 2, ease: 'easeInOut' } }}
        style={{
          position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
          background: 'none', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '50%',
          width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: 'rgba(255,255,255,0.5)', zIndex: 2, transition: 'all 0.3s',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = '#e63946'; e.currentTarget.style.color = '#e63946'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
      >
        <FaChevronDown />
      </motion.button>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}
