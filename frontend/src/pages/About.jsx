import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <>
      <Navbar />
      <section className="about">
        <div className="main">
            <div className="abt-text">
                <h1>About <span>Us</span></h1>
                <img src="./assets/files/cropped_circle_image.png" alt="Admin"  />
                <hr  />
                <p>Odyse is a travel website project developed by Rajat Verma using MERN stack.<br  />
                    Our team is composed of skilled professionals who are experts in their respective fields. We
                    continuously
                    strive for excellence and innovation, constantly seeking ways to improve and exceed customer
                    expectations. <br  />
                    We believe in building long-lasting relationships with our customers, partners, and stakeholders. By
                    prioritizing transparency, integrity, and open communication, we foster trust and mutual respect in
                    all our interactions.
                    <br  />
                    Thank you for taking the time to learn more about us. We appreciate your interest and look forward
                    to the opportunity to serve you. If you have any questions or would like to know more, please don't
                    hesitate to contact us.
                </p>
                <a href="https://www.linkedin.com/in/rajat-verma-601a09229/" className="connectbtn"
                    target="_blank">Connect with me!</a>
                <div className="connect-section">
                    <div className="social-icons">
                        <a href="https://www.facebook.com" target="_blank"><i
                                className='bx bxl-facebook'></i></a>
                        <a href="https://www.instagram.com" target="_blank"><i
                                className='bx bxl-instagram'></i></a>
                        <a href="https://twitter.com" target="_blank"><i className='bx bxl-twitter'></i></a>
                        <a href="https://www.linkedin.com" target="_blank"><i
                                className='bx bxl-linkedin'></i></a>
                        <a href="https://github.com" target="_blank"><i className='bx bxl-github'></i></a>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/* Footer */}
      <Footer />
    </>
  );
};
export default About;
