import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { getMyBookings, cancelBooking } from '../services/api';

const STATUS_COLORS = {
    pending: { bg: '#fef9c3', color: '#854d0e', label: 'Pending' },
    confirmed: { bg: '#dcfce7', color: '#166534', label: 'Confirmed' },
    cancelled: { bg: '#fee2e2', color: '#991b1b', label: 'Cancelled' },
    completed: { bg: '#e0f2fe', color: '#075985', label: 'Completed' }
};

const MyBookings = () => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [cancelling, setCancelling] = useState(null);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const res = await getMyBookings();
            setBookings(res.data.bookings);
        } catch (err) {
            setError('Failed to load bookings. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;
        setCancelling(id);
        try {
            await cancelBooking(id);
            setBookings(prev => prev.map(b => b._id === id ? { ...b, status: 'cancelled' } : b));
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to cancel booking.');
        } finally {
            setCancelling(null);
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
                    <span className="contact-small-title">YOUR TRIPS</span>
                    <h1>My <span>Bookings</span></h1>
                    <p>View and manage all your travel reservations in one place.</p>
                </div>

                <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '20px 5%' }}>
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '60px' }}>
                            <i className='bx bx-loader-alt' style={{ fontSize: '48px', color: '#157474' }}></i>
                            <p style={{ color: '#157474', fontFamily: 'Poppins, sans-serif', marginTop: '10px' }}>Loading your bookings...</p>
                        </div>
                    ) : error ? (
                        <div style={{ textAlign: 'center', padding: '60px', color: '#cc0000' }}>
                            <i className='bx bx-error' style={{ fontSize: '48px' }}></i>
                            <p>{error}</p>
                        </div>
                    ) : bookings.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
                            <i className='bx bx-calendar-x' style={{ fontSize: '72px', color: '#ccc' }}></i>
                            <h3 style={{ fontFamily: 'Poppins, sans-serif', color: '#555', margin: '20px 0 10px' }}>No Bookings Yet</h3>
                            <p style={{ color: '#888', marginBottom: '30px' }}>You haven't made any bookings yet. Start exploring!</p>
                            <Link to="/booking" className="submit-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none', padding: '12px 30px', width: 'auto' }}>
                                <span>Book a Trip</span>
                                <i className='bx bx-map-alt'></i>
                            </Link>
                        </div>
                    ) : (
                        <div>
                            <p style={{ fontFamily: 'Poppins, sans-serif', color: '#555', marginBottom: '25px' }}>
                                Welcome back, <strong>{user?.name}</strong>! You have <strong>{bookings.length}</strong> booking(s).
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                {bookings.map(booking => {
                                    const st = STATUS_COLORS[booking.status] || STATUS_COLORS.pending;
                                    const canCancel = booking.status === 'pending' || booking.status === 'confirmed';
                                    return (
                                        <div key={booking._id} style={{
                                            background: 'white', borderRadius: '16px', padding: '25px',
                                            boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
                                            border: '1px solid rgba(0,0,0,0.05)',
                                            fontFamily: 'Poppins, sans-serif'
                                        }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
                                                <div>
                                                    <h3 style={{ fontSize: '20px', color: '#191919', marginBottom: '4px' }}>
                                                        <i className='bx bx-map-pin' style={{ color: '#157474', marginRight: '6px' }}></i>
                                                        {booking.destination}
                                                    </h3>
                                                    <p style={{ color: '#888', fontSize: '13px' }}>
                                                        Booked on {formatDate(booking.createdAt)}
                                                    </p>
                                                </div>
                                                <span style={{
                                                    padding: '6px 14px', borderRadius: '20px', fontSize: '13px',
                                                    fontWeight: '600', background: st.bg, color: st.color
                                                }}>
                                                    {st.label}
                                                </span>
                                            </div>
                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '16px' }}>
                                                <div style={{ background: '#f8fafb', borderRadius: '10px', padding: '12px' }}>
                                                    <p style={{ fontSize: '12px', color: '#888', marginBottom: '4px' }}>Travel Date</p>
                                                    <p style={{ fontWeight: '600', color: '#333', fontSize: '14px' }}>{formatDate(booking.travelDate)}</p>
                                                </div>
                                                {booking.returnDate && (
                                                    <div style={{ background: '#f8fafb', borderRadius: '10px', padding: '12px' }}>
                                                        <p style={{ fontSize: '12px', color: '#888', marginBottom: '4px' }}>Return Date</p>
                                                        <p style={{ fontWeight: '600', color: '#333', fontSize: '14px' }}>{formatDate(booking.returnDate)}</p>
                                                    </div>
                                                )}
                                                <div style={{ background: '#f8fafb', borderRadius: '10px', padding: '12px' }}>
                                                    <p style={{ fontSize: '12px', color: '#888', marginBottom: '4px' }}>Travelers</p>
                                                    <p style={{ fontWeight: '600', color: '#333', fontSize: '14px' }}>{booking.travelers} person(s)</p>
                                                </div>
                                                <div style={{ background: '#f8fafb', borderRadius: '10px', padding: '12px' }}>
                                                    <p style={{ fontSize: '12px', color: '#888', marginBottom: '4px' }}>Accommodation</p>
                                                    <p style={{ fontWeight: '600', color: '#333', fontSize: '14px' }}>{booking.accommodation}</p>
                                                </div>
                                                <div style={{ background: '#f8fafb', borderRadius: '10px', padding: '12px' }}>
                                                    <p style={{ fontSize: '12px', color: '#888', marginBottom: '4px' }}>Room Type</p>
                                                    <p style={{ fontWeight: '600', color: '#333', fontSize: '14px' }}>{booking.roomType}</p>
                                                </div>
                                            </div>
                                            {booking.specialRequests && (
                                                <p style={{ fontSize: '13px', color: '#666', background: '#f8fafb', borderRadius: '8px', padding: '10px 14px', marginBottom: '14px' }}>
                                                    <strong>Special Requests:</strong> {booking.specialRequests}
                                                </p>
                                            )}
                                            {canCancel && (
                                                <button
                                                    onClick={() => handleCancel(booking._id)}
                                                    disabled={cancelling === booking._id}
                                                    style={{
                                                        background: 'transparent', border: '2px solid #dc2626',
                                                        color: '#dc2626', padding: '8px 20px', borderRadius: '8px',
                                                        cursor: 'pointer', fontFamily: 'Poppins, sans-serif',
                                                        fontSize: '13px', fontWeight: '600', display: 'flex',
                                                        alignItems: 'center', gap: '6px', transition: 'all 0.2s'
                                                    }}>
                                                    <i className={`bx ${cancelling === booking._id ? 'bx-loader-alt' : 'bx-x-circle'}`}></i>
                                                    {cancelling === booking._id ? 'Cancelling...' : 'Cancel Booking'}
                                                </button>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </section>
            <Footer />
        </>
    );
};

export default MyBookings;
