import React from 'react';
import logo from '../assets/logo.png.png';

const Header = () => {
    return (
        <header className="glass-panel" style={{
            position: 'fixed',
            top: '1.5rem',
            left: '1.5rem',
            right: '1.5rem',
            padding: '0.75rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 1000,
            border: '1px solid rgba(255, 255, 255, 0.03)',
            backdropFilter: 'blur(32px)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <img
                    src={logo}
                    alt="ResQNow Logo"
                    style={{
                        height: '40px',
                        width: 'auto',
                        filter: 'drop-shadow(0 0 8px rgba(239, 68, 68, 0.3))'
                    }}
                />
                <h2 style={{
                    fontSize: '1.4rem',
                    fontWeight: 800,
                    letterSpacing: '-1px',
                    margin: 0
                }}>
                    ResQ<span style={{ color: 'var(--primary-red)' }}>Now</span>
                </h2>
            </div>

            <nav style={{ display: 'flex', gap: '2.5rem' }}>
                <a href="#dashboard" style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem' }}>Dashboard</a>
                <a href="#map" style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.9rem' }}>Live Map</a>
                <a href="#contacts" style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.9rem' }}>Contacts</a>
            </nav>

            <button className="btn-primary" style={{
                background: 'rgba(239, 68, 68, 0.1)',
                color: 'var(--primary-red)',
                border: '1px solid var(--primary-red)',
                padding: '0.6rem 1.2rem',
                fontSize: '0.85rem'
            }}>
                Emergency Protocol
            </button>
        </header>
    );
};


export default Header;
