import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { getPackages, adminDeletePackage } from '../../services/api';

const AdminPackages = () => {
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchPackages = async () => {
            try {
                const res = await getPackages();
                setPackages(res.data.data);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to fetch packages');
            } finally {
                setLoading(false);
            }
        };
        fetchPackages();
    }, []);

    const handleDelete = async (id) => {
        if(window.confirm('Delete this package?')) {
            try {
                await adminDeletePackage(id);
                setPackages(packages.filter(p => p._id !== id));
            } catch (err) {
                alert('Failed to delete');
            }
        }
    };

    return (
        <>
            <Navbar />
            <div style={{ minHeight: '80vh', padding: '120px 5% 50px', background: '#f8fafb', fontFamily: 'Poppins, sans-serif' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h1 style={{ fontSize: '28px', color: '#191919' }}>Packages Management</h1>
                    <button style={{ padding: '10px 20px', background: '#157474', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>+ Add Package</button>
                </div>
                {error && <div style={{ color: 'red', background: '#ffe6e6', padding: '10px', borderRadius: '5px', marginBottom: '20px' }}>{error}</div>}
                
                {loading ? <p>Loading packages...</p> : (
                    <div style={{ overflowX: 'auto', background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #e1e5e8' }}>
                                    <th style={{ padding: '12px' }}>Name</th>
                                    <th style={{ padding: '12px' }}>Destination</th>
                                    <th style={{ padding: '12px' }}>Price</th>
                                    <th style={{ padding: '12px' }}>Duration</th>
                                    <th style={{ padding: '12px' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {packages.length === 0 ? <tr><td colSpan="5" style={{ padding: '20px', textAlign: 'center' }}>No packages found</td></tr> : packages.map(pkg => (
                                    <tr key={pkg._id} style={{ borderBottom: '1px solid #e1e5e8' }}>
                                        <td style={{ padding: '12px' }}>{pkg.name}</td>
                                        <td style={{ padding: '12px' }}>{pkg.destination}</td>
                                        <td style={{ padding: '12px' }}>Rs. {pkg.price}</td>
                                        <td style={{ padding: '12px' }}>{pkg.duration}</td>
                                        <td style={{ padding: '12px' }}>
                                            <button onClick={() => handleDelete(pkg._id)} style={{ padding: '5px 10px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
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

export default AdminPackages;
