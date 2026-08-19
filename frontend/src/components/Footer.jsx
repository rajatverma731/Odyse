import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <section className="footer">
            <div className="foot">
                <div className="footer-content">
                    <div className="footlinks">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><Link to="/booking">Register</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className="footlinks">
                        <h4>Connect</h4>
                        <div className="social">
                            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><i className='bx bxl-facebook'></i></a>
                            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><i className='bx bxl-instagram'></i></a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><i className='bx bxl-twitter'></i></a>
                            <a href="https://www.linkedin.com/in/rajat-verma-601a09229/" target="_blank" rel="noopener noreferrer"><i className='bx bxl-linkedin'></i></a>
                            <a href="https://github.com/rajatverma731" target="_blank" rel="noopener noreferrer"><i className='bx bxl-github'></i></a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="end">
                <p>Copyright © 2026 Odyse All Rights Reserved.<br />Website developed by: Rajat Verma </p>
            </div>
        </section>
    );
};

export default Footer;
