import React from 'react';

const HeroSection = ({ onRequestHelp }) => {
    return (
        <section style={{
            minHeight: '90vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '8rem 1.5rem 4rem',
            position: 'relative',
            overflow: 'hidden',
            background: 'transparent'
        }}>
            {/* Animated Background Elements */}
            <div style={{
                position: 'absolute',
                top: '5%',
                right: '5%',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(239, 68, 68, 0.03) 0%, transparent 70%)',
                filter: 'blur(80px)',
                zIndex: -1,
                borderRadius: '50%'
            }} />

            <div style={{ maxWidth: '900px', margin: '0 auto', zIndex: 1 }}>
                <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    color: 'var(--text-secondary)',
                    padding: '0.5rem 1.25rem',
                    borderRadius: '100px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    marginBottom: '2.5rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em'
                }}>
                    <span style={{
                        width: '6px',
                        height: '6px',
                        background: '#10B981',
                        borderRadius: '50%',
                        boxShadow: '0 0 10px #10B981'
                    }}></span>
                    System Online • Priority Protocol Active
                </div>

                <h1 style={{
                    fontSize: 'calc(2.5rem + 2vw)',
                    fontWeight: 900,
                    marginBottom: '1.5rem',
                    lineHeight: 1.05,
                    letterSpacing: '-0.04em',
                    color: '#fff',
                    textShadow: '0 2px 20px rgba(0,0,0,0.5)'
                }}>
                    Critical Response.<br />
                    <span style={{
                        color: 'var(--primary-red)',
                        WebkitTextFillColor: 'var(--primary-red)',
                        textShadow: '0 0 30px var(--primary-red-glow)'
                    }}>Seconds Matter.</span>
                </h1>

                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '4rem',
                    maxWidth: '650px',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    lineHeight: 1.6,
                    fontWeight: 400
                }}>
                    Next-generation emergency coordination connecting you to ambulances and hospitals with precision and speed.
                </p>

                <div style={{ position: 'relative', display: 'inline-block' }}>
                    <button
                        onClick={onRequestHelp}
                        style={{
                            background: 'var(--gradient-red)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50%',
                            width: '200px',
                            height: '200px',
                            fontSize: '1.25rem',
                            fontWeight: 800,
                            cursor: 'pointer',
                            boxShadow: '0 0 50px rgba(239, 68, 68, 0.3)',
                            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                            textTransform: 'uppercase',
                            letterSpacing: '2px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '0.5rem',
                            zIndex: 2,
                            position: 'relative'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.05)';
                            e.currentTarget.style.boxShadow = '0 0 70px rgba(239, 68, 68, 0.5)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.boxShadow = '0 0 50px rgba(239, 68, 68, 0.3)';
                        }}
                    >
                        <span style={{ fontSize: '2.5rem' }}>🆘</span>
                        <span>Request<br />Help</span>
                    </button>

                    {/* Ripple Effects */}
                    <div className="ripple" style={{ animationDelay: '0s' }}></div>
                    <div className="ripple" style={{ animationDelay: '1s' }}></div>
                </div>

                <style>{`
                    @keyframes pulse-green {
                        0% { opacity: 1; }
                        50% { opacity: 0.4; }
                        100% { opacity: 1; }
                    }
                    .ripple {
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                        width: 200px;
                        height: 200px;
                        border: 2px solid var(--primary-red);
                        border-radius: 50%;
                        opacity: 0;
                        animation: ripple-effect 3s infinite linear;
                        pointer-events: none;
                        z-index: 0;
                    }
                    @keyframes ripple-effect {
                        0% { width: 200px; height: 200px; opacity: 0.5; }
                        100% { width: 500px; height: 500px; opacity: 0; }
                    }
                `}</style>
            </div>
        </section>
    );
};


export default HeroSection;
