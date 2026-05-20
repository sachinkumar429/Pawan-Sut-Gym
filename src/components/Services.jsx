import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FaDumbbell, FaFire, FaRunning, FaBolt,
  FaUserTie, FaClipboardList, FaWeightHanging, FaChild,
} from 'react-icons/fa';

const services = [
  {
    icon: FaWeightHanging, title: 'Weight Training',
    desc: 'Build raw strength with guided barbell, dumbbell and machine-based programs tailored to your level.',
    tag: 'Strength',
  },
  {
    icon: FaFire, title: 'Fat Loss Program',
    desc: 'Scientifically structured programs combining HIIT, nutrition guidance, and metabolic training.',
    tag: 'Fat Loss',
  },
  {
    icon: FaRunning, title: 'Cardio Training',
    desc: 'Boost endurance and heart health with our full range of cardio equipment and expert coaching.',
    tag: 'Cardio',
  },
  {
    icon: FaBolt, title: 'Muscle Building',
    desc: 'Hypertrophy-focused programs designed to maximize muscle gain through progressive overload.',
    tag: 'Hypertrophy',
  },
  {
    icon: FaUserTie, title: 'Personal Training',
    desc: '1-on-1 sessions with a dedicated coach for customized workouts, form correction and rapid results.',
    tag: 'Premium',
  },
  {
    icon: FaClipboardList, title: 'Fitness Guidance',
    desc: 'Free onboarding consultation and ongoing diet & workout advice for all members.',
    tag: 'Free',
  },
  {
    icon: FaDumbbell, title: 'Strength Training',
    desc: 'Power lifting, compound movements and functional strength for athletes and enthusiasts.',
    tag: 'Strength',
  },
  {
    icon: FaChild, title: 'Beginner Plans',
    desc: 'Specially designed beginner-friendly workouts to safely introduce you to the gym.',
    tag: 'Beginner',
  },
];

const tagColors = {
  Strength: '#e63946',
  'Fat Loss': '#ff6b35',
  Cardio: '#4a90d9',
  Hypertrophy: '#9b59b6',
  Premium: '#f39c12',
  Free: '#27ae60',
  Beginner: '#16a085',
};

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="services" style={{ background: '#111111', padding: '6rem 0' }}>
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>What We Offer</div>
          <h2 style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            color: '#fff', marginBottom: '1rem', lineHeight: 1,
          }}>
            OUR <span className="gradient-text">SERVICES</span>
          </h2>
          <div className="red-divider" style={{ margin: '0 auto 1.5rem' }} />
          <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>
            From beginner-friendly workouts to advanced training programs — we have something for everyone.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.25rem',
        }}>
          {services.map(({ icon: Icon, title, desc, tag }, i) => {
            const tagColor = tagColors[tag] || '#e63946';
            return (
              <motion.div
                key={title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 14, padding: '1.75rem',
                  position: 'relative', overflow: 'hidden',
                  cursor: 'default',
                  transition: 'border-color 0.3s, box-shadow 0.3s',
                  group: true,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = `${tagColor}40`;
                  e.currentTarget.style.boxShadow = `0 20px 50px ${tagColor}12`;
                  e.currentTarget.querySelector('.svc-icon-wrap').style.background = `${tagColor}25`;
                  e.currentTarget.querySelector('.svc-icon-wrap').style.borderColor = `${tagColor}50`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.querySelector('.svc-icon-wrap').style.background = `${tagColor}12`;
                  e.currentTarget.querySelector('.svc-icon-wrap').style.borderColor = `${tagColor}20`;
                }}
              >
                {/* Tag badge */}
                <div style={{
                  position: 'absolute', top: 14, right: 14,
                  background: `${tagColor}18`, border: `1px solid ${tagColor}35`,
                  borderRadius: 100, padding: '0.2rem 0.6rem',
                  fontFamily: 'Oswald, sans-serif', fontSize: '0.65rem',
                  letterSpacing: '0.1em', color: tagColor, textTransform: 'uppercase',
                }}>
                  {tag}
                </div>

                <div
                  className="svc-icon-wrap"
                  style={{
                    width: 54, height: 54, borderRadius: 12,
                    background: `${tagColor}12`, border: `1px solid ${tagColor}20`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: '1.25rem', transition: 'all 0.3s',
                  }}
                >
                  <Icon style={{ color: tagColor, fontSize: '1.4rem' }} />
                </div>

                <h3 style={{
                  fontFamily: 'Oswald, sans-serif', fontWeight: 600,
                  fontSize: '1.1rem', color: '#fff', marginBottom: '0.5rem',
                }}>
                  {title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.52)', fontSize: '0.875rem', lineHeight: 1.65 }}>
                  {desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
