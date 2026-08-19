import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
        setMenuOpen(false);
    };

    return (
        <nav>
            <Link to="/">
                <img src="/assets/files/logo.png" className="logo" alt="Logo" title="FirstFlight Travels" />
            </Link>
            <ul className={`navbar ${menuOpen ? 'nav-open' : ''}`}>
                {isAuthenticated && user?.role === 'admin' ? (
                    <>
                        <li><Link to="/admin/dashboard" onClick={() => setMenuOpen(false)}>Admin Dashboard</Link></li>
                        <li><Link to="/admin/bookings" onClick={() => setMenuOpen(false)}>Bookings</Link></li>
                        <li><Link to="/admin/users" onClick={() => setMenuOpen(false)}>Users</Link></li>
                        <li><Link to="/admin/packages" onClick={() => setMenuOpen(false)}>Packages</Link></li>
                        <li><Link to="/admin/locations" onClick={() => setMenuOpen(false)}>Locations</Link></li>
                        <li>
                            <button
                                onClick={handleLogout}
                                style={{
                                    background: 'transparent', border: 'none', cursor: 'pointer',
                                    color: 'inherit', fontFamily: 'inherit', fontSize: 'inherit',
                                    fontWeight: 'inherit', padding: 0
                                }}>
                                Logout
                            </button>
                        </li>
                    </>
                ) : (
                    <>
                        <li><Link to="/#home" onClick={() => setMenuOpen(false)}>Home</Link></li>
                        <li><Link to="/#package" onClick={() => setMenuOpen(false)}>Packages</Link></li>
                        <li><Link to="/locations" onClick={() => setMenuOpen(false)}>Locations</Link></li>
                        <li><Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link></li>
                        <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link></li>

                        {isAuthenticated ? (
                            <>
                                <li><Link to="/my-bookings" onClick={() => setMenuOpen(false)}>My Bookings</Link></li>
                                <li><Link to="/profile" onClick={() => setMenuOpen(false)}>Profile</Link></li>
                                <li>
                                    <button
                                        onClick={handleLogout}
                                        style={{
                                            background: 'transparent', border: 'none', cursor: 'pointer',
                                            color: 'inherit', fontFamily: 'inherit', fontSize: 'inherit',
                                            fontWeight: 'inherit', padding: 0
                                        }}>
                                        Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li><Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link></li>
                                <li>
                                    <Link
                                        to="/register"
                                        onClick={() => setMenuOpen(false)}
                                        style={{
                                            background: '#157474', color: 'white',
                                            padding: '6px 16px', borderRadius: '20px',
                                            textDecoration: 'none', transition: 'background 0.3s'
                                        }}>
                                        Register
                                    </Link>
                                </li>
                            </>
                        )}
                    </>
                )}
            </ul>
            {/* Mobile hamburger */}
            <button
                className="nav-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                style={{
                    display: 'none', background: 'none', border: 'none',
                    cursor: 'pointer', fontSize: '24px', color: 'inherit'
                }}
                aria-label="Toggle navigation">
                <i className={`bx ${menuOpen ? 'bx-x' : 'bx-menu'}`}></i>
            </button>
        </nav>
    );
};

export default Navbar;
