import React, { useState } from 'react'

export const Header = () => {
  const navLinks = ['Personal Banking', 'Wealth', 'Cards', 'Security']
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <style>{`
        .gf-nav { display: flex; }
        .gf-auth { display: flex; }
        .gf-hamburger { display: none; }
        .gf-mobile-menu { display: none; }

        @media (max-width: 768px) {
          .gf-header-grid {
            grid-template-columns: 1fr auto !important;
            padding: 0 24px !important;
          }
          .gf-nav { display: none !important; }
          .gf-auth { display: none !important; }
          .gf-hamburger { display: flex !important; }
          .gf-mobile-menu { display: flex !important; }
        }
      `}</style>

      <header style={{
        backgroundColor: '#F8FAF8CC',

        fontFamily: 'Inter, sans-serif',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}>

        {/* Main Bar */}
        <div
          className="gf-header-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            padding: '0 48px',
            height: '72px',
          }}
        >
          {/* Logo */}
          <span style={{
            fontWeight: 700,
            fontSize: '24px',
            color: '#0E1F3D',
            letterSpacing: '-0.3px',
          }}>
            Gracefield Bank
          </span>

          {/* Desktop Nav */}
          <nav className="gf-nav" style={{ alignItems: 'center', gap: '40px' }}>
            {navLinks.map((link) => (
              <a key={link} href="#" style={{
                fontWeight: 400,
                fontSize: '16px',
                color: '#3F4944',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}>
                {link}
              </a>
            ))}
          </nav>

          {/* Desktop Auth */}
          <div className="gf-auth" style={{
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '24px',
          }}>
            <a href="#" style={{
              fontWeight: 400,
              fontSize: '16px',
              color: '#6B7280',
              textDecoration: 'none',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}>
              Log In
            </a>
            <a href="#" style={{
              fontWeight: 400,
              fontSize: '16px',
              color: '#FFFFFF',
              backgroundColor: '#0E1F3D',
              padding: '10px 20px',
              textDecoration: 'none',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              borderRadius: '10px'
            }}>
              Open Account
            </a>
          </div>

          {/* Hamburger (mobile only) */}
          <button
            className="gf-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'none',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-end',
              gap: '5px',
              padding: '4px',
              marginLeft: 'auto',
            }}
          >
            <span style={{
              display: 'block', width: '24px', height: '2px',
              backgroundColor: '#0E1F3D',
              transition: 'transform 0.2s',
              transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
            }} />
            <span style={{
              display: 'block', width: '18px', height: '2px',
              backgroundColor: '#0E1F3D',
              opacity: menuOpen ? 0 : 1,
              transition: 'opacity 0.2s',
            }} />
            <span style={{
              display: 'block', width: '24px', height: '2px',
              backgroundColor: '#0E1F3D',
              transition: 'transform 0.2s',
              transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
            }} />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div
            className="gf-mobile-menu"
            style={{
              flexDirection: 'column',
              backgroundColor: '#F0EFEB',
              padding: '16px 24px 24px',
              borderTop: '1px solid #E5E7EB',
              gap: '0px',
            }}
          >
            {navLinks.map((link) => (
              <a key={link} href="#" style={{
                fontWeight: 400,
                fontSize: '16px',
                color: '#3F4944',
                textDecoration: 'none',
                padding: '14px 0',
                borderBottom: '1px solid #E5E7EB',
              }}>
                {link}
              </a>
            ))}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' }}>
              <a href="#" style={{
                fontWeight: 400,
                fontSize: '16px',
                color: '#6B7280',
                textDecoration: 'none',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                textAlign: 'center',
                padding: '12px',
                border: '1px solid #BFC9C2',
              }}>
                Log In
              </a>
              <a href="#" style={{
                fontWeight: 400,
                fontSize: '16px',
                color: '#FFFFFF',
                backgroundColor: '#0E1F3D',
                padding: '12px',
                textDecoration: 'none',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                textAlign: 'center',
              }}>
                Open Account
              </a>
            </div>
          </div>
        )}

      </header>
    </>
  )
}