import React from 'react'
import footer1 from '../Components/Images/footer1.png'
import footer2 from '../Components/Images/footer2.png'
import footer3 from '../Components/Images/footer3.png'

export const Footer = () => {
  const institutionLinks = ['Legal', 'Privacy', 'Security']
  const servicesLinks = ['Contact', 'Careers', 'Accessibility']

  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .footer-main {
            padding: 48px 24px 0 24px !important;
          }

          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            padding-bottom: 40px !important;
          }

          .footer-brand {
            align-items: center !important;
            text-align: center !important;
          }

          .footer-brand p {
            max-width: 100% !important;
          }

          .footer-brand-icons {
            justify-content: center !important;
          }

          .footer-col {
            align-items: center !important;
            text-align: center !important;
          }

          .footer-bottom {
            flex-direction: column !important;
            align-items: center !important;
            gap: 12px !important;
            text-align: center !important;
            padding: 24px 0 !important;
          }

          .footer-badges {
            gap: 20px !important;
          }
        }
      `}</style>

      <footer
        className="footer-main"
        style={{
          backgroundColor: '#F2F4F2',
          fontFamily: 'Inter, sans-serif',
          padding: '64px 48px 0 48px',
        }}
      >
        {/* Main Footer Content */}
        <div
          className="footer-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr',
            gap: '40px',
            paddingBottom: '64px',
          }}
        >
          {/* Left — Brand */}
          <div
            className="footer-brand"
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 700,
              fontSize: '18px',
              color: '#0E1F3D',
            }}>
              Gracefield Bank
            </span>

            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 400,
              fontSize: '15px',
              color: '#6B7280',
              margin: 0,
              lineHeight: '1.6',
              maxWidth: '280px',
            }}>
              Redefining private wealth for the modern era through Swiss precision and digital excellence.
            </p>

            <div
              className="footer-brand-icons"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                marginTop: '8px',
              }}
            >
              {[footer1, footer2, footer3].map((icon, i) => (
                <a href="#" key={i} style={{ display: 'flex', alignItems: 'center' }}>
                  <img
                    src={icon}
                    alt={`footer icon ${i + 1}`}
                    style={{ width: '22px', height: '22px', objectFit: 'contain', opacity: 0.6 }}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Center — Institution */}
          <div
            className="footer-col"
            style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,
              fontSize: '13px',
              color: '#0E1F3D',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}>
              Institution
            </span>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {institutionLinks.map((link) => (
                <a key={link} href="#" style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '15px',
                  color: '#4B5563',
                  textDecoration: 'none',
                }}>
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Right — Services */}
          <div
            className="footer-col"
            style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,
              fontSize: '13px',
              color: '#0E1F3D',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}>
              Services
            </span>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {servicesLinks.map((link) => (
                <a key={link} href="#" style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '15px',
                  color: '#4B5563',
                  textDecoration: 'none',
                }}>
                  {link}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid #D1D5DB' }} />

        {/* Bottom Bar */}
        <div
          className="footer-bottom"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '24px 0',
          }}
        >
          <span style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 400,
            fontSize: '13px',
            color: '#6B7280',
          }}>
            © 2024 Gracefield Bank. Swiss Regulated Institution.
          </span>

          <div
            className="footer-badges"
            style={{ display: 'flex', alignItems: 'center', gap: '32px' }}
          >
            {['FINMA REGULATED', 'SBA MEMBER'].map((label) => (
              <span key={label} style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
                fontSize: '11px',
                color: '#6B7280',
                letterSpacing: '0.08em',
              }}>
                {label}
              </span>
            ))}
          </div>
        </div>

      </footer>
    </>
  )
}