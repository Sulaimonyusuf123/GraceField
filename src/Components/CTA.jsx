import React, { useState } from 'react'

const CTAButton = ({ children }) => {
  const [hovered, setHovered] = useState(false)

  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: 'Inter, sans-serif',
        fontWeight: 500,
        fontSize: '14px',
        letterSpacing: '0.1em',
        color: hovered ? '#FFFFFF' : '#0E1F3D',
        backgroundColor: hovered ? '#000000' : '#FFFFFF',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        borderRadius: '12px',
        padding: '18px 48px',
        cursor: 'pointer',
        whiteSpace: 'nowrap',
        transition: 'background-color 0.2s ease, color 0.2s ease',
      }}
    >
      {children}
    </button>
  )
}

export const CTA = () => {
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .cta-wrapper {
            padding: 48px 24px !important;
          }

          .cta-section {
            padding: 48px 24px !important;
            border-radius: 16px !important;
          }

          .cta-heading {
            font-size: 32px !important;
            letter-spacing: -0.5px !important;
          }

          .cta-subtext {
            font-size: 16px !important;
          }

          .cta-buttons {
            flex-direction: column !important;
            align-items: stretch !important;
            width: 100% !important;
          }

          .cta-buttons button {
            width: 100% !important;
            padding: 16px 24px !important;
          }
        }
      `}</style>

      <div
        className="cta-wrapper"
        style={{
          background: 'linear-gradient(0deg, #F8FAF8, #F8FAF8)',
          padding: '80px 48px',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        <section
          className="cta-section"
          style={{
            backgroundColor: '#0E1F3D',
            background: `
              radial-gradient(105.69% 309.01% at 100% 100%, #DEBC7B 0%, rgba(222, 188, 123, 0) 100%),
              #0E1F3D
            `,
            borderRadius: '24px',
            padding: '80px 48px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '24px',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          {/* Heading */}
          <h2
            className="cta-heading"
            style={{
              fontWeight: 600,
              fontSize: '56px',
              color: '#FFFFFF',
              margin: 0,
              lineHeight: '1.1',
              letterSpacing: '-1px',
              maxWidth: '800px',
            }}
          >
            Experience Banking with Confidence.
          </h2>

          {/* Subtext */}
          <p
            className="cta-subtext"
            style={{
              fontWeight: 400,
              fontSize: '18px',
              color: '#FFFFFF',
              margin: 0,
              lineHeight: '1.6',
              opacity: 0.75,
              maxWidth: '500px',
            }}
          >
            Join a global network of discerning clients who prioritize security, precision, and performance.
          </p>

          {/* Buttons */}
          <div
            className="cta-buttons"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginTop: '16px',
            }}
          >
            <CTAButton>OPEN AN ACCOUNT</CTAButton>
            <CTAButton>SPEAK WITH AN ADVISOR</CTAButton>
          </div>

        </section>
      </div>
    </>
  )
}