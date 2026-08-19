import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { createBooking } from '../services/api';

const DESTINATIONS = [
    'Kashmir', 'Istanbul', 'Paris', 'Bali', 'Dubai',
    'Geneva', 'Port Blair', 'Rome', 'Goa', 'Kerala',
    'Sikkim', 'Shimla', 'Uttarakhand', 'Thailand', 'Egypt',
    'Vietnam', 'Other'
];

const Booking = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const preselected = location.state?.destination || '';

    const [formData, setFormData] = useState({
        destination: preselected,
        travelDate: '',
        returnDate: '',
        travelers: 1,
        accommodation: '',
        roomType: '',
        rooms: 1,
        fullName: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        specialRequests: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.destination || !formData.travelDate || !formData.accommodation || !formData.roomType) {
            return setError('Please fill in all required fields.');
        }
        setLoading(true);
        try {
            await createBooking(formData);
            setSuccess(true);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create booking. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <>
                <Navbar />
                <section className="contact">
                    <div style={{ textAlign: 'center', padding: '80px 20px', maxWidth: '600px', margin: '0 auto' }}>
                        <div style={{ fontSize: '72px', color: '#157474', marginBottom: '20px' }}>
                            <i className='bx bx-check-circle'></i>
                        </div>
                        <h1 style={{ fontFamily: 'Poppins, sans-serif', color: '#191919', marginBottom: '15px' }}>
                            Booking <span style={{ color: '#157474' }}>Confirmed!</span>
                        </h1>
                        <p style={{ color: '#555', fontSize: '16px', lineHeight: '1.6', marginBottom: '30px' }}>
                            Your booking for <strong>{formData.destination}</strong> has been submitted successfully.
                            We will confirm your reservation shortly via email at <strong>{formData.email}</strong>.
                        </p>
                        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <button
                                className="submit-btn"
                                onClick={() => navigate('/my-bookings')}
                                style={{ width: 'auto', padding: '12px 30px' }}>
                                <span>View My Bookings</span>
                                <i className='bx bx-list-ul'></i>
                            </button>
                            <button
                                onClick={() => navigate('/')}
                                style={{
                                    padding: '12px 30px', background: 'transparent',
                                    border: '2px solid #157474', color: '#157474',
                                    borderRadius: '10px', cursor: 'pointer', fontFamily: 'Poppins, sans-serif',
                                    fontSize: '15px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px'
                                }}>
                                <span>Back to Home</span>
                                <i className='bx bx-home'></i>
                            </button>
                        </div>
                    </div>
                </section>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <section className="contact">
                <div className="contact-heading">
                    <span className="contact-small-title">BOOK YOUR TRIP</span>
                    <h1>Booking <span>Online Now</span></h1>
                    <p>Please fill out this form with the required information to secure your booking.</p>
                </div>
                <div className="contact-wrapper">
                    <div className="contact-info">
                        <h2>Ready for an Adventure? 🌍</h2>
                        <p className="info-text">Complete the form to secure your reservation. We're excited to host you!</p>
                        <div className="info-item">
                            <div className="info-icon"><i className='bx bx-check-shield'></i></div>
                            <div><h3>Secure Booking</h3><p>Your data is safe with us</p></div>
                        </div>
                        <div className="info-item">
                            <div className="info-icon"><i className='bx bx-support'></i></div>
                            <div><h3>24/7 Support</h3><p>We're here to help anytime</p></div>
                        </div>
                        <div className="info-item">
                            <div className="info-icon"><i className='bx bx-map'></i></div>
                            <div><h3>Top Destinations</h3><p>Explore the best places</p></div>
                        </div>
                        {user && (
                            <div className="info-item" style={{ marginTop: '20px', background: 'rgba(21,116,116,0.08)', borderRadius: '12px', padding: '12px' }}>
                                <div className="info-icon" style={{ background: 'rgba(21,116,116,0.15)' }}>
                                    <i className='bx bx-user-check'></i>
                                </div>
                                <div>
                                    <h3>Booking as</h3>
                                    <p>{user.name}</p>
                                </div>
                            </div>
                        )}
                        <div className="contact-decoration"></div>
                    </div>
                    <div className="contact-form">
                        <div className="form-heading">
                            <h2>Reservation Details</h2>
                            <p>Fill in the details below.</p>
                        </div>

                        {error && (
                            <div style={{
                                background: '#fff0f0', border: '1px solid #ffcccc', color: '#cc0000',
                                padding: '12px 16px', borderRadius: '10px', marginBottom: '20px',
                                fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px'
                            }}>
                                <i className='bx bx-error-circle'></i> {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="input-group">
                                <label htmlFor="destination">Destination *</label>
                                <select
                                    name="destination" id="destination"
                                    value={formData.destination} onChange={handleChange}
                                    style={{ height: '50px', padding: '14px 16px', outline: 'none', border: '1px solid #e1e5e8', borderRadius: '10px', background: '#f8fafb', color: '#222', fontFamily: "'Poppins', sans-serif", fontSize: '14px' }}
                                    required>
                                    <option value="">Select Destination</option>
                                    {DESTINATIONS.map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                            </div>
                            <div className="input-row">
                                <div className="input-group">
                                    <label htmlFor="fullName">Full Name *</label>
                                    <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Your full name" required />
                                </div>
                                <div className="input-group">
                                    <label htmlFor="phone">Phone Number *</label>
                                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone number" required />
                                </div>
                            </div>
                            <div className="input-group">
                                <label htmlFor="email">Email *</label>
                                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your email" required />
                            </div>
                            <div className="input-row">
                                <div className="input-group">
                                    <label htmlFor="travelDate">Travel Date *</label>
                                    <input type="date" id="travelDate" name="travelDate" value={formData.travelDate} onChange={handleChange} required />
                                </div>
                                <div className="input-group">
                                    <label htmlFor="returnDate">Return Date</label>
                                    <input type="date" id="returnDate" name="returnDate" value={formData.returnDate} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="input-row">
                                <div className="input-group">
                                    <label htmlFor="travelers">Number of Travelers *</label>
                                    <input type="number" id="travelers" name="travelers" value={formData.travelers} onChange={handleChange} min="1" max="50" required />
                                </div>
                                <div className="input-group">
                                    <label htmlFor="rooms">Number of Rooms</label>
                                    <input type="number" id="rooms" name="rooms" value={formData.rooms} onChange={handleChange} min="1" max="20" />
                                </div>
                            </div>
                            <div className="input-row">
                                <div className="input-group">
                                    <label htmlFor="accommodation">Accommodation Type *</label>
                                    <select name="accommodation" id="accommodation" value={formData.accommodation} onChange={handleChange}
                                        style={{ height: '50px', padding: '14px 16px', outline: 'none', border: '1px solid #e1e5e8', borderRadius: '10px', background: '#f8fafb', color: '#222', fontFamily: "'Poppins', sans-serif", fontSize: '14px' }}
                                        required>
                                        <option value="">Select One</option>
                                        <option value="Hotel">Hotel</option>
                                        <option value="Self-Catered">Self-Catered</option>
                                        <option value="Hostel">Hostel</option>
                                        <option value="Guesthouse">Guesthouse</option>
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label>Room Type *</label>
                                    <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', paddingTop: '8px' }}>
                                        {['Single', 'Double', 'Triple', 'Quad'].map(type => (
                                            <label key={type} style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', fontWeight: '500' }}>
                                                <input type="radio" name="roomType" value={type} checked={formData.roomType === type} onChange={handleChange} style={{ height: 'auto', width: 'auto' }} /> {type}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="input-group">
                                <label htmlFor="specialRequests">Special Requests</label>
                                <textarea id="specialRequests" name="specialRequests" value={formData.specialRequests} onChange={handleChange} rows="4" placeholder="Any special requests or requirements..."></textarea>
                            </div>
                            <button type="submit" className="submit-btn" disabled={loading}>
                                <span>{loading ? 'Submitting...' : 'Submit Booking'}</span>
                                <i className={`bx ${loading ? 'bx-loader-alt' : 'bx-check-circle'}`}></i>
                            </button>
                        </form>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
};

export default Booking;
