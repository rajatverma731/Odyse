import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading, user } = useAuth();
    const location = useLocation();

    if (loading) {
        return <div style={{ minHeight: '80vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Loading...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (user?.role !== 'admin') {
        return (
            <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                <h2>Access Denied</h2>
                <p>You don't have admin privileges to view this page.</p>
                <div style={{ marginTop: '20px' }}>
                    <button 
                        onClick={() => window.location.href = '/'}
                        style={{ padding: '10px 20px', background: '#157474', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                        Return to Home
                    </button>
                </div>
            </div>
        );
    }

    return children;
};

export default AdminProtectedRoute;
