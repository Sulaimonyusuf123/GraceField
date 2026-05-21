import React from 'react'
import atm from '../Components/Images/atm.png'

export const Hero = () => {
  return (
    <>
      <style>{`
        .hero-section {
          background-color: #F8FAF8;
          padding: 80px 48px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 40px;
          font-family: Inter, sans-serif;
        }

        .hero-bottom {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .hero-heading {
          font-weight: 700;
          font-size: 80px;
          line-height: 1.05;
          color: #0E1F3D;
          margin: 0;
          letter-spacing: -2px;
        }

        .hero-subtext {
          font-weight: 400;
          font-size: 18px;
          color: #6B7280;
          margin: 0;
          line-height: 1.6;
          max-width: 480px;
        }

        .hero-buttons {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .hero-image-wrap {
          display: flex;
          justify-content: flex-end;
          align-items: center;
        }

        .hero-image-wrap img {
          width: 100%;
          max-width: 540px;
          height: auto;
          object-fit: contain;
        }

        @media (max-width: 768px) {
          .hero-section {
            display: flex;
            flex-direction: column;
            padding: 48px 24px;
            min-height: auto;
            gap: 24px;
            text-align: center
          }

          .hero-heading {
            font-size: 44px;
            letter-spacing: -1px;
            order: 1;
          }

          .hero-image-wrap {
            justify-content: center;
            order: 2;
          }

          .hero-image-wrap img {
            max-width: 100%;
          }

          .hero-bottom {
            order: 3;
          }

          .hero-subtext {
            font-size: 17px;
            max-width: 100%;
          }

          .hero-buttons {
            flex-direction: column;
            align-items: stretch;
          }

          .hero-buttons a {
            text-align: center;
          }
        }
      `}</style>

      <section className="hero-section">

        {/* Heading — order 1 on mobile */}
        <h1 className="hero-heading">
          Banking Built <br /> on Trust, Precision, and Growth.
        </h1>

        {/* Image — order 2 on mobile */}
        <div className="hero-image-wrap">
          <img src={atm} alt="Gracefield Bank ATM" />
        </div>

        {/* Subtext + Buttons — order 3 on mobile */}
        <div className="hero-bottom">
          <p className="hero-subtext">
            Secure your financial legacy with sophisticated digital infrastructure designed for private wealth and institutional stability.
          </p>

          <div className="hero-buttons">
            
            <a  href="#"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
                fontSize: '16px',
                color: '#FFFFFF',
                backgroundColor: '#0E1F3D',
                padding: '14px 28px',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                letterSpacing: '0.01em',
                borderRadius: '10px',
              }}
            >
              OPEN ACCOUNT
            </a>

            
            <a  href="#"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
                fontSize: '16px',
                color: '#0E1F3D',
                backgroundColor: 'transparent',
                padding: '13px 28px',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                border: '1px solid #BFC9C2',
                letterSpacing: '0.01em',
                borderRadius: '10px',
              }}
            >
              EXPLORE SERVICES
            </a>
          </div>
        </div>

      </section>
    </>
  )
}