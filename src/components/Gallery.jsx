import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FaTimes, FaExpand } from 'react-icons/fa';

const galleryItems = [
  {
    src: '/gallery1.png',
    alt: 'Premium dumbbell rack area',
    label: 'Weight Zone',
    span: 'tall',
  },
  {
    src: '/gallery2.png',
    alt: 'Deadlift training session',
    label: 'Strength Training',
    span: 'wide',
  },
  {
    src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80',
    alt: 'Gym cardio area',
    label: 'Cardio Zone',
    span: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    alt: 'Personal training session',
    label: 'Personal Training',
    span: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?w=600&q=80',
    alt: 'Gym interior',
    label: 'Gym Interior',
    span: 'wide',
  },
  {
    src: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&q=80',
    alt: 'Member training',
    label: 'Member Training',
    span: 'tall',
  },
];

function Lightbox({ item, onClose }) {
  return (
    <AnimatePresence>
      <motion.div
        className="lightbox-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          onClick={e => e.stopPropagation()}
          style={{ position: 'relative', textAlign: 'center' }}
        >
          <img src={item.src} alt={item.alt} />
          <div style={{
            position: 'absolute', bottom: -44, left: 0, right: 0,
            fontFamily: 'Oswald, sans-serif', fontWeight: 500,
            letterSpacing: '0.1em', color: 'rgba(255,255,255,0.7)',
            fontSize: '0.9rem', textTransform: 'uppercase',
          }}>
            {item.label}
          </div>
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: -44, right: 0,
              background: 'rgba(230,57,70,0.8)', border: 'none',
              borderRadius: 8, width: 36, height: 36,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: '#fff',
            }}
          >
            <FaTimes />
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" style={{ background: '#0a0a0a', padding: '6rem 0' }}>
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>Visual Tour</div>
          <h2 style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            color: '#fff', marginBottom: '1rem', lineHeight: 1,
          }}>
            GYM <span className="gradient-text">GALLERY</span>
          </h2>
          <div className="red-divider" style={{ margin: '0 auto 1.5rem' }} />
          <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>
            Take a look inside Pawan Sut Gym — our world-class facilities await you.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'auto',
          gap: '0.875rem',
        }}>
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setSelected(item)}
              style={{
                position: 'relative', overflow: 'hidden',
                borderRadius: 12, cursor: 'pointer',
                gridColumn: item.span === 'wide' ? 'span 2' : 'span 1',
                gridRow: item.span === 'tall' ? 'span 2' : 'span 1',
                aspectRatio: item.span === 'tall' ? 'auto' : item.span === 'wide' ? '16/7' : '4/3',
                minHeight: item.span === 'tall' ? 380 : 220,
              }}
            >
              <img
                src={item.src}
                alt={item.alt}
                style={{
                  width: '100%', height: '100%',
                  objectFit: 'cover', display: 'block',
                  transition: 'transform 0.5s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.08)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
              />

              {/* Hover overlay */}
              <div
                className="gallery-overlay"
                style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 50%)',
                  display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
                  padding: '1.25rem',
                  opacity: 0, transition: 'opacity 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '1'; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '0'; }}
              >
                <span style={{
                  fontFamily: 'Oswald, sans-serif', fontWeight: 600,
                  color: '#fff', fontSize: '0.95rem', letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}>
                  {item.label}
                </span>
                <div style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: 'rgba(230,57,70,0.85)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff',
                }}>
                  <FaExpand size={14} />
                </div>
              </div>

              {/* Always-on label for mobile */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 40%)',
                pointerEvents: 'none',
              }} />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          style={{
            textAlign: 'center', marginTop: '1.5rem',
            color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem',
            fontStyle: 'italic',
          }}
        >
          Click any image to view full size
        </motion.p>
      </div>

      {selected && <Lightbox item={selected} onClose={() => setSelected(null)} />}

      <style>{`
        @media (max-width: 640px) {
          #gallery .container-max > div:nth-child(2) {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        .gallery-overlay {
          opacity: 0 !important;
        }
        .gallery-overlay:hover, *:hover > .gallery-overlay {
          opacity: 1 !important;
        }
      `}</style>
    </section>
  );
}
