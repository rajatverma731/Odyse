import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [loginType, setLoginType] = useState('user'); // 'user' or 'admin'
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    
    // Admin goes to dashboard, user goes to previous page or home
    const from = loginType === 'admin' ? '/admin/dashboard' : (location.state?.from?.pathname || '/');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.email || !formData.password) return setError('Please enter your email and password.');
        setLoading(true);
        try {
            await login(formData.email, formData.password, loginType);
            navigate(from, { replace: true });
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />

            <style>{`
                .auth-page {
                    min-height: 90vh;
                    display: flex;
                    align-items: stretch;
                    background: #f8fafb;
                    font-family: 'Poppins', sans-serif;
                }
                .auth-image-panel {
                    flex: 1;
                    position: relative;
                    overflow: hidden;
                    min-height: 500px;
                    display: flex;
                    flex-direction: column;
                    justify-content: flex-end;
                }
                .auth-image-panel img {
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: center;
                    transition: transform 8s ease;
                }
                .auth-image-panel:hover img {
                    transform: scale(1.04);
                }
                .auth-image-overlay {
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(
                        to top,
                        rgba(10, 60, 60, 0.90) 0%,
                        rgba(21, 116, 116, 0.40) 50%,
                        rgba(0, 0, 0, 0.10) 100%
                    );
                    z-index: 1;
                }
                .auth-image-content {
                    position: relative;
                    z-index: 2;
                    padding: 40px;
                    color: white;
                }
                .auth-image-content h2 {
                    font-size: 32px;
                    font-weight: 800;
                    margin-bottom: 10px;
                    line-height: 1.2;
                }
                .auth-image-content p {
                    font-size: 15px;
                    opacity: 0.85;
                    line-height: 1.6;
                    max-width: 380px;
                }
                .auth-image-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    background: rgba(255,255,255,0.15);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255,255,255,0.25);
                    color: white;
                    padding: 8px 16px;
                    border-radius: 30px;
                    font-size: 13px;
                    font-weight: 600;
                    margin-bottom: 20px;
                    letter-spacing: 0.5px;
                }
                .auth-image-stats {
                    display: flex;
                    gap: 30px;
                    margin-top: 25px;
                }
                .auth-image-stats div {
                    text-align: left;
                }
                .auth-image-stats strong {
                    display: block;
                    font-size: 22px;
                    font-weight: 800;
                }
                .auth-image-stats span {
                    font-size: 12px;
                    opacity: 0.75;
                }
                .auth-form-panel {
                    flex: 1;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 60px 50px;
                    background: white;
                }
                .auth-form-inner {
                    width: 100%;
                    max-width: 420px;
                }
                .auth-logo-link {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 35px;
                    text-decoration: none;
                }
                .auth-logo-link img {
                    height: 36px;
                    object-fit: contain;
                }
                .auth-form-title {
                    font-size: 28px;
                    font-weight: 800;
                    color: #191919;
                    margin-bottom: 6px;
                }
                .auth-form-subtitle {
                    font-size: 14px;
                    color: #888;
                    margin-bottom: 20px;
                }
                .auth-login-type {
                    display: flex;
                    border: 1px solid #e1e5e8;
                    border-radius: 10px;
                    margin-bottom: 25px;
                    overflow: hidden;
                }
                .auth-login-type button {
                    flex: 1;
                    padding: 12px;
                    background: transparent;
                    border: none;
                    font-family: 'Poppins', sans-serif;
                    font-size: 14px;
                    font-weight: 600;
                    color: #666;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                .auth-login-type button.active {
                    background: #157474;
                    color: white;
                }
                .auth-form-inner .input-group {
                    margin-bottom: 18px;
                }
                .auth-form-inner .input-group label {
                    display: block;
                    font-size: 13px;
                    font-weight: 600;
                    color: #444;
                    margin-bottom: 7px;
                }
                .auth-form-inner .input-group input {
                    width: 100%;
                    padding: 13px 16px;
                    border: 1.5px solid #e1e5e8;
                    border-radius: 10px;
                    font-family: 'Poppins', sans-serif;
                    font-size: 14px;
                    color: #222;
                    background: #f8fafb;
                    transition: all 0.25s ease;
                    box-sizing: border-box;
                }
                .auth-form-inner .input-group input:focus {
                    outline: none;
                    border-color: #157474;
                    background: white;
                    box-shadow: 0 0 0 3px rgba(21,116,116,0.08);
                }
                .auth-error {
                    background: #fff0f0;
                    border: 1px solid #ffcccc;
                    color: #cc0000;
                    padding: 12px 16px;
                    border-radius: 10px;
                    margin-bottom: 20px;
                    font-size: 13px;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .auth-success {
                    background: #f0fff4;
                    border: 1px solid #bbf7d0;
                    color: #166534;
                    padding: 12px 16px;
                    border-radius: 10px;
                    margin-bottom: 20px;
                    font-size: 13px;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .auth-submit-btn {
                    width: 100%;
                    padding: 14px;
                    background: linear-gradient(135deg, #157474, #1b9aaa);
                    color: white;
                    border: none;
                    border-radius: 10px;
                    font-family: 'Poppins', sans-serif;
                    font-size: 15px;
                    font-weight: 700;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    transition: all 0.3s ease;
                    margin-top: 6px;
                }
                .auth-submit-btn:hover:not(:disabled) {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 20px rgba(21,116,116,0.3);
                }
                .auth-submit-btn:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }
                .auth-redirect-text {
                    text-align: center;
                    margin-top: 22px;
                    font-size: 14px;
                    color: #666;
                }
                .auth-redirect-text a {
                    color: #157474;
                    font-weight: 700;
                    text-decoration: none;
                }
                .auth-redirect-text a:hover {
                    text-decoration: underline;
                }
                @media (max-width: 768px) {
                    .auth-page { flex-direction: column; }
                    .auth-image-panel { min-height: 260px; }
                    .auth-image-content h2 { font-size: 22px; }
                    .auth-form-panel { padding: 40px 24px; }
                    .auth-image-stats { gap: 18px; }
                }
            `}</style>

            <div className="auth-page">
                {/* Left — Image Panel */}
                <div className="auth-image-panel">
                    <img src="/assets/files/l2.jpg" alt="Istanbul, Turkey" />
                    <div className="auth-image-overlay"></div>
                    <div className="auth-image-content">
                        <div className="auth-image-badge">
                            <i className='bx bx-globe'></i> World-Class Destinations
                        </div>
                        <h2>Your next adventure<br />starts here.</h2>
                        <p>Log in to access exclusive travel packages, manage your bookings, and explore breathtaking destinations around the world.</p>
                        <div className="auth-image-stats">
                            <div>
                                <strong>500+</strong>
                                <span>Destinations</span>
                            </div>
                            <div>
                                <strong>10K+</strong>
                                <span>Happy Travelers</span>
                            </div>
                            <div>
                                <strong>4.9★</strong>
                                <span>Avg. Rating</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right — Form Panel */}
                <div className="auth-form-panel">
                    <div className="auth-form-inner">
                        <Link to="/" className="auth-logo-link">
                            <img src="/assets/files/logo.png" alt="Odyse Travels Logo" />
                        </Link>

                        <h1 className="auth-form-title">Welcome back!</h1>
                        <p className="auth-form-subtitle">Sign in to your Odyse account to continue.</p>

                        <div className="auth-login-type">
                            <button 
                                className={loginType === 'user' ? 'active' : ''} 
                                onClick={() => setLoginType('user')}
                                type="button"
                            >
                                Login As User
                            </button>
                            <button 
                                className={loginType === 'admin' ? 'active' : ''} 
                                onClick={() => setLoginType('admin')}
                                type="button"
                            >
                                Login As Admin
                            </button>
                        </div>

                        {error && (
                            <div className="auth-error">
                                <i className='bx bx-error-circle'></i> {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="input-group">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email" id="email" name="email"
                                    value={formData.email} onChange={handleChange}
                                    placeholder="you@example.com" required />
                            </div>
                            <div className="input-group">
                                <label htmlFor="password">Password</label>
                                <input
                                    type="password" id="password" name="password"
                                    value={formData.password} onChange={handleChange}
                                    placeholder="Your password" required />
                            </div>
                            <button type="submit" className="auth-submit-btn" disabled={loading}>
                                <span>{loading ? 'Signing in...' : 'Login'}</span>
                                <i className={`bx ${loading ? 'bx-loader-alt' : 'bx-log-in'}`}></i>
                            </button>
                        </form>

                        {loginType === 'user' && (
                            <p className="auth-redirect-text">
                                Don't have an account?{' '}
                                <Link to="/register">Register here</Link>
                            </p>
                        )}
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default Login;
