import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { updateUserProfile } from '../services/api';

const Profile = () => {
    const { user, updateUser } = useAuth();
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({ name: user?.name || '', phone: user?.phone || '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
        setSuccess('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name.trim()) return setError('Name cannot be empty.');
        if (!/^[0-9]{10}$/.test(formData.phone)) return setError('Please enter a valid 10-digit phone number.');

        setLoading(true);
        try {
            const res = await updateUserProfile(formData);
            updateUser({ ...user, name: res.data.user.name, phone: res.data.user.phone });
            setSuccess('Profile updated successfully!');
            setEditing(false);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile.');
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '—';
        return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    };

    return (
        <>
            <Navbar />
            <section className="contact">
                <div className="contact-heading">
                    <span className="contact-small-title">YOUR ACCOUNT</span>
                    <h1>My <span>Profile</span></h1>
                    <p>Manage your personal information and account settings.</p>
                </div>

                <div style={{ maxWidth: '720px', margin: '0 auto', padding: '20px 5%' }}>
                    <div style={{ background: 'white', borderRadius: '20px', padding: '40px', boxShadow: '0 10px 40px rgba(0,0,0,0.08)', fontFamily: 'Poppins, sans-serif' }}>
                        {/* Avatar */}
                        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                            <div style={{
                                width: '90px', height: '90px', borderRadius: '50%',
                                background: 'linear-gradient(135deg, #157474, #1b9aaa)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '36px', color: 'white', margin: '0 auto 12px',
                                fontWeight: '700'
                            }}>
                                {user?.name?.charAt(0)?.toUpperCase()}
                            </div>
                            <h2 style={{ color: '#191919', fontSize: '24px' }}>{user?.name}</h2>
                            <span style={{
                                display: 'inline-block', padding: '4px 14px', borderRadius: '20px',
                                background: user?.role === 'admin' ? '#fee2e2' : '#dcfce7',
                                color: user?.role === 'admin' ? '#991b1b' : '#166534',
                                fontSize: '12px', fontWeight: '600', marginTop: '6px'
                            }}>
                                {user?.role === 'admin' ? '⚡ Admin' : '✓ Verified Member'}
                            </span>
                        </div>

                        {error && (
                            <div style={{ background: '#fff0f0', border: '1px solid #ffcccc', color: '#cc0000', padding: '12px 16px', borderRadius: '10px', marginBottom: '20px', fontSize: '14px' }}>
                                <i className='bx bx-error-circle'></i> {error}
                            </div>
                        )}
                        {success && (
                            <div style={{ background: '#f0fff4', border: '1px solid #bbf7d0', color: '#166534', padding: '12px 16px', borderRadius: '10px', marginBottom: '20px', fontSize: '14px' }}>
                                <i className='bx bx-check-circle'></i> {success}
                            </div>
                        )}

                        {!editing ? (
                            <div>
                                <div style={{ display: 'grid', gap: '16px' }}>
                                    {[
                                        { icon: 'bx-user', label: 'Full Name', value: user?.name },
                                        { icon: 'bx-envelope', label: 'Email Address', value: user?.email },
                                        { icon: 'bx-phone', label: 'Phone Number', value: user?.phone },
                                        { icon: 'bx-calendar', label: 'Member Since', value: formatDate(user?.createdAt) }
                                    ].map(item => (
                                        <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '14px', background: '#f8fafb', borderRadius: '12px', padding: '16px' }}>
                                            <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(21,116,116,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <i className={`bx ${item.icon}`} style={{ fontSize: '20px', color: '#157474' }}></i>
                                            </div>
                                            <div>
                                                <p style={{ fontSize: '12px', color: '#888', marginBottom: '2px' }}>{item.label}</p>
                                                <p style={{ fontWeight: '600', color: '#333', fontSize: '15px' }}>{item.value}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    onClick={() => setEditing(true)}
                                    className="submit-btn"
                                    style={{ marginTop: '25px' }}>
                                    <span>Edit Profile</span>
                                    <i className='bx bx-edit'></i>
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <div className="input-group">
                                    <label>Full Name *</label>
                                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your full name" required />
                                </div>
                                <div className="input-group">
                                    <label>Email Address</label>
                                    <input type="email" value={user?.email} disabled style={{ background: '#f0f0f0', cursor: 'not-allowed' }} />
                                    <small style={{ color: '#888', fontSize: '12px' }}>Email cannot be changed.</small>
                                </div>
                                <div className="input-group">
                                    <label>Phone Number *</label>
                                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="10-digit phone" required />
                                </div>
                                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                    <button type="submit" className="submit-btn" disabled={loading} style={{ flex: 1, minWidth: '150px' }}>
                                        <span>{loading ? 'Saving...' : 'Save Changes'}</span>
                                        <i className={`bx ${loading ? 'bx-loader-alt' : 'bx-check'}`}></i>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { setEditing(false); setError(''); setSuccess(''); }}
                                        style={{
                                            flex: 1, minWidth: '150px', padding: '14px',
                                            background: 'transparent', border: '2px solid #e1e5e8',
                                            borderRadius: '10px', cursor: 'pointer', fontFamily: 'Poppins, sans-serif',
                                            fontSize: '15px', fontWeight: '600', color: '#555'
                                        }}>
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
};

export default Profile;
