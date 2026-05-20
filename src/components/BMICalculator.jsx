import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaCalculator } from 'react-icons/fa';

const categories = [
  { max: 18.5, label: 'Underweight', color: '#4a90d9', advice: 'Consider a muscle-building program with a calorie surplus. Our trainers can help!' },
  { max: 24.9, label: 'Normal Weight', color: '#27ae60', advice: 'Great shape! Maintain your fitness with our strength and cardio programs.' },
  { max: 29.9, label: 'Overweight', color: '#f39c12', advice: 'Our fat loss programs can help you get back on track. Start today!' },
  { max: 34.9, label: 'Obese (Class I)', color: '#e67e22', advice: 'Our certified trainers will design a safe and effective weight loss plan for you.' },
  { max: Infinity, label: 'Obese (Class II+)', color: '#e63946', advice: 'We recommend consulting with our trainer for a personalized health-first plan.' },
];

function getBmiCategory(bmi) {
  return categories.find(c => bmi < c.max) || categories[categories.length - 1];
}

function NeedleGauge({ bmi }) {
  const clamped = Math.min(Math.max(bmi, 10), 45);
  const percent = ((clamped - 10) / 35) * 100;
  return (
    <div style={{ position: 'relative', marginBottom: '1rem' }}>
      <div style={{
        height: 12, borderRadius: 6, overflow: 'hidden',
        background: 'linear-gradient(90deg, #4a90d9 0%, #27ae60 30%, #f39c12 55%, #e67e22 75%, #e63946 100%)',
      }} />
      <motion.div
        initial={{ left: '0%' }}
        animate={{ left: `${percent}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{
          position: 'absolute', top: -6, transform: 'translateX(-50%)',
          width: 4, height: 24, background: '#fff',
          borderRadius: 2, boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
        }}
      />
    </div>
  );
}

export default function BMICalculator() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState(null);
  const [error, setError] = useState('');

  const calculate = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (!h || !w || h <= 0 || w <= 0 || h > 300 || w > 500) {
      setError('Please enter valid height (cm) and weight (kg).');
      setBmi(null);
      return;
    }
    setError('');
    const hm = h / 100;
    const result = w / (hm * hm);
    setBmi(result.toFixed(1));
    setCategory(getBmiCategory(result));
  };

  const reset = () => {
    setHeight(''); setWeight(''); setBmi(null); setCategory(null); setError('');
  };

  const inputStyle = {
    width: '100%', background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 10, padding: '0.875rem 1rem',
    color: '#fff', fontSize: '1rem', outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    fontFamily: 'Inter, sans-serif',
  };

  return (
    <section id="bmi" style={{ background: '#0a0a0a', padding: '6rem 0' }}>
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>Health Tool</div>
          <h2 style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            color: '#fff', marginBottom: '1rem', lineHeight: 1,
          }}>
            BMI <span className="gradient-text">CALCULATOR</span>
          </h2>
          <div className="red-divider" style={{ margin: '0 auto 1.5rem' }} />
          <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>
            Know your Body Mass Index and get personalised fitness guidance from our expert trainers.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          maxWidth: 900, margin: '0 auto',
          alignItems: 'start',
        }}>
          {/* Calculator card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 20, padding: '2.25rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem' }}>
              <div style={{
                width: 44, height: 44, borderRadius: 10,
                background: 'rgba(230,57,70,0.12)', border: '1px solid rgba(230,57,70,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <FaCalculator style={{ color: '#e63946', fontSize: '1.1rem' }} />
              </div>
              <h3 style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 600, fontSize: '1.2rem', color: '#fff' }}>
                Calculate Your BMI
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', color: 'rgba(255,255,255,0.55)', fontSize: '0.8rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.5rem', fontFamily: 'Oswald, sans-serif' }}>
                  Height (cm)
                </label>
                <input
                  id="bmi-height"
                  type="number"
                  placeholder="e.g. 175"
                  value={height}
                  onChange={e => setHeight(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && calculate()}
                  style={inputStyle}
                  onFocus={e => { e.target.style.borderColor = '#e63946'; e.target.style.boxShadow = '0 0 0 3px rgba(230,57,70,0.1)'; }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.boxShadow = 'none'; }}
                  min="50" max="300"
                />
              </div>
              <div>
                <label style={{ display: 'block', color: 'rgba(255,255,255,0.55)', fontSize: '0.8rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.5rem', fontFamily: 'Oswald, sans-serif' }}>
                  Weight (kg)
                </label>
                <input
                  id="bmi-weight"
                  type="number"
                  placeholder="e.g. 70"
                  value={weight}
                  onChange={e => setWeight(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && calculate()}
                  style={inputStyle}
                  onFocus={e => { e.target.style.borderColor = '#e63946'; e.target.style.boxShadow = '0 0 0 3px rgba(230,57,70,0.1)'; }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.boxShadow = 'none'; }}
                  min="10" max="500"
                />
              </div>

              {error && (
                <p style={{ color: '#e63946', fontSize: '0.85rem', margin: 0 }}>{error}</p>
              )}

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button
                  id="bmi-calculate-btn"
                  onClick={calculate}
                  className="btn-primary"
                  style={{ flex: 1, justifyContent: 'center', padding: '0.875rem' }}
                >
                  Calculate BMI
                </button>
                {bmi && (
                  <button
                    onClick={reset}
                    style={{
                      padding: '0.875rem 1rem', background: 'transparent',
                      border: '1px solid rgba(255,255,255,0.15)', borderRadius: 4,
                      color: 'rgba(255,255,255,0.5)', cursor: 'pointer',
                      fontFamily: 'Oswald, sans-serif', letterSpacing: '0.05em',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#fff'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Result panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 20, padding: '2.25rem',
              minHeight: 300,
            }}
          >
            {!bmi ? (
              <div style={{ textAlign: 'center', paddingTop: '2rem' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📊</div>
                <p style={{ color: 'rgba(255,255,255,0.4)', lineHeight: 1.7 }}>
                  Enter your height and weight to calculate your BMI and get personalized advice.
                </p>

                {/* BMI scale reference */}
                <div style={{ marginTop: '1.75rem', textAlign: 'left' }}>
                  <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                    BMI Scale
                  </div>
                  {categories.slice(0, 4).map(c => (
                    <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: c.color, flexShrink: 0 }} />
                      <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem' }}>{c.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
                  <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'Oswald, sans-serif', marginBottom: '0.5rem' }}>
                    Your BMI Score
                  </div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                    style={{
                      fontFamily: 'Bebas Neue, sans-serif',
                      fontSize: '5rem', lineHeight: 1,
                      color: category.color,
                      textShadow: `0 0 30px ${category.color}50`,
                    }}
                  >
                    {bmi}
                  </motion.div>
                  <div style={{
                    display: 'inline-block', marginTop: '0.5rem',
                    background: `${category.color}18`, border: `1px solid ${category.color}35`,
                    borderRadius: 100, padding: '0.3rem 1rem',
                    fontFamily: 'Oswald, sans-serif', fontWeight: 600,
                    fontSize: '0.9rem', color: category.color,
                  }}>
                    {category.label}
                  </div>
                </div>

                <NeedleGauge bmi={parseFloat(bmi)} />

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  {['10', '18.5', '25', '30', '35+'].map(v => (
                    <span key={v} style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem' }}>{v}</span>
                  ))}
                </div>

                <div style={{
                  background: `${category.color}0f`,
                  border: `1px solid ${category.color}25`,
                  borderRadius: 10, padding: '1rem',
                  color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', lineHeight: 1.6,
                }}>
                  💡 {category.advice}
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
