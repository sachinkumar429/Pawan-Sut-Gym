import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaCheck, FaStar, FaArrowRight } from 'react-icons/fa';

const plans = [
  {
    name: 'Monthly',
    price: '799',
    period: 'per month',
    popular: false,
    color: '#4a90d9',
    features: [
      'Unlimited Gym Access',
      'Locker Room Access',
      'Cardio & Weight Zone',
      'Basic Fitness Assessment',
      'Group Classes',
      'Expert Guidance',
    ],
  },
  {
    name: 'Quarterly',
    price: '2,099',
    period: 'per 3 months',
    popular: true,
    color: '#e63946',
    features: [
      'Everything in Monthly',
      'Free Diet Consultation',
      'Personal Training (2/month)',
      'Progress Tracking',
      'Supplement Guidance',
      'Priority Trainer Access',
      'Body Composition Analysis',
    ],
  },
  {
    name: 'Annual',
    price: '6,999',
    period: 'per year',
    popular: false,
    color: '#ff6b35',
    features: [
      'Everything in Quarterly',
      'Unlimited Personal Training',
      'Custom Meal Plan',
      'Monthly Body Scan',
      'VIP Locker',
      'Guest Passes (4/year)',
      'Priority Booking',
      'Free Gym Merchandise',
    ],
  },
];

export default function Plans() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const handleJoin = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="plans" style={{ background: '#111111', padding: '6rem 0' }}>
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>Membership</div>
          <h2 style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            color: '#fff', marginBottom: '1rem', lineHeight: 1,
          }}>
            CHOOSE YOUR <span className="gradient-text">PLAN</span>
          </h2>
          <div className="red-divider" style={{ margin: '0 auto 1.5rem' }} />
          <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>
            Flexible membership options designed to fit your schedule and budget. No hidden fees.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          alignItems: 'start',
        }}>
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: plan.popular ? -4 : -8 }}
              style={{
                background: plan.popular
                  ? 'linear-gradient(145deg, rgba(230,57,70,0.1), rgba(0,0,0,0.5))'
                  : 'rgba(255,255,255,0.03)',
                border: plan.popular
                  ? '1px solid rgba(230,57,70,0.35)'
                  : '1px solid rgba(255,255,255,0.07)',
                borderRadius: 20,
                padding: plan.popular ? '2.25rem 2rem' : '2rem',
                position: 'relative', overflow: 'hidden',
                transform: plan.popular ? 'translateY(-8px)' : 'none',
                boxShadow: plan.popular ? '0 30px 80px rgba(230,57,70,0.15)' : 'none',
                transition: 'box-shadow 0.3s',
              }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div style={{
                  position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                  background: 'linear-gradient(90deg, #e63946, #ff6b35)',
                  borderRadius: '0 0 12px 12px',
                  padding: '0.3rem 1.25rem',
                  fontFamily: 'Oswald, sans-serif', fontWeight: 600,
                  fontSize: '0.7rem', letterSpacing: '0.15em',
                  color: '#fff', textTransform: 'uppercase',
                  display: 'flex', alignItems: 'center', gap: 4,
                  whiteSpace: 'nowrap',
                }}>
                  <FaStar size={10} /> Most Popular
                </div>
              )}

              {/* Top color bar */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                background: `linear-gradient(90deg, ${plan.color}, transparent)`,
              }} />

              {/* Plan name */}
              <div style={{ marginTop: plan.popular ? '1rem' : 0 }}>
                <div style={{
                  display: 'inline-block',
                  background: `${plan.color}15`, border: `1px solid ${plan.color}30`,
                  borderRadius: 8, padding: '0.3rem 0.875rem',
                  fontFamily: 'Oswald, sans-serif', fontWeight: 600,
                  fontSize: '0.8rem', letterSpacing: '0.1em',
                  color: plan.color, textTransform: 'uppercase',
                  marginBottom: '1.25rem',
                }}>
                  {plan.name}
                </div>

                {/* Price */}
                <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '0.25rem' }}>
                  <span style={{
                    fontFamily: 'Oswald, sans-serif', fontWeight: 400,
                    fontSize: '1.2rem', color: 'rgba(255,255,255,0.5)',
                    marginTop: '0.5rem', marginRight: '0.2rem',
                  }}>₹</span>
                  <span style={{
                    fontFamily: 'Bebas Neue, sans-serif',
                    fontSize: 'clamp(2.5rem, 6vw, 3.5rem)',
                    color: '#fff', lineHeight: 1,
                  }}>
                    {plan.price}
                  </span>
                </div>
                <p style={{
                  color: 'rgba(255,255,255,0.4)',
                  fontFamily: 'Oswald, sans-serif', fontSize: '0.8rem',
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  marginBottom: '1.75rem',
                }}>
                  {plan.period}
                </p>

                {/* Divider */}
                <div style={{
                  height: 1, background: 'rgba(255,255,255,0.07)',
                  marginBottom: '1.5rem',
                }} />

                {/* Features */}
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {plan.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                      <div style={{
                        width: 20, height: 20, borderRadius: '50%',
                        background: `${plan.color}15`, border: `1px solid ${plan.color}30`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        <FaCheck style={{ color: plan.color, fontSize: '0.55rem' }} />
                      </div>
                      <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={handleJoin}
                  style={{
                    width: '100%',
                    padding: '0.875rem',
                    background: plan.popular
                      ? 'linear-gradient(135deg, #e63946, #c1121f)'
                      : 'transparent',
                    border: plan.popular
                      ? 'none'
                      : `2px solid ${plan.color}50`,
                    borderRadius: 8,
                    color: '#fff',
                    fontFamily: 'Oswald, sans-serif', fontWeight: 600,
                    fontSize: '1rem', letterSpacing: '0.08em',
                    textTransform: 'uppercase', cursor: 'pointer',
                    display: 'flex', alignItems: 'center',
                    justifyContent: 'center', gap: '0.5rem',
                    transition: 'all 0.3s',
                    boxShadow: plan.popular ? '0 8px 25px rgba(230,57,70,0.35)' : 'none',
                  }}
                  onMouseEnter={e => {
                    if (!plan.popular) {
                      e.currentTarget.style.background = `${plan.color}18`;
                      e.currentTarget.style.borderColor = plan.color;
                    } else {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 12px 35px rgba(230,57,70,0.45)';
                    }
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = plan.popular ? 'linear-gradient(135deg, #e63946, #c1121f)' : 'transparent';
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = plan.popular ? '0 8px 25px rgba(230,57,70,0.35)' : 'none';
                    e.currentTarget.style.borderColor = `${plan.color}50`;
                  }}
                >
                  Get Started <FaArrowRight size={13} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          style={{
            textAlign: 'center', marginTop: '2rem',
            color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem',
          }}
        >
          * Prices are indicative. Contact us for current offers and student discounts.
        </motion.p>
      </div>
    </section>
  );
}
