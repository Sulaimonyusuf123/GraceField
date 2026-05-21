import React from 'react'
import securityIcon from '../Components/Images/security.png'

export const Security = () => {
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .security-section {
            padding: 48px 24px !important;
          }

          .security-card {
            width: 100% !important;
            padding: 40px 24px 40px !important;
            border-radius: 24px !important;
            box-sizing: border-box !important;
          }

          .security-heading {
            font-size: 36px !important;
          }

          .security-subtext {
            font-size: 16px !important;
          }

          .security-features {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
            .security-features h4 {
  text-align: center;
}
        }
      `}</style>

      <section
        className="security-section"
        style={{
          backgroundColor: '#000000',
          padding: '80px 48px',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {/* Glassmorphism Card */}
        <div
          className="security-card"
          style={{
            background: '#FFFFFFB2',
            border: '1px solid #FFFFFF33',
            borderRadius: '32px',
            padding: '72px 80px 64px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            width: '65%',
            margin: '0 auto',
          }}
        >
          {/* Icon */}
          <div style={{ marginBottom: '32px' }}>
            <img
              src={securityIcon}
              alt="Security"
              style={{
                width: '48px',
                height: '48px',
                objectFit: 'contain',
              }}
            />
          </div>

          {/* Heading */}
          <h2
            className="security-heading"
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,
              fontSize: '56px',
              color: '#000000',
              lineHeight: 1.1,
              margin: '0 0 24px',
            }}
          >
            Institutional Security
          </h2>

          {/* Subtitle */}
          <p
            className="security-subtext"
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 400,
              fontSize: '20px',
              color: '#3F4944',
              lineHeight: 1.7,
              maxWidth: '660px',
              margin: '0 0 48px',
            }}
          >
            We leverage Switzerland's legendary privacy tradition and fortify it with
            Quantum-Grade Encryption. Your data and assets are housed within
            sovereign, geographically redundant facilities.
          </p>

          {/* Divider */}
          <div
            style={{
              width: '100%',
              height: '1px',
              backgroundColor: '#00000018',
              marginBottom: '48px',
            }}
          />

          {/* Two-column feature row */}
          <div
            className="security-features"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '40px',
              width: '100%',
              textAlign: 'left',
            }}
          >
            {/* Feature 1 */}
            <div>
              <h4
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '16px',
                  color: '#000000',
                  margin: '0 0 8px',
                }}
              >
                Swiss Privacy Standards
              </h4>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '14px',
                  color: '#6B7280',
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                Strict adherence to Swiss Banking Act Art. 47, ensuring total
                discretion and regulatory stability.
              </p>
            </div>

            {/* Feature 2 */}
            <div>
              <h4
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '16px',
                  color: '#000000',
                  margin: '0 0 8px',
                }}
              >
                Quantum-Grade Encryption
              </h4>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '14px',
                  color: '#6B7280',
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                Next-generation cryptographic protocols that safeguard against
                future computational threats.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}