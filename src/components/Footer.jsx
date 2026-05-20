import { FaDumbbell, FaInstagram, FaFacebook, FaWhatsapp, FaPhone, FaMapMarkerAlt, FaHeart } from 'react-icons/fa';

const WHATSAPP_NUM = '917872654647';

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Membership Plans', href: '#plans' },
  { label: 'BMI Calculator', href: '#bmi' },
  { label: 'Our Trainers', href: '#trainers' },
  { label: 'Contact', href: '#contact' },
];

const hours = [
  { day: 'Monday – Saturday', time: '5:00 AM – 10:30 PM' },
  { day: 'Sunday', time: 'Closed' },
];

const handleNav = (href) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      background: '#070707',
      borderTop: '1px solid rgba(230,57,70,0.15)',
      padding: '4rem 0 0',
    }}>
      <div className="container-max">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem',
        }}>
          {/* Brand column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1.25rem' }}>
              <div style={{
                width: 42, height: 42, borderRadius: 10,
                background: 'linear-gradient(135deg, #e63946, #c1121f)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 15px rgba(230,57,70,0.35)',
              }}>
                <FaDumbbell style={{ color: 'white', fontSize: '1.1rem' }} />
              </div>
              <div>
                <div style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 700, fontSize: '1.15rem', color: '#fff', lineHeight: 1.1 }}>
                  PAWAN SUT GYM
                </div>
                <div style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 400, fontSize: '0.65rem', color: '#e63946', letterSpacing: '0.15em' }}>
                  DURGAPUR
                </div>
              </div>
            </div>

            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem', lineHeight: 1.75, marginBottom: '1.5rem', maxWidth: 280 }}>
              Durgapur's premier fitness destination. Building stronger bodies and stronger communities since 2015.
            </p>

            {/* Social */}
            <div style={{ display: 'flex', gap: '0.625rem' }}>
              {[
                { href: 'https://www.instagram.com/pawansutgym/', icon: FaInstagram, color: '#e1306c', label: 'Instagram' },
                { href: 'https://www.facebook.com/pawansut.gym/', icon: FaFacebook, color: '#1877f2', label: 'Facebook' },
                { href: `https://wa.me/${WHATSAPP_NUM}`, icon: FaWhatsapp, color: '#25d366', label: 'WhatsApp' },
              ].map(({ href, icon: Icon, color, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.6)', textDecoration: 'none',
                    transition: 'all 0.25s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = color;
                    e.currentTarget.style.borderColor = color;
                    e.currentTarget.style.color = '#fff';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = `0 8px 20px ${color}40`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#e63946', marginBottom: '1.25rem' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {quickLinks.map(({ label, href }) => (
                <li key={href}>
                  <button
                    onClick={() => handleNav(href)}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem',
                      padding: 0, transition: 'color 0.2s, transform 0.2s',
                      fontFamily: 'Inter, sans-serif',
                      display: 'flex', alignItems: 'center', gap: '0.4rem',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#e63946'; e.currentTarget.style.transform = 'translateX(4px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.45)'; e.currentTarget.style.transform = 'none'; }}
                  >
                    <span style={{ color: '#e6394680', fontSize: '0.6rem' }}>▶</span>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#e63946', marginBottom: '1.25rem' }}>
              Opening Hours
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {hours.map(({ day, time }) => (
                <div key={day} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '0.75rem 1rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 8,
                }}>
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>{day}</span>
                  <span style={{ color: time === 'Closed' ? '#e63946' : '#27ae60', fontFamily: 'Oswald, sans-serif', fontWeight: 500, fontSize: '0.85rem' }}>
                    {time}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <h4 style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#e63946', marginBottom: '1rem' }}>
                Contact
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                <a href="tel:07872654647" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#e63946'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}>
                  <FaPhone style={{ color: '#e63946', flexShrink: 0 }} /> 078726 54647
                </a>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>
                  <FaMapMarkerAlt style={{ color: '#e63946', flexShrink: 0, marginTop: 2 }} />
                  Sammilani Park, Sector 2,<br />Durgapur, WB 713206
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          padding: '1.5rem 0',
          display: 'flex', flexWrap: 'wrap', gap: '1rem',
          justifyContent: 'space-between', alignItems: 'center',
        }}>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', margin: 0 }}>
            © {year} Pawan Sut Gym. All rights reserved.
          </p>
          <p style={{
            color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', margin: 0,
            fontStyle: 'italic',
          }}>
            "The only bad workout is the one that didn't happen." — Made with <FaHeart style={{ color: '#e63946', display: 'inline', fontSize: '0.75rem' }} /> in Durgapur
          </p>
        </div>
      </div>
    </footer>
  );
}
