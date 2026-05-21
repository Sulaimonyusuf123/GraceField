import React from 'react'
import test1 from '../Components/Images/test1.png'
import test2 from '../Components/Images/test2.png'
import test3 from '../Components/Images/test3.png'

const testimonials = [
  {
    quote:
      '"The transition of our family office to Gracefield was seamless. Their digital interface is unparalleled for its clarity, yet the human advice remains the core value."',
    name: 'Marcus von Stein',
    role: 'CEO, Alpine Logistics Group',
    avatar: test1,
  },
  {
    quote:
      '"Managing venture capital flows across four continents requires a level of speed and stability that Gracefield consistently delivers. They understand the tech economy."',
    name: 'Sarah Chen',
    role: 'Managing Director, Horizon VC',
    avatar: test2,
  },
  {
    quote:
      '"It is rare to find an institution that respects the heritage of wealth while embracing the future. Gracefield is that rare partner for the modern principal."',
    name: 'Julian Thorne',
    role: 'Private Client',
    avatar: test3,
  },
]

const Stars = () => (
  <div style={{ display: 'flex', gap: '4px', marginBottom: '24px' }}>
    {[...Array(5)].map((_, i) => (
      <svg key={i} width="20" height="20" viewBox="0 0 20 20" fill="#F59E0B" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.32L10 13.27l-4.77 2.44.91-5.32L2.27 6.62l5.34-.78L10 1z" />
      </svg>
    ))}
  </div>
)

export const Testimonial = () => {
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .testimonial-section {
            padding: 48px 24px !important;
          }
          .testimonial-heading {
            font-size: 28px !important;
            margin-bottom: 36px !important;
          }
          .testimonial-grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
      `}</style>

      <section
        className="testimonial-section"
        style={{
          background: `linear-gradient(0deg, #F8FAF8, #F8FAF8)`,
          padding: '80px 48px',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {/* Heading */}
        <h2
          className="testimonial-heading"
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: '32px',
            color: '#000000',
            textAlign: 'center',
            margin: '0 0 56px',
            lineHeight: 1.2,
          }}
        >
          Trusted by Industry Principals
        </h2>

        {/* Cards Grid */}
        <div
          className="testimonial-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px',
          }}
        >
          {testimonials.map((t, index) => (
            <div
              key={index}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '16px',
                padding: '32px 28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '28px',
              }}
            >
              <div>
                <Stars />
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontStyle: 'italic',
                  fontSize: '16px',
                  color: '#191C1B',
                  lineHeight: 1.7,
                  margin: 0,
                }}>
                  {t.quote}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img
                  src={t.avatar}
                  alt={t.name}
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    flexShrink: 0,
                  }}
                />
                <div>
                  <p style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 600,
                    fontSize: '16px',
                    color: '#0E1F3D',
                    margin: '0 0 2px',
                  }}>
                    {t.name}
                  </p>
                  <p style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: '13px',
                    color: '#6B7280',
                    margin: 0,
                  }}>
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}