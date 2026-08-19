import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { adminGetAllBookings, adminUpdateBookingStatus } from '../../services/api';

const AdminBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await adminGetAllBookings();
                setBookings(res.data.bookings);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to fetch bookings');
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    const handleStatusChange = async (id, newStatus) => {
        try {
            await adminUpdateBookingStatus(id, newStatus);
            setBookings(bookings.map(b => b._id === id ? { ...b, status: newStatus } : b));
        } catch (err) {
            alert('Failed to update status');
        }
    };

    return (
        <>
            <Navbar />
            <div style={{ minHeight: '80vh', padding: '120px 5% 50px', background: '#f8fafb', fontFamily: 'Poppins, sans-serif' }}>
                <h1 style={{ fontSize: '28px', color: '#191919', marginBottom: '20px' }}>Booking Management</h1>
                {error && <div style={{ color: 'red', background: '#ffe6e6', padding: '10px', borderRadius: '5px', marginBottom: '20px' }}>{error}</div>}
                
                {loading ? <p>Loading bookings...</p> : (
                    <div style={{ overflowX: 'auto', background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #e1e5e8' }}>
                                    <th style={{ padding: '12px' }}>ID</th>
                                    <th style={{ padding: '12px' }}>User Context</th>
                                    <th style={{ padding: '12px' }}>Destination / Package</th>
                                    <th style={{ padding: '12px' }}>Travel Date</th>
                                    <th style={{ padding: '12px' }}>Travelers</th>
                                    <th style={{ padding: '12px' }}>Amount</th>
                                    <th style={{ padding: '12px' }}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.map(b => (
                                    <tr key={b._id} style={{ borderBottom: '1px solid #e1e5e8' }}>
                                        <td style={{ padding: '12px', fontSize: '12px' }}>{b._id.substring(b._id.length-6)}</td>
                                        <td style={{ padding: '12px' }}>
                                            <div><strong>{b.fullName}</strong></div>
                                            <div style={{ fontSize: '12px', color: '#666' }}>{b.email}</div>
                                        </td>
                                        <td style={{ padding: '12px' }}>
                                            <div>{b.destination}</div>
                                            <div style={{ fontSize: '12px', color: '#157474' }}>{b.package ? 'Package Selected' : 'Custom'}</div>
                                        </td>
                                        <td style={{ padding: '12px' }}>{new Date(b.travelDate).toLocaleDateString()}</td>
                                        <td style={{ padding: '12px' }}>{b.travelers}</td>
                                        <td style={{ padding: '12px' }}>Rs. {b.totalAmount}</td>
                                        <td style={{ padding: '12px' }}>
                                            <select 
                                                value={b.status} 
                                                onChange={(e) => handleStatusChange(b._id, e.target.value)}
                                                style={{ padding: '5px', borderRadius: '4px', border: '1px solid #ccc' }}
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="confirmed">Confirmed</option>
                                                <option value="cancelled">Cancelled</option>
                                                <option value="completed">Completed</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
            <Footer />
        </>
    );
};

export default AdminBookings;
