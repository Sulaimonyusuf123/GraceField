import React from 'react';
import bord from '../Components/Images/bord.png';
import bord1 from '../Components/Images/bord1.png';
import bord2 from '../Components/Images/bord2.png';
import bord3 from '../Components/Images/bord3.png';
import bord4 from '../Components/Images/bord4.png';

const currencies = [
  {
    id: 1,
    icon: bord1,
    symbol: 'CHF',
    name: 'Swiss Franc',
    rate: '1.1024',
    currency: 'USD',
    change: '+0.12%',
    isPositive: true,
  },
  {
    id: 2,
    icon: bord2,
    symbol: 'USD',
    name: 'US Dollar',
    rate: '0.9072',
    currency: 'EUR',
    change: '-0.05%',
    isPositive: false,
  },
  {
    id: 3,
    icon: bord3,
    symbol: 'EUR',
    name: 'Euro',
    rate: '0.8354',
    currency: 'GBP',
    change: '+0.24%',
    isPositive: true,
  },
  {
    id: 4,
    icon: bord4,
    symbol: 'GBP',
    name: 'British Pound',
    rate: '1.1920',
    currency: 'CHF',
    change: '+0.08%',
    isPositive: true,
  },
];

export const BorderlessLiquidity = () => {
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .bl-section {
            padding: 48px 24px !important;
          }

          .bl-header {
            flex-direction: column !important;
            gap: 16px !important;
            margin-bottom: 32px !important;
          }

          .bl-left {
            max-width: 100% !important;
          }

          .bl-badge {
            margin-top: 0 !important;
          }

          .bl-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 16px !important;
          }
        }

        @media (max-width: 480px) {
          .bl-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <section
        className="bl-section"
        style={{
          width: '100%',
          padding: '80px 48px',
          background: 'linear-gradient(0deg, #F8FAF8, #F8FAF8)',
          boxSizing: 'border-box',
          overflowX: 'hidden',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {/* Header Row */}
        <div
          className="bl-header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '48px',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          {/* Left Side */}
          <div className="bl-left" style={{ maxWidth: '500px' }}>
            <h2
              style={{
                fontWeight: 600,
                fontSize: '32px',
                color: '#0E1F3D',
                margin: 0,
                marginBottom: '16px',
              }}
            >
              Borderless Liquidity
            </h2>
            <p
              style={{
                fontWeight: 400,
                fontSize: '16px',
                color: '#6B7280',
                margin: 0,
                lineHeight: '1.6',
              }}
            >
              Real-time execution across the world's major reserves.
              Manage your global footprint from a single, high-security interface.
            </p>
          </div>

          {/* Live Market Feed Badge */}
          <div
            className="bl-badge"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#E5E7EB',
              borderRadius: '999px',
              padding: '8px 16px',
              marginTop: '60px',
            }}
          >
            <img
              src={bord}
              alt="Live"
              style={{ width: '8px', height: '8px' }}
            />
            <span
              style={{
                fontWeight: 400,
                fontSize: '10px',
                color: '#0E1F3D',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              LIVE MARKET FEED
            </span>
          </div>
        </div>

        {/* Currency Cards Grid */}
        <div
          className="bl-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '20px',
            width: '100%',
          }}
        >
          {currencies.map((currency) => (
            <div
              key={currency.id}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '12px',
                padding: '24px',
                boxSizing: 'border-box',
                minWidth: 0,
              }}
            >
              {/* Card Header */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '20px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img
                    src={currency.icon}
                    alt={currency.symbol}
                    style={{ width: '32px', height: '32px' }}
                  />
                  <span
                    style={{
                      fontWeight: 600,
                      fontSize: '18px',
                      color: '#0E1F3D',
                    }}
                  >
                    {currency.symbol}
                  </span>
                </div>

                <span
                  style={{
                    fontWeight: 400,
                    fontSize: '14px',
                    color: currency.isPositive ? '#10B981' : '#EF4444',
                  }}
                >
                  {currency.change}
                </span>
              </div>

              {/* Currency Name */}
              <p
                style={{
                  fontWeight: 400,
                  fontSize: '16px',
                  color: '#6B7280',
                  margin: 0,
                  marginBottom: '8px',
                }}
              >
                {currency.name}
              </p>

              {/* Exchange Rate */}
              <p
                style={{
                  fontWeight: 600,
                  fontSize: '20px',
                  color: '#0E1F3D',
                  margin: 0,
                }}
              >
                {currency.rate}{' '}
                <span
                  style={{
                    fontWeight: 400,
                    fontSize: '14px',
                    color: '#9CA3AF',
                  }}
                >
                  {currency.currency}
                </span>
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};