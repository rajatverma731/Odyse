import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { getPackages } from '../services/api';

const Package = () => {
    const [dbPackages, setDbPackages] = useState([]);

    useEffect(() => {
        const fetchPackages = async () => {
            try {
                const res = await getPackages();
                if (res.data && res.data.data) {
                    setDbPackages(res.data.data);
                }
            } catch (err) {
                console.error('Error fetching packages:', err);
            }
        };
        fetchPackages();
    }, []);

    return (
        <>
            <Navbar />
            
            <style>{`
                .package-main-section {
                    padding-top: 120px; 
                }
                .db-package-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 30px;
                    padding: 0 5%;
                    margin-bottom: 50px;
                }
                .db-package-card {
                    background: white;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                    transition: transform 0.3s ease;
                }
                .db-package-card:hover {
                    transform: translateY(-5px);
                }
                .db-package-card img {
                    width: 100%;
                    height: 220px;
                    object-fit: cover;
                }
                .db-package-info {
                    padding: 20px;
                }
                .db-package-info h2 {
                    font-size: 20px;
                    color: #191919;
                    margin-bottom: 8px;
                }
                .db-package-info .dest-dur {
                    font-size: 13px;
                    color: #666;
                    margin-bottom: 12px;
                    display: flex;
                    justify-content: space-between;
                }
                .db-package-info p.desc {
                    font-size: 14px;
                    color: #555;
                    line-height: 1.5;
                    margin-bottom: 15px;
                }
                .db-package-info .price-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-top: 1px solid #eee;
                    padding-top: 15px;
                }
                .db-package-info .price {
                    font-size: 18px;
                    font-weight: 700;
                    color: #157474;
                }
                .btn-book {
                    background: #157474;
                    color: white;
                    padding: 8px 16px;
                    border-radius: 6px;
                    text-decoration: none;
                    font-size: 14px;
                    font-weight: 600;
                }
            `}</style>
            
            <section className="package-main-section">
                <div className="package-heading" id="6000">
                    <h1>Top Stays In & Around for a Weekend Getaway</h1>
                    <p>Need a break from the daily drill? It is time to switch off and escape to these beautiful properties
                        located near the city. Here's a list especially curated for you. Just pick your favourite!
                    </p>
                </div><br />
            </section>

            {/* DYNAMIC PACKAGES FROM BACKEND */}
            {dbPackages.length > 0 && (
                <section>
                    <div className="pack3-content" style={{ marginTop: '0', display: 'block' }}>
                        <div className="text-block1" style={{ marginLeft: '5%', marginBottom: '30px' }}>
                            <h3>Available Packages (Live from Database)</h3>
                            <p>Explore these freshly added packages created by our admins.</p>
                        </div>
                        <div className="db-package-grid">
                            {dbPackages.map(pkg => (
                                <div className="db-package-card" key={pkg._id}>
                                    <img src={pkg.image.startsWith('http') ? pkg.image : `/assets/files/${pkg.image}`} alt={pkg.name} onError={(e) => { e.target.src = '/assets/files/pac2.1.jpg' }} />
                                    <div className="db-package-info">
                                        <h2>{pkg.name}</h2>
                                        <div className="dest-dur">
                                            <span><i className='bx bx-map'></i> {pkg.destination}</span>
                                            <span><i className='bx bx-time'></i> {pkg.duration}</span>
                                        </div>
                                        <p className="desc">{pkg.description.length > 80 ? pkg.description.substring(0, 80) + '...' : pkg.description}</p>
                                        <div className="price-row">
                                            <span className="price">Rs. {pkg.price}</span>
                                            <Link to="/booking" className="btn-book">Book Now</Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="package3" id="package">
                <div className="pack3-content">
                    <div className="text-block1">
                        <h3>Flash deal is Live</h3>
                        <p>Get extra discount on best sellers. Code: FLASHDEAL</p>
                    </div>
                    <Link to="/package#6000">
                        <div className="box">
                            <div className="image-pac">
                                <img src="/assets/files/pac2.1.jpg" alt="" />
                                <h3>Starting at Rs.6,700 </h3>
                            </div>
                        </div>
                    </Link>
                    <div className="box">
                        <div className="image-pac">
                            <img src="/assets/files/pack2.2.jpg" alt="" />
                            <h3>Starting at Rs.4,999</h3>
                        </div>
                    </div>
                    <div className="box">
                        <div className="image-pac">
                            <img src="/assets/files/pac2.3.jpg" alt="" />
                            <h3>Starting at Rs.9,999</h3>
                        </div>
                    </div>
                    <div className="box">
                        <div className="image-pac">
                            <img src="/assets/files/pac2.4.webp" alt="" />
                            <h3>Starting at Rs.39,000</h3>
                        </div>
                    </div>
                    <Link to="/package#6000">
                        <div className="box">
                            <div className="image-pac">
                                <img src="/assets/files/pac2.5.jpg" alt="" />
                                <h3>Starting at Rs.3,700/-</h3>
                            </div>
                        </div>
                    </Link>
                </div>
            </section>
            
            <section className="package3">
                <div className="pack4-content">
                    <div className="text-block1">
                        <h3>Explore the Unexplored</h3>
                    </div>
                    <div className="box">
                        <div className="image-pac">
                            <img src="/assets/files/package3.1.jpg" alt="" />
                            <h4>Starting at Rs.1,06,999</h4>
                        </div>
                    </div>
                    <div className="box">
                        <div className="image-pac">
                            <img src="/assets/files/package 3.2.jpg" alt="" />
                            <h4>Starting at Rs.1,39,000</h4>
                        </div>
                    </div>
                    <div className="box">
                        <div className="image-pac">
                            <img src="/assets/files/package3.3.jpg" alt="" />
                            <h4>Starting at Rs.1,30,700/-</h4>
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="package3">
                <div className="pack3-content">
                    <div className="text-block1">
                        <h3>International Destinations!</h3>
                        <p>Grab Best deals on international destinations!</p>
                    </div>
                    <div className="box">
                        <div className="image-pac">
                            <img src="/assets/files/pac6.jpg" alt="" />
                            <h3>Starting at Rs.54,999</h3>
                        </div>
                    </div>
                    <div className="box">
                        <div className="image-pac">
                            <img src="/assets/files/pac7.jpg" alt="" />
                            <h3>Starting at Rs.89,999</h3>
                        </div>
                    </div>
                    <div className="box">
                        <div className="image-pac">
                            <img src="/assets/files/pac8.jpg" alt="" />
                            <h3>Starting at Rs.45,000</h3>
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="faq">
                <div className="container2">
                    <style>{`
                        .container2 {
                            position: relative;
                            grid-template-columns: auto auto auto;
                            gap: 5%;
                            padding: 35px;
                            margin-top: 50px;
                            margin-left: 35px;
                            margin-right: 34px;
                            border-radius: 10px;
                            font-size: 12px;
                            color: black;
                            background-color: white;
                            box-shadow: 5px 5px 10px #3b3737;
                        }
                    `}</style>
                    <div> <br />
                        <h1 className="faqh1">FAQs - Frequently Asked Questions</h1>
                    </div>
                    <div><br />
                        <h3> What kind of destinations can I choose for travelling?</h3> <br />
                        <p> You can choose any destination for travel as per your mood. For an action-packed holiday, you can choose
                            wildlife, trekking and other adventurous destinations. For a romantic holiday with your special someone,
                            you can choose from a range of couple-friendly destinations. You can also choose the kind of holiday you
                            want based on the destination you like—whether hills, mountains, beaches, heritage or pilgrimage sites.
                        </p><br />
                        <hr />
                        <br />
                        <h3> Can I opt for a budget-friendly holiday?</h3><br />
                        <p>
                            Yes, you can. All you have to do is set an approximate expenditure amount in your mind before starting
                            exploring the ideas here. You can search for a suitable destination for your travel in any range from
                            Rs. 10,000 to Rs. 50,000. It is advisable to make all the bookings in advance in order to avoid change
                            in prices.</p><br />
                        <hr />
                        <br />
                        <h3> Which time of the year is best suited for booking a holiday?</h3><br />
                        <p>
                            Holidays can be booked throughout the year. You only need to select the month in which you are planning
                            to travel. Our curated list of ideas is designed in such a way that you will be able to see only those
                            destinations which are most suitable for that particular month of the year. If you select a combination
                            of filters defining your month, budget and purpose of travel, you will get the appropriate destination
                            name and other details.</p><br />
                        <hr />
                        <br />
                        <h3>What all will I get in a holiday idea?</h3>
                        <p>Once you choose a destination, it will give you complete details of all the unique things about that
                            place that must not be missed, including most visited local sites, best places to stay and all the
                            memorable experiences that you can indulge in. You will be given multiple options of hotels, resorts and
                            guest houses to choose from depending on your budget. </p> <br />
                        <hr />
                    </div>
                </div>
            </section>
            
            {/* Footer */}
            <Footer />
        </>
    );
};
export default Package;
