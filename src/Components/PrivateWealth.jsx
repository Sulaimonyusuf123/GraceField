import React from 'react'
import private1 from '../Components/Images/private1.png';
import private2 from '../Components/Images/private2.png';
import private3 from '../Components/Images/private3.png';
import private4 from '../Components/Images/private4.png';

const features = [
  {
    icon: private3,
    title: 'Bespoke Portfolios',
    description:
      'Every strategy is crafted from first principles, considering your liquidity needs, risk tolerance, and generational objectives.',
  },
  {
    icon: private4,
    title: 'Direct Advisor Access',
    description:
      'No call centers. No intermediaries. Your dedicated partner is available 24/7 for high-touch strategic oversight.',
  },
]

export const PrivateWealth = () => {
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .pw-section {
            grid-template-columns: 1fr !important;
            padding: 48px 24px !important;
            gap: 40px !important;
          }

          .pw-images {
            order: 2 !important;
          }

          .pw-images img {
            width: 48% !important;
            margin-top: 0 !important;
          }

          .pw-content {
            order: 1 !important;
            align-items: center !important;
            text-align: center !important;
          }

          .pw-heading {
            font-size: 36px !important;
          }

          .pw-features {
            order: 3 !important;
            align-items: center !important;
            text-align: center !important;
          }

          .pw-feature-item {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
        }
      `}</style>

      <section
        className="pw-section"
        style={{
          padding: '80px 48px',
          fontFamily: 'Inter, sans-serif',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'center',
          background: `linear-gradient(0deg, #F8FAF8, #F8FAF8)`,
        }}
      >
        {/* LEFT — Two staggered images */}
        <div
          className="pw-images"
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '16px',
          }}
        >
          <img
            src={private1}
            alt="Private wealth"
            style={{
              width: '52%',
              aspectRatio: '4 / 5',
              objectFit: 'cover',
              borderRadius: '16px',
              marginTop: '40px',
            }}
          />
          <img
            src={private2}
            alt="Private wealth"
            style={{
              width: '46%',
              aspectRatio: '4 / 5',
              objectFit: 'cover',
              borderRadius: '16px',
              marginTop: '100px',
            }}
          />
        </div>

        {/* RIGHT — Badge, heading, features */}
        <div
          className="pw-content"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
          }}
        >
          {/* Badge */}
          <div>
            <span
              style={{
                display: 'inline-block',
                backgroundColor: '#FFDEA1',
                padding: '6px 14px',
                fontFamily: 'Inter, sans-serif',
                borderRadius: '10px',
                fontWeight: 400,
                fontSize: '14px',
                color: '#162540',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              The Gracefield Standard
            </span>
          </div>

          {/* Heading */}
          <h2
            className="pw-heading"
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,
              fontSize: '56px',
              color: '#1E3A5F',
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            Personalized to <br />your unique <br />journey.
          </h2>

          {/* Feature List */}
          <div
            className="pw-features"
            style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
          >
            {features.map((feature, index) => (
              <div
                key={index}
                className="pw-feature-item"
                style={{
                  display: 'flex',
                  gap: '20px',
                  alignItems: 'flex-start',
                }}
              >
                {/* Icon circle */}
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: '#006D421A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={feature.icon}
                    alt={feature.title}
                    style={{
                      width: '24px',
                      height: '24px',
                      objectFit: 'contain',
                    }}
                  />
                </div>

                {/* Text */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <h3
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 600,
                      fontSize: '24px',
                      color: '#1E3A5F',
                      margin: 0,
                      lineHeight: 1.3,
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '20px',
                      color: '#6B7280',
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}