import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(import.meta.env.VITE_API_URL + '/contacts', formData);
      if(res.data.success) {
        alert('Thank you! Your response was submitted');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      }
    } catch (err) {
      alert('Error submitting contact form.');
      console.error(err);
    }
  };

  return (
    <>
      <Navbar />
      {/* =========================
         CONTACT SECTION
    ========================== */}

    <section className="contact">
        <div className="contact-heading">
            <span className="contact-small-title">
                GET IN TOUCH
            </span>
            <h1>
                Contact <span>Us</span>
            </h1>
            <p>
                We value your feedback, inquiries, and suggestions.
                Whether you have a question about our packages,
                need assistance with your booking, or simply want
                to share your thoughts, we would love to hear from you.
            </p>
        </div>
        <div className="contact-wrapper">
            {/* =========================
                 CONTACT INFORMATION
            ========================== */}

            <div className="contact-info">
                <h2>
                    Let's plan your next journey ✈️
                </h2>
                <p className="info-text">
                    Have questions about your destination or travel package?
                    Our team is here to help you make your journey memorable.
                </p>
                <div className="info-item">
                    <div className="info-icon">
                        <i className='bx bx-map'></i>
                    </div>
                    <div>
                        <h3>Our Location</h3>
                        <p>India</p>
                    </div>
                </div>
                <div className="info-item">
                    <div className="info-icon">
                        <i className='bx bx-envelope'></i>
                    </div>
                    <div>
                        <h3>Email Us</h3>
                        <p>support@odyse.com</p>
                    </div>
                </div>
                <div className="info-item">
                    <div className="info-icon">
                        <i className='bx bx-phone'></i>
                    </div>
                    <div>
                        <h3>Call Us</h3>
                        <p>+91 98765 43210</p>
                    </div>
                </div>
                <div className="info-item">
                    <div className="info-icon">
                        <i className='bx bx-time-five'></i>
                    </div>
                    <div>
                        <h3>Working Hours</h3>
                        <p>Mon - Sat | 9:00 AM - 6:00 PM</p>
                    </div>
                </div>
                <div className="contact-decoration"></div>
            </div>
            {/* =========================
                 CONTACT FORM
            ========================== */}

            <div className="contact-form">
                <div className="form-heading">
                    <h2>Send Us a Message</h2>
                    <p>
                        Fill in the details below and we'll get back to you.
                    </p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="input-row">
                        <div className="input-group">
                            <label htmlFor="name">
                                Full Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                required  />

                        </div>
                        <div className="input-group">
                            <label htmlFor="email">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required  />

                        </div>
                    </div>
                    <div className="input-row">
                        <div className="input-group">
                            <label htmlFor="phone">
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                                required  />

                        </div>
                        <div className="input-group">
                            <label htmlFor="subject">
                                Subject
                            </label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="What brings you here?"
                                required  />

                        </div>
                    </div>
                    <div className="input-group">
                        <label htmlFor="message">
                            Your Message
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows="6"
                            placeholder="Write your message here..."
                            required></textarea>
                    </div>
                    <button
                        type="submit"
                        className="submit-btn">
                        <span>Send Message</span>
                        <i className='bx bx-send'></i>
                    </button>
                </form>
            </div>
        </div>
    </section>
    {/* =========================
         FOOTER
    ========================== */}
      <Footer />
    </>
  );
};
export default Contact;
