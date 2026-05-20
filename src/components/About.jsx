import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaHeart, FaUsers, FaDumbbell, FaRunning, FaFire, FaShieldAlt } from 'react-icons/fa';

const features = [
  { icon: FaHeart, title: 'Friendly Environment', desc: 'A welcoming, positive community that keeps you motivated every single day.' },
  { icon: FaUsers, title: 'Expert Trainers', desc: 'Certified fitness professionals with years of hands-on experience.' },
  { icon: FaDumbbell, title: 'Strength Training', desc: 'World-class free weights and machines for serious strength development.' },
  { icon: FaRunning, title: 'Cardio Fitness', desc: 'Premium cardio equipment for endurance, fat burning and heart health.' },
  { icon: FaFire, title: 'Fat Loss Programs', desc: 'Proven, science-backed programs designed for rapid and sustainable fat loss.' },
  { icon: FaShieldAlt, title: 'Affordable Plans', desc: 'Premium gym experience at prices that won\'t break the bank.' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" style={{ background: '#0d0d0d', padding: '6rem 0' }}>
      <div className="container-max">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>About Us</div>
          <h2 style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            color: '#fff', marginBottom: '1rem', lineHeight: 1,
          }}>
            WELCOME TO{' '}
            <span className="gradient-text">PAWAN SUT GYM</span>
          </h2>
          <div className="red-divider" style={{ margin: '0 auto 1.5rem' }} />
          <p style={{
            color: 'rgba(255,255,255,0.6)', maxWidth: 680, margin: '0 auto',
            fontSize: '1.05rem', lineHeight: 1.8,
          }}>
            Located in the heart of Durgapur, Pawan Sut Gym has been transforming lives
            for over a decade. We are more than a gym — we are a community of passionate fitness
            enthusiasts dedicated to helping you achieve your goals in a supportive and energetic
            atmosphere. From weight loss to muscle building, our expert trainers craft personalized
            programs to fit every body and every ambition.
          </p>
        </motion.div>

        {/* Two-column intro */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem', marginBottom: '4rem', alignItems: 'stretch',
          }}
        >
          {/* Mission card */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(230,57,70,0.12), rgba(255,107,53,0.05))',
            border: '1px solid rgba(230,57,70,0.2)', borderRadius: 16,
            padding: '2rem', position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: -20, right: -20, width: 120, height: 120,
              background: 'radial-gradient(circle, rgba(230,57,70,0.15), transparent)',
              borderRadius: '50%',
            }} />
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🏆</div>
            <h3 style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 600, fontSize: '1.3rem', color: '#fff', marginBottom: '0.75rem' }}>
              Our Mission
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, fontSize: '0.95rem' }}>
              To empower every member with the tools, guidance, and motivation needed to
              build strength, improve health, and transform their lives — affordably and sustainably.
            </p>
          </div>

          {/* Location card */}
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16,
            padding: '2rem',
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📍</div>
            <h3 style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 600, fontSize: '1.3rem', color: '#fff', marginBottom: '0.75rem' }}>
              Our Location
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, fontSize: '0.95rem' }}>
              Sammilani Park, Sector 2, Dgp-06,<br />
              Durgapur, West Bengal 713206<br /><br />
              <span style={{ color: '#e63946', fontFamily: 'Oswald, sans-serif', fontWeight: 500 }}>
                Mon–Sat: 5:00 AM – 10:30 PM<br />
                Sunday: Closed
              </span>
            </p>
          </div>

          {/* Rating card */}
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16,
            padding: '2rem',
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⭐</div>
            <h3 style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 600, fontSize: '1.3rem', color: '#fff', marginBottom: '0.75rem' }}>
              Rated 4.7/5
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, fontSize: '0.95rem' }}>
              With over 22 Google Reviews and a 4.7-star rating, our members love the
              atmosphere, trainers, and results they achieve at Pawan Sut Gym.
            </p>
            <div style={{ display: 'flex', gap: '4px', marginTop: '1rem' }}>
              {[1,2,3,4,5].map(s => (
                <span key={s} style={{ fontSize: '1.3rem', color: s <= 4 ? '#ffd700' : '#888' }}>★</span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {features.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              className="card-hover glass"
              style={{
                borderRadius: 12, padding: '1.75rem',
                cursor: 'default',
              }}
              whileHover={{ scale: 1.03, borderColor: 'rgba(230,57,70,0.3)' }}
            >
              <div style={{
                width: 52, height: 52, borderRadius: 12,
                background: 'rgba(230,57,70,0.12)', border: '1px solid rgba(230,57,70,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1rem',
              }}>
                <Icon style={{ color: '#e63946', fontSize: '1.4rem' }} />
              </div>
              <h4 style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 600, fontSize: '1.05rem', color: '#fff', marginBottom: '0.5rem' }}>
                {title}
              </h4>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.875rem', lineHeight: 1.65 }}>
                {desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
