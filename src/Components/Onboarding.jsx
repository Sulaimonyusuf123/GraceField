import React from 'react'
import connectorLine from '../Components/Images/line.png'

const steps = [
  {
    number: '1',
    title: 'Open Your Account',
    description:
      'Complete our streamlined digital application in less than 5 minutes from any device.',
  },
  {
    number: '2',
    title: 'Verify Identity',
    description:
      'Secure biometric verification and digital document submission through our encrypted portal.',
  },
  {
    number: '3',
    title: 'Start Banking',
    description:
      'Instant account activation. Fund your account and begin managing your global portfolio immediately.',
  },
]

export const Onboarding = () => {
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .onboarding-section {
            padding: 48px 24px !important;
          }

          .onboarding-heading {
            font-size: 32px !important;
            margin-bottom: 40px !important;
          }

          .onboarding-connector {
            display: none !important;
          }

          .onboarding-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>

      <section
        className="onboarding-section"
        style={{
          background: `linear-gradient(0deg, #F8FAF8, #F8FAF8)`,
          padding: '80px 48px',
          fontFamily: 'Inter, sans-serif',
          textAlign: 'center',
        }}
      >
        {/* Section Heading */}
        <h2
          className="onboarding-heading"
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: '50px',
            color: '#000000',
            lineHeight: 1.15,
            margin: '0 0 64px',
          }}
        >
          Seamless Onboarding
        </h2>

        {/* Steps */}
        <div style={{ position: 'relative' }}>

          {/* Connector line — hidden on mobile */}
          <img
            src={connectorLine}
            alt=""
            aria-hidden="true"
            className="onboarding-connector"
            style={{
              position: 'absolute',
              top: '36px',
              left: 0,
              width: '100%',
              height: 'auto',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />

          {/* Steps Grid */}
          <div
            className="onboarding-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '40px',
              position: 'relative',
              zIndex: 1,
            }}
          >
            {steps.map((step) => (
              <div
                key={step.number}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '20px',
                
                }}
              >
                {/* Circle Number */}
                <div
                  style={{
                    width: '72px',
                    height: '72px',
                    borderRadius: '50%',
                    border: '2px solid #0E1F3D',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 600,
                      fontSize: '24px',
                      color: '#0E1F3D',
                    }}
                  >
                    {step.number}
                  </span>
                </div>

                {/* Step Title */}
                <h3
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 600,
                    fontSize: '24px',
                    color: '#0E1F3D',
                    margin: 0,
                    lineHeight: 1.3,
                  }}
                >
                  {step.title}
                </h3>

                {/* Step Description */}
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: '20px',
                    color: '#6B7280',
                    lineHeight: 1.6,
                    margin: 0,
                    maxWidth: '280px',
                  }}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}