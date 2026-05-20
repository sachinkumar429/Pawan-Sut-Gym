import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { useState, useEffect } from 'react';

const WHATSAPP_NUM = '917872654647';
const MESSAGE = encodeURIComponent("Hi Pawan Sut Gym! 👋 I'm interested in joining the gym. Could you please share membership details?");

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Show tooltip after appearing
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 3500);
    }, 800);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 9999 }}
        >
          {/* Tooltip */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, x: 10, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 10, scale: 0.9 }}
                style={{
                  position: 'absolute', right: '110%', bottom: '50%',
                  transform: 'translateY(50%)',
                  background: 'rgba(10,10,10,0.95)',
                  border: '1px solid rgba(37,211,102,0.3)',
                  borderRadius: 10, padding: '0.6rem 1rem',
                  whiteSpace: 'nowrap', backdropFilter: 'blur(12px)',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                }}
              >
                <span style={{ color: '#fff', fontSize: '0.82rem', fontFamily: 'Inter, sans-serif' }}>
                  💬 Chat with us on WhatsApp!
                </span>
                {/* Arrow */}
                <div style={{
                  position: 'absolute', right: -6, top: '50%', transform: 'translateY(-50%)',
                  width: 0, height: 0,
                  borderTop: '6px solid transparent',
                  borderBottom: '6px solid transparent',
                  borderLeft: '6px solid rgba(37,211,102,0.3)',
                }} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pulse rings */}
          <motion.div
            animate={{ scale: [1, 1.5, 1.5], opacity: [0.5, 0, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
            style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              background: 'rgba(37,211,102,0.4)',
            }}
          />
          <motion.div
            animate={{ scale: [1, 1.8, 1.8], opacity: [0.3, 0, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 0.3 }}
            style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              background: 'rgba(37,211,102,0.25)',
            }}
          />

          {/* Main button */}
          <motion.a
            id="whatsapp-float-btn"
            href={`https://wa.me/${WHATSAPP_NUM}?text=${MESSAGE}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.94 }}
            className="whatsapp-float"
            aria-label="Chat on WhatsApp"
          >
            <FaWhatsapp style={{ color: '#fff', fontSize: '1.75rem' }} />
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
