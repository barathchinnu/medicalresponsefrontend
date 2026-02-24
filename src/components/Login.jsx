import React, { useState } from 'react';
import API_BASE_URL from '../config';
import logo from '../assets/logo.png.png';
import userImg from '../assets/EMT at the emergency department entrance.png';
import ambulanceImg from '../assets/Ambulance parked near hospital entrance.png';
import hospitalImg from '../assets/Emergency department entrance at dusk.png';

const Login = ({ onLogin, onSwitchToSignup, selectedRole }) => {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [error, setError] = useState('');

    const roleData = {
        'USER': { image: userImg, label: 'Citizen', color: 'var(--accent-blue)' },
        'AMBULANCE': { image: ambulanceImg, label: 'Responder', color: 'var(--primary-red)' },
        'HOSPITAL': { image: hospitalImg, label: 'Facility', color: 'var(--success-green)' }
    };

    const currentRole = roleData[selectedRole] || roleData['USER'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (response.ok) {
                const user = await response.json();
                onLogin(user);
            } else {
                setError('Invalid credentials. Please verify your identity.');
            }
        } catch (err) {
            setError('Connection failed. Secure server unreachable.');
        }
    };

    return (
        <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh',
            background: 'transparent', color: 'white', padding: '1rem'
        }}>
            <div className="glass-panel" style={{
                padding: '3.5rem 2.5rem',
                width: '100%',
                maxWidth: '450px',
                border: `1px solid ${currentRole.color}20`,
                boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 20px -5px ${currentRole.color}10`
            }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                        <img src={logo} alt="ResQNow" style={{ height: '32px' }} />
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 900, margin: 0, letterSpacing: '-0.5px' }}>
                            ResQ<span style={{ color: 'var(--primary-red)' }}>Now</span>
                        </h3>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                        <div style={{
                            width: '100px',
                            height: '100px',
                            borderRadius: '20px',
                            overflow: 'hidden',
                            border: `2px solid ${currentRole.color}40`,
                            filter: `drop-shadow(0 0 10px ${currentRole.color}20)`
                        }}>
                            <img
                                src={currentRole.image}
                                alt={currentRole.label}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem' }}>
                        {currentRole.label} Login
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        Secure access to the professional emergency network.
                    </p>
                </div>

                {error && (
                    <div style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: '1px solid rgba(239, 68, 68, 0.2)',
                        color: 'var(--primary-red)',
                        padding: '0.75rem',
                        borderRadius: '12px',
                        marginBottom: '1.5rem',
                        textAlign: 'center',
                        fontSize: '0.85rem',
                        fontWeight: 600
                    }}>
                        ⚠️ {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.25rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            Operator ID / Username
                        </label>
                        <input
                            type="text"
                            placeholder="Enter your unique ID"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                borderRadius: '12px',
                                border: '1px solid rgba(255, 255, 255, 0.05)',
                                background: 'rgba(255, 255, 255, 0.03)',
                                color: 'white',
                                fontSize: '1rem',
                                outline: 'none',
                                transition: 'border-color 0.2s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = currentRole.color}
                            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.05)'}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '2.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            Security Password
                        </label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                borderRadius: '12px',
                                border: '1px solid rgba(255, 255, 255, 0.05)',
                                background: 'rgba(255, 255, 255, 0.03)',
                                color: 'white',
                                fontSize: '1rem',
                                outline: 'none',
                                transition: 'border-color 0.2s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = currentRole.color}
                            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.05)'}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="btn-primary"
                        style={{
                            width: '100%',
                            padding: '1.1rem',
                            background: currentRole.color === 'var(--primary-red)' ? 'var(--gradient-red)' : currentRole.color,
                            border: 'none',
                            fontSize: '1rem'
                        }}
                    >
                        Authenticate Space
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    New operative? <span style={{ color: currentRole.color, fontWeight: 700, cursor: 'pointer', textDecoration: 'underline' }} onClick={onSwitchToSignup}>Join the Network</span>
                </p>
            </div>
        </div>
    );
};

export default Login;
