import React from 'react';
import logo from '../assets/logo.png.png';
import userImg from '../assets/EMT at the emergency department entrance.png';
import ambulanceImg from '../assets/Ambulance parked near hospital entrance.png';
import hospitalImg from '../assets/Emergency department entrance at dusk.png';

const RoleSelection = ({ onRoleSelect }) => {
    const roles = [
        {
            id: 'USER',
            label: 'Citizen User',
            image: userImg,
            desc: 'Report emergencies and track active medical responses in real-time.',
            color: 'var(--accent-blue)'
        },
        {
            id: 'AMBULANCE',
            label: 'Emergency Responder',
            image: ambulanceImg,
            desc: 'Receive critical dispatch alerts and coordinate rapid patient transport.',
            color: 'var(--primary-red)'
        },
        {
            id: 'HOSPITAL',
            label: 'Medical Facility',
            image: hospitalImg,
            desc: 'Manage incoming admissions and coordinate with field responders.',
            color: 'var(--success-green)'
        }
    ];

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            background: 'transparent',
            color: 'white',
            padding: '4rem 2rem',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Branding */}
            <div style={{
                position: 'absolute',
                top: '5%',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                opacity: 0.8
            }}>
                <img src={logo} alt="ResQNow" style={{ height: '50px', filter: 'drop-shadow(0 0 10px rgba(239, 68, 68, 0.4))' }} />
                <h2 style={{ fontSize: '1.8rem', fontWeight: 900, letterSpacing: '-1px' }}>
                    ResQ<span style={{ color: 'var(--primary-red)' }}>Now</span>
                </h2>
            </div>

            <div style={{ textAlign: 'center', marginBottom: '4rem', zIndex: 1 }}>
                <h1 style={{
                    fontSize: '3.5rem',
                    fontWeight: 900,
                    marginBottom: '1rem',
                    background: 'linear-gradient(to bottom, #fff, #94a3b8)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-2px'
                }}>
                    Identify Your Role
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto' }}>
                    Access the specialized interface for your medical response function.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2.5rem',
                width: '100%',
                maxWidth: '1100px',
                zIndex: 1
            }}>
                {roles.map(role => (
                    <div
                        key={role.id}
                        onClick={() => onRoleSelect(role.id)}
                        className="glass-panel"
                        style={{
                            padding: '3rem 2rem',
                            textAlign: 'center',
                            cursor: 'pointer',
                            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                            border: '1px solid rgba(255,255,255,0.05)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '1.5rem',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.transform = 'translateY(-15px)';
                            e.currentTarget.style.borderColor = role.color;
                            e.currentTarget.style.boxShadow = `0 20px 40px -10px ${role.color}40`;
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        {/* Status Light */}
                        <div style={{
                            position: 'absolute',
                            top: '1rem',
                            right: '1rem',
                            width: '8px',
                            height: '8px',
                            background: role.color,
                            borderRadius: '50%',
                            boxShadow: `0 0 10px ${role.color}`
                        }}></div>

                        <div style={{
                            width: '120px',
                            height: '120px',
                            borderRadius: '24px',
                            overflow: 'hidden',
                            marginBottom: '0.5rem',
                            border: `2px solid ${role.color}40`,
                            boxShadow: `0 10px 20px ${role.color}20`
                        }}>
                            <img
                                src={role.image}
                                alt={role.label}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>

                        <div>
                            <h3 style={{
                                fontSize: '1.75rem',
                                fontWeight: 800,
                                marginBottom: '0.75rem',
                                color: 'white'
                            }}>
                                {role.label}
                            </h3>
                            <p style={{
                                color: 'var(--text-secondary)',
                                lineHeight: 1.5,
                                fontSize: '0.95rem'
                            }}>
                                {role.desc}
                            </p>
                        </div>

                        <div style={{
                            marginTop: 'auto',
                            color: role.color,
                            fontWeight: 700,
                            fontSize: '0.85rem',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            Enter Portal ➔
                        </div>
                    </div>
                ))}
            </div>

            <footer style={{
                position: 'absolute',
                bottom: '2rem',
                color: 'var(--text-secondary)',
                fontSize: '0.8rem',
                letterSpacing: '1px',
                textTransform: 'uppercase'
            }}>
                Secure Authentication Required
            </footer>
        </div>
    );
};

export default RoleSelection;

