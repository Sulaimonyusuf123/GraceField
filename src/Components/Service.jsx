import React from 'react'
import service1 from '../Components/Images/service1.png';
import service2 from '../Components/Images/service2.png';
import service3 from '../Components/Images/service3.png';
import service4 from '../Components/Images/service4.png';

const services = [
  {
    img: service1,
    title: 'Multi-Currency Accounts',
    description:
      'Seamlessly manage assets in over 30 global currencies with institutional-grade exchange rates.',
  },
  {
    img: service2,
    title: 'International Transfers',
    description:
      'Real-time cross-border settlements powered by high-speed global banking networks.',
  },
  {
    img: service3,
    title: 'Wealth Management',
    description:
      'Data-driven portfolio analysis and automated wealth optimization tools for growing families.',
  },
  {
    img: service4,
    title: 'Premium Cards',
    description:
      'Exclusive metal cards with concierge services and bespoke travel privileges globally.',
  },
]

export const Service = () => {
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .service-section {
            padding: 48px 24px !important;
            margin-top: 0 !important;
          }

          .service-heading {
            font-size: 32px !important;
          }

          .service-grid > div {
  align-items: center !important;
  text-align: center !important;
}

          .service-subtext {
            font-size: 16px !important;
          }

          .service-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 16px !important;
          }
        }

        @media (max-width: 480px) {
          .service-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <section
        className="service-section"
        style={{
          padding: '80px 48px',
          fontFamily: 'Inter, sans-serif',
          background: 'linear-gradient(0deg, #F8FAF8, #F8FAF8)',
          marginTop: '-70px',
        }}
      >
        {/* Section Header */}
        <div style={{ marginBottom: '56px' }}>
          <h2
            className="service-heading"
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,
              fontSize: '50px',
              color: '#000000',
              lineHeight: 1.15,
              marginBottom: '16px',
              textAlign: 'center',
            }}
          >
            Sophisticated Financial Services
          </h2>
          <p
            className="service-subtext"
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 400,
              fontSize: '20px',
              color: '#6B7280',
              margin: 0,
              textAlign: 'center',
            }}
          >
            Engineered for growth, designed for clarity.
          </p>
        </div>

        {/* Cards Grid */}
        <div
          className="service-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
          }}
        >
          {services.map((service, index) => (
            <div
              key={index}
              style={{
                backgroundColor: '#F9F9F7',
                border: '1px solid #E5E7EB',
                borderRadius: '20px',
                padding: '32px 28px 40px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                cursor: 'pointer',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.08)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <img
                  src={service.img}
                  alt={service.title}
                  style={{
                    width: '28px',
                    height: '28px',
                    objectFit: 'contain',
                  }}
                />
              </div>

              {/* Text */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h3
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 600,
                    fontSize: '24px',
                    color: '#0E1F3D',
                    lineHeight: 1.3,
                    margin: 0,
                  }}
                >
                  {service.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: '16px',
                    color: '#6B7280',
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}