import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { getAdminDashboardStats } from '../../services/api';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await getAdminDashboardStats();
                setStats(res.data.data);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to fetch dashboard stats');
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    return (
        <>
            <Navbar />
            
            <style>{`
                .admin-container {
                    min-height: 80vh;
                    background: #f8fafb;
                    padding: 120px 5% 60px;
                    font-family: 'Poppins', sans-serif;
                }
                .admin-header {
                    margin-bottom: 40px;
                }
                .admin-header h1 {
                    font-size: 32px;
                    color: #191919;
                    font-weight: 800;
                    margin-bottom: 10px;
                }
                .admin-header p {
                    color: #666;
                    font-size: 15px;
                }
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 25px;
                }
                .stat-card {
                    background: white;
                    border-radius: 15px;
                    padding: 30px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.05);
                    display: flex;
                    align-items: center;
                    gap: 20px;
                    border: 1px solid rgba(0,0,0,0.02);
                    transition: transform 0.3s ease;
                }
                .stat-card:hover {
                    transform: translateY(-5px);
                }
                .stat-icon {
                    width: 60px;
                    height: 60px;
                    border-radius: 12px;
                    background: rgba(21, 116, 116, 0.1);
                    color: #157474;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 28px;
                }
                .stat-info h3 {
                    font-size: 28px;
                    font-weight: 800;
                    color: #191919;
                    margin: 0 0 5px 0;
                }
                .stat-info p {
                    color: #888;
                    font-size: 14px;
                    margin: 0;
                    font-weight: 500;
                }
                .stat-card.secondary .stat-icon {
                    background: rgba(27, 154, 170, 0.1);
                    color: #1b9aaa;
                }
                .stat-card.warning .stat-icon {
                    background: rgba(245, 158, 11, 0.1);
                    color: #f59e0b;
                }
                .stat-card.danger .stat-icon {
                    background: rgba(239, 68, 68, 0.1);
                    color: #ef4444;
                }
            `}</style>
            
            <div className="admin-container">
                <div className="admin-header">
                    <h1>Admin Dashboard</h1>
                    <p>Overview of Odyse Travels system statistics</p>
                </div>
                
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '50px' }}>Loading statistics...</div>
                ) : error ? (
                    <div className="auth-error" style={{ background: '#fff0f0', border: '1px solid #ffcccc', color: '#cc0000', padding: '15px', borderRadius: '10px' }}>
                        {error}
                    </div>
                ) : (
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon"><i className='bx bx-user'></i></div>
                            <div className="stat-info">
                                <h3>{stats?.totalUsers || 0}</h3>
                                <p>Total Users</p>
                            </div>
                        </div>
                        
                        <div className="stat-card secondary">
                            <div className="stat-icon"><i className='bx bx-book-content'></i></div>
                            <div className="stat-info">
                                <h3>{stats?.totalBookings || 0}</h3>
                                <p>Total Bookings</p>
                            </div>
                        </div>
                        
                        <div className="stat-card warning">
                            <div className="stat-icon"><i className='bx bx-time-five'></i></div>
                            <div className="stat-info">
                                <h3>{stats?.pendingBookings || 0}</h3>
                                <p>Pending Bookings</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon"><i className='bx bx-check-circle'></i></div>
                            <div className="stat-info">
                                <h3>{stats?.confirmedBookings || 0}</h3>
                                <p>Confirmed Bookings</p>
                            </div>
                        </div>

                        <div className="stat-card danger">
                            <div className="stat-icon"><i className='bx bx-x-circle'></i></div>
                            <div className="stat-info">
                                <h3>{stats?.cancelledBookings || 0}</h3>
                                <p>Cancelled Bookings</p>
                            </div>
                        </div>
                        
                        <div className="stat-card secondary">
                            <div className="stat-icon"><i className='bx bx-box'></i></div>
                            <div className="stat-info">
                                <h3>{stats?.totalPackages || 0}</h3>
                                <p>Total Packages</p>
                            </div>
                        </div>
                        
                        <div className="stat-card">
                            <div className="stat-icon"><i className='bx bx-map-pin'></i></div>
                            <div className="stat-info">
                                <h3>{stats?.totalLocations || 0}</h3>
                                <p>Total Locations</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
            <Footer />
        </>
    );
};

export default Dashboard;
