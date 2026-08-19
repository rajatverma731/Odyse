import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', password: '', confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const validate = () => {
        if (!formData.name || !formData.email || !formData.phone || !formData.password || !formData.confirmPassword)
            return 'Please fill in all fields.';
        if (!/^\S+@\S+\.\S+$/.test(formData.email))
            return 'Please enter a valid email address.';
        if (!/^[0-9]{10}$/.test(formData.phone))
            return 'Please enter a valid 10-digit phone number.';
        if (formData.password.length < 6)
            return 'Password must be at least 6 characters.';
        if (formData.password !== formData.confirmPassword)
            return 'Passwords do not match.';
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationError = validate();
        if (validationError) return setError(validationError);
        setLoading(true);
        try {
            await register(formData.name, formData.email, formData.phone, formData.password);
            setSuccess('Account created successfully! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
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
                        rgba(10, 60, 60, 0.92) 0%,
                        rgba(21, 116, 116, 0.45) 50%,
                        rgba(0, 0, 0, 0.12) 100%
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
                .auth-perks {
                    margin-top: 25px;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }
                .auth-perk-item {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-size: 14px;
                    opacity: 0.9;
                }
                .auth-perk-item i {
                    font-size: 18px;
                    color: #4ecca3;
                    flex-shrink: 0;
                }
                .auth-form-panel {
                    flex: 1;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 50px 50px;
                    background: white;
                    overflow-y: auto;
                }
                .auth-form-inner {
                    width: 100%;
                    max-width: 440px;
                }
                .auth-logo-link {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 28px;
                    text-decoration: none;
                }
                .auth-logo-link img {
                    height: 36px;
                    object-fit: contain;
                }
                .auth-form-title {
                    font-size: 26px;
                    font-weight: 800;
                    color: #191919;
                    margin-bottom: 6px;
                }
                .auth-form-subtitle {
                    font-size: 14px;
                    color: #888;
                    margin-bottom: 24px;
                }
                .auth-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 14px;
                }
                .auth-form-inner .input-group {
                    margin-bottom: 16px;
                }
                .auth-form-inner .input-group label {
                    display: block;
                    font-size: 13px;
                    font-weight: 600;
                    color: #444;
                    margin-bottom: 6px;
                }
                .auth-form-inner .input-group input {
                    width: 100%;
                    padding: 12px 14px;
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
                    padding: 11px 14px;
                    border-radius: 10px;
                    margin-bottom: 18px;
                    font-size: 13px;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .auth-success {
                    background: #f0fff4;
                    border: 1px solid #bbf7d0;
                    color: #166534;
                    padding: 11px 14px;
                    border-radius: 10px;
                    margin-bottom: 18px;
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
                    margin-top: 4px;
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
                    margin-top: 20px;
                    font-size: 14px;
                    color: #666;
                }
                .auth-redirect-text a {
                    color: #157474;
                    font-weight: 700;
                    text-decoration: none;
                }
                .auth-redirect-text a:hover { text-decoration: underline; }
                @media (max-width: 900px) {
                    .auth-page { flex-direction: column; }
                    .auth-image-panel { min-height: 280px; }
                    .auth-image-content h2 { font-size: 22px; }
                    .auth-form-panel { padding: 40px 24px; }
                    .auth-row { grid-template-columns: 1fr; gap: 0; }
                }
            `}</style>

            <div className="auth-page">
                {/* Left — Image Panel (Bali) */}
                <div className="auth-image-panel">
                    <img src="/assets/files/l4.jpg" alt="Bali, Indonesia" />
                    <div className="auth-image-overlay"></div>
                    <div className="auth-image-content">
                        <div className="auth-image-badge">
                            <i className='bx bx-heart'></i> Trusted by Thousands
                        </div>
                        <h2>Join us &amp; explore<br />the world.</h2>
                        <p>Create your free account today and unlock exclusive travel deals, personalized itineraries, and seamless booking for top destinations.</p>
                        <div className="auth-perks">
                            <div className="auth-perk-item">
                                <i className='bx bx-check-circle'></i>
                                <span>Free to register — no credit card required</span>
                            </div>
                            <div className="auth-perk-item">
                                <i className='bx bx-check-circle'></i>
                                <span>Access exclusive member-only travel deals</span>
                            </div>
                            <div className="auth-perk-item">
                                <i className='bx bx-check-circle'></i>
                                <span>Track and manage all your bookings in one place</span>
                            </div>
                            <div className="auth-perk-item">
                                <i className='bx bx-check-circle'></i>
                                <span>24/7 customer support for every journey</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right — Form Panel */}
                <div className="auth-form-panel">
                    <div className="auth-form-inner">
                        <Link to="/" className="auth-logo-link">
                            <img src="/assets/files/logo.png" alt="Odyse Travels" />
                        </Link>

                        <h1 className="auth-form-title">Create your account</h1>
                        <p className="auth-form-subtitle">Start your journey with Odyse Travels today.</p>

                        {error && (
                            <div className="auth-error">
                                <i className='bx bx-error-circle'></i> {error}
                            </div>
                        )}
                        {success && (
                            <div className="auth-success">
                                <i className='bx bx-check-circle'></i> {success}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="input-group">
                                <label htmlFor="name">Full Name</label>
                                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required />
                            </div>
                            <div className="auth-row">
                                <div className="input-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required />
                                </div>
                                <div className="input-group">
                                    <label htmlFor="phone">Phone Number</label>
                                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="10-digit number" required />
                                </div>
                            </div>
                            <div className="auth-row">
                                <div className="input-group">
                                    <label htmlFor="password">Password</label>
                                    <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} placeholder="Min. 6 characters" required />
                                </div>
                                <div className="input-group">
                                    <label htmlFor="confirmPassword">Confirm Password</label>
                                    <input type="password" id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Repeat password" required />
                                </div>
                            </div>
                            <button type="submit" className="auth-submit-btn" disabled={loading}>
                                <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
                                <i className={`bx ${loading ? 'bx-loader-alt' : 'bx-user-plus'}`}></i>
                            </button>
                        </form>

                        <p className="auth-redirect-text">
                            Already have an account?{' '}
                            <Link to="/login">Login here</Link>
                        </p>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default Register;
