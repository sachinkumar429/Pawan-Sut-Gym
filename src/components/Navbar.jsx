import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaDumbbell, FaBars, FaTimes } from 'react-icons/fa';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Plans', href: '#plans' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('#hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNav = (href) => {
    setActive(href);
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          padding: scrolled ? '0.75rem 0' : '1.25rem 0',
          background: scrolled
            ? 'rgba(5,5,5,0.96)'
            : 'linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 100%)',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(230,57,70,0.15)' : 'none',
          transition: 'all 0.4s ease',
        }}
      >
        <div className="container-max" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <motion.a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNav('#hero'); }}
            whileHover={{ scale: 1.05 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', textDecoration: 'none' }}
          >
            <div style={{
              width: 40, height: 40, borderRadius: 8,
              background: 'linear-gradient(135deg, #e63946, #c1121f)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 15px rgba(230,57,70,0.4)',
            }}>
              <FaDumbbell style={{ color: 'white', fontSize: '1.1rem' }} />
            </div>
            <div>
              <div style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#fff', lineHeight: 1.1 }}>
                PAWAN SUT
              </div>
              <div style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 400, fontSize: '0.65rem', color: '#e63946', letterSpacing: '0.15em', lineHeight: 1 }}>
                GYM
              </div>
            </div>
          </motion.a>

          {/* Desktop Links */}
          <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }} className="desktop-nav">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  padding: '0.5rem 0.875rem',
                  color: active === link.href ? '#e63946' : 'rgba(255,255,255,0.8)',
                  fontFamily: 'Oswald, sans-serif', fontWeight: 500,
                  fontSize: '0.9rem', letterSpacing: '0.05em',
                  textTransform: 'uppercase', transition: 'color 0.3s',
                  position: 'relative',
                }}
                className="animated-underline"
                onMouseEnter={e => { if (active !== link.href) e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { if (active !== link.href) e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; }}
              >
                {link.label}
                {active === link.href && (
                  <motion.div
                    layoutId="nav-indicator"
                    style={{
                      position: 'absolute', bottom: 0, left: '50%',
                      transform: 'translateX(-50%)', width: 20, height: 2,
                      background: 'linear-gradient(90deg,#e63946,#ff6b35)',
                      borderRadius: 1,
                    }}
                  />
                )}
              </button>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNav('#contact')}
              className="btn-primary"
              style={{ marginLeft: '0.5rem', padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}
            >
              Join Now
            </motion.button>
          </div>

          {/* Mobile Hamburger */}
          <button
            id="nav-hamburger"
            onClick={() => setMenuOpen(v => !v)}
            style={{
              display: 'none', background: 'none', border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 6, padding: '0.5rem', cursor: 'pointer', color: '#fff',
            }}
            className="mobile-hamburger"
          >
            {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed', top: 72, left: 0, right: 0, zIndex: 999,
              background: 'rgba(5,5,5,0.98)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(230,57,70,0.2)',
              padding: '1rem 0 1.5rem',
            }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => handleNav(link.href)}
                style={{
                  display: 'block', width: '100%', background: 'none', border: 'none',
                  cursor: 'pointer', padding: '0.875rem 1.5rem',
                  color: active === link.href ? '#e63946' : 'rgba(255,255,255,0.85)',
                  fontFamily: 'Oswald, sans-serif', fontWeight: 500,
                  fontSize: '1.05rem', letterSpacing: '0.08em',
                  textTransform: 'uppercase', textAlign: 'left',
                  borderLeft: active === link.href ? '3px solid #e63946' : '3px solid transparent',
                  transition: 'all 0.2s',
                }}
              >
                {link.label}
              </motion.button>
            ))}
            <div style={{ padding: '0.5rem 1.5rem 0' }}>
              <button
                onClick={() => handleNav('#contact')}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Join Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}
