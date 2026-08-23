import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const Home = () => {
  const [email, setEmail] = useState('');
  const videoRef = useRef(null);

  useEffect(() => {
    // Attempt to play the video once the component mounts
    if (videoRef.current) {
        // We set muted to true directly on the DOM element as well to ensure autoplay works on some strict browsers (like Safari iOS)
        videoRef.current.defaultMuted = true;
        videoRef.current.muted = true;
        videoRef.current.play().catch(error => {
            console.error("Video autoplay failed:", error);
        });
    }
  }, []);

  const handleSubscribe = (e) => {
      e.preventDefault();
      alert('Subscribed with email: ' + email);
      setEmail('');
  };

  return (
    <>
      <Navbar />
      {/* Background Video & Header */}

    <div className="banner">
        <video 
            ref={videoRef} 
            src="/assets/files/bgvid.mp4" 
            type="video/mp4" 
            autoPlay={true} 
            muted={true} 
            loop={true} 
            playsInline={true}
        ></video>
        {/* Header */}
        

        <div className="content" id="home">
            <div className="title">
                <h1>ODYSE</h1>
                <p>See the World for Less! Explore Amazing Destinations with Our Budget-Friendly Packages.  </p>
                <div className="wrapper" style={{"marginTop":"24px"}}>
                    <form action="#">
                        <div className="h5 font-weight-bold text-center mb-3" >Search your Destination</div>
                        <div className="destination">
                            <label htmlFor="city" >Enter your destination</label>
                          </div>
                        <div className="form-group ">
                            <input type="text" className="form-control" placeholder="Enter Your Name"  />
                        </div>
                        <div className="destination">
                            <label htmlFor="city" >Enter your date</label>
                        </div>
                        <div className="form-group">
                            <input autocomplete="off" type="date" className="form-control" placeholder="Select your date"  />
                        </div>
                        <div className="form-group">
                            <div className="lable_total flex">
                                  <label className="destination"  htmlFor="price">Max Price : <span id="result">2500</span>
                                </label>
                            </div>
                            <input id="mySlider" type="range" min="0" max="10000" value="2500"  style={{"width":"215px"}}  />
                            
                        </div>
                    </form>
                </div>
                <Link to="/booking" className="button">
                    <span className="material-symbols-outlined">
                        how_to_reg
                    </span>
                </Link>
            </div>
        </div>
    </div>
    {/* Services */}

    <section className="container">
        <div className="text">
            <h2>We have the best services available for you!</h2>
        </div>
        <div className="rowitems">
            <div className="container-box">
                <div className="container-image">
                    <img src="./assets/files/1a.jpg" alt="Flight Services"  />
                </div>
                <h4>Flight Services</h4>
                <p>Arrival and Departure</p>
            </div>
            <div className="container-box">
                <div className="container-image">
                    <img src="./assets/files/2a.jpg" alt="Food Services"  />
                </div>
                <h4>Food Services</h4>
                <p>Catering</p>
            </div>
            <div className="container-box">
                <div className="container-image">
                    <img src="./assets/files/3a.jpg" alt="Travel Services"  />
                </div>
                <h4>Travel Services</h4>
                <p>Pick-up/drop</p>
            </div>
            <div className="container-box">
                <div className="container-image">
                    <img src="./assets/files/4a.jpg" alt="Hotel Services"  />
                </div>
                <h4>Hotel Services</h4>
                <p>Check-in/out</p>
            </div>
        </div>
    </section>
    {/* Packages */}

    <section className="package" id="package">
        <div className="package-title">
            <h2>Packages</h2>
        </div>
        <div className="package-content">
            <div className="text-block">
                <h3>Best Selling Destinations</h3>
            </div>
            <Link to="/package#2700">
                <div className="box">
                    <div className="image">
                        <img src="./assets/files/p1.jpg" alt=""  />
                        <h3>Starting at Rs.2,700 </h3>
                    </div>
                </div>
            </Link>
            <Link to="/package#4999">
                <div className="box">
                    <div className="image">
                        <img src="./assets/files/p2.jpg" alt=""  />
                        <h3>Starting at Rs.4,999</h3>
                    </div>
                </div>
            </Link>
            <Link to="/package#9999">
                <div className="box">
                    <div className="image">
                        <img src="./assets/files/p3.jpg" alt=""  />
                        <h3>Starting at Rs.9,999</h3>
                    </div>
                </div>
            </Link>
            <Link to="/package#30000">
                <div className="box">
                    <div className="image">
                        <img src="./assets/files/p4.jpg" alt=""  />
                        <h3>Starting at Rs.30,000</h3>
                    </div>
                </div>
            </Link>
            <Link to="/package#37700">
                <div className="box">
                    <div className="image">
                        <img src="./assets/files/pac1.jpeg" alt=""  />
                        <h3>Starting at Rs.37,700/-</h3>
                    </div>
                </div>
            </Link>
            <Link to="/package#47500">
                <div className="box">
                    <div className="image">
                        <img src="./assets/files/pac1.jpg" alt=""  />
                        <h3>Starting at Rs.47,500/-</h3>
                    </div>
                </div>
            </Link>
            <Link to="/package#58500">
                <div className="box">
                    <div className="image">
                        <img src="./assets/files/pac3.jpg" alt=""  />
                        <h3>Starting at Rs.58,500/-</h3>
                    </div>
                </div>
            </Link>
            <Link to="/package#59500">
                <div className="box">
                    <div className="image">
                        <img src="./assets/files/pac7.jpg" alt=""  />
                        <h3>Starting at Rs.59,500/-</h3>
                    </div>
                </div>
            </Link>
            <Link to="/package#59500">
                <div className="box">
                    <div className="image">
                        <img src="./assets/files/l3.jpg" alt=""  />
                        <h3>Starting at Rs.65,500/-</h3>
                    </div>
                </div>
            </Link>
        </div>
    </section>
    <section className="cta-section">
        <style>{`
            .cta-section {
                position: relative;
                width: 90%;
                max-width: 1200px;
                margin: 80px auto;
                border-radius: 30px;
                overflow: hidden;
                box-shadow: 0 20px 50px rgba(0,0,0,0.15);
            }
            .cta-background {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80') center/cover no-repeat;
                z-index: 1;
                transition: transform 10s ease;
            }
            .cta-section:hover .cta-background {
                transform: scale(1.05);
            }
            .cta-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, rgba(21, 116, 116, 0.85) 0%, rgba(27, 154, 170, 0.75) 100%);
                z-index: 2;
            }
            .cta-content {
                position: relative;
                z-index: 3;
                padding: 80px 40px;
                text-align: center;
                color: white;
            }
            .cta-content h2 {
                font-size: 48px;
                font-weight: 800;
                margin-bottom: 20px;
                letter-spacing: -1px;
            }
            .cta-content p {
                font-size: 18px;
                max-width: 600px;
                margin: 0 auto 40px;
                opacity: 0.9;
                line-height: 1.6;
            }
            .cta-button {
                display: inline-block;
                padding: 18px 45px;
                background: white;
                color: #157474;
                font-size: 18px;
                font-weight: 700;
                border-radius: 50px;
                text-decoration: none;
                transition: all 0.3s ease;
                box-shadow: 0 10px 25px rgba(0,0,0,0.15);
            }
            .cta-button:hover {
                transform: translateY(-5px);
                box-shadow: 0 15px 35px rgba(0,0,0,0.25);
                color: #1b9aaa;
            }
            @media (max-width: 768px) {
                .cta-section {
                    margin: 50px auto;
                    width: 95%;
                    border-radius: 20px;
                }
                .cta-content {
                    padding: 60px 25px;
                }
                .cta-content h2 {
                    font-size: 36px;
                }
            }
        `}</style>
        <div className="cta-background"></div>
        <div className="cta-overlay"></div>
        <div className="cta-content">
            <h2>Ready for an Unforgettable Adventure?</h2>
            <p>Discover the world's most breathtaking destinations. Book your dream vacation today and create memories that will last a lifetime.</p>
            <Link to="/booking" className="cta-button">Book Your Trip Now</Link>
        </div>
    </section>
    <section className="package2" id="package">
        <div className="pack5-content">
            <div className="text-block">
                <h3>Bestsellers at EPIC Discounts</h3>
                <p>Grab our top-selling packages at unbelievable prices. Get 50% OFF on top sightseeing's , Free E-Visa
                    & more!!</p>
            </div>
            <div className="box">
                <div className="image">
                    <img src="./assets/files/pack5.1.jpg" alt=""  />
                    <h3>Egypt</h3>
                </div>
            </div>
            <div className="box">
                <div className="image">
                    <img src="./assets/files/pack5.2.jpg" alt=""  />
                    <h3>Vietnam</h3>
                </div>
            </div>
            <div className="box">
                <div className="image">
                    <img src="./assets/files/pac2.3.jpg" alt=""  />
                    <h3>Karala</h3>
                </div>
            </div>
            <div className="box">
                <div className="image">
                    <img src="./assets/files/pac2.4.webp" alt=""  />
                    <h3>Bali</h3>
                </div>
            </div>
        </div>
    </section><br  /><br  />

    <section className="package2" id="package">
        <div className="package2-content">
            <div className="text-block">
                <h3>Jackpot Deals on Top Selling Packages</h3>
                <p>Save extra with our exclusive deals!</p>
            </div>
            <Link to="/package#6000">
                <div className="box">
                    <div className="image">
                        <img src="./assets/files/pac2.1.jpg" alt=""  />
                        <h3> Thailand </h3>
                    </div>
                </div>
            </Link>
            <div className="box">
                <div className="image">
                    <img src="./assets/files/pack2.2.jpg" alt=""  />
                    <h3>Goa</h3>
                </div>
            </div>
            <div className="box">
                <div className="image">
                    <img src="./assets/files/pac2.3.jpg" alt=""  />
                    <h3>Karala</h3>
                </div>
            </div>
            <div className="box">
                <div className="image">
                    <img src="./assets/files/pac2.4.webp" alt=""  />
                    <h3>Bali</h3>
                </div>
            </div>
            <Link to="/package#6000">
                <div className="box">
                    <div className="image">
                        <img src="./assets/files/pac2.5.jpg" alt=""  />
                        <h3>Kashmir</h3>
                    </div>
                </div>
            </Link>
        </div>
        {/* Explore Button */}

        <div style={{"textAlign":"center"}}>
            <button type="button" className="btn btn-primary"> <Link to="/package">Explore More</Link></button>
        </div>
    </section><br  /><hr  /><br  />

    {/* Locations */}

    <section className="locations" id="locations">
        <div className="package-title">
            <h2>Locations</h2>
        </div>
        <div className="location-content">
            <Link to="/locations">
                <div className="col-content">
                    <img src="./assets/files/l1.jpg" alt=""  />
                    <h5>India</h5>
                    <p>Kashmir</p>
                </div>
            </Link>
            <Link to="/locations#istanbul">
                <div className="col-content">
                    <img src="./assets/files/l2.jpg" alt=""  />
                    <h5>Turkey</h5>
                    <p>Istanbul</p>
                </div>
            </Link>
            <Link to="/locations#paris">
                <div className="col-content">
                    <img src="./assets/files/l3.jpg" alt=""  />
                    <h5>France</h5>
                    <p>Paris</p>
                </div>
            </Link>
            <Link to="/locations#bali">
                <div className="col-content">
                    <img src="./assets/files/l4.jpg" alt=""  />
                    <h5>Indonesia</h5>
                    <p>Bali</p>
                </div>
            </Link>
            <Link to="/locations#dubai">
                <div className="col-content">
                    <img src="./assets/files/l5.jpg" alt=""  />
                    <h5>United Arab Emirates</h5>
                    <p>Dubai</p>
                </div>
            </Link>
            <Link to="/locations#geneva">
                <div className="col-content">
                    <img src="./assets/files/l6.jpg" alt=""  />
                    <h5>Switzerland</h5>
                    <p>Geneva</p>
                </div>
            </Link>
            <Link to="/locations#port-blair">
                <div className="col-content">
                    <img src="./assets/files/l7.jpg" alt=""  />
                    <h5>Andaman & Nicobar</h5>
                    <p>Port Blair</p>
                </div>
            </Link>
        </div>
    </section><br  /><hr  />

    {/* FAQ;s */}

    <section className="destinations-section">
        <div className="destination-title">
            <span className="dest-small-title">EXPLORE INDIA</span>
            <h2>Best Destinations <span>to Visit in India</span></h2>
        </div>
        <div className="dest-container">
            <style>{`
                .destinations-section {
                    padding: 80px 7%;
                    background: linear-gradient(135deg, #f7fbfc 0%, #eef8fa 50%, #ffffff 100%);
                }
                
                .destination-title {
                    text-align: center;
                    margin-bottom: 50px;
                }
                
                .dest-small-title {
                    display: inline-block;
                    padding: 7px 18px;
                    margin-bottom: 12px;
                    border-radius: 30px;
                    background: rgba(21, 116, 116, 0.10);
                    color: #157474;
                    font-size: 13px;
                    font-weight: 700;
                    letter-spacing: 2px;
                }
                
                .destination-title h2 {
                    font-size: 42px;
                    color: #191919;
                    font-weight: 700;
                }
                
                .destination-title h2 span {
                    color: #157474;
                }
                
                .dest-container {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
                    gap: 30px;
                    max-width: 1200px;
                    margin: 0 auto;
                }
                
                .dest-card {
                    background: white;
                    border-radius: 20px;
                    padding: 35px 30px;
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.06);
                    transition: all 0.4s ease;
                    border: 1px solid rgba(0,0,0,0.03);
                    position: relative;
                    overflow: hidden;
                }
                
                .dest-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 5px;
                    background: linear-gradient(135deg, #157474, #1b9aaa);
                    opacity: 0;
                    transition: opacity 0.4s ease;
                }
                
                .dest-card:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 25px 45px rgba(21, 116, 116, 0.15);
                }
                
                .dest-card:hover::before {
                    opacity: 1;
                }
                
                .dest-card h3 {
                    font-size: 24px;
                    color: #191919;
                    margin-bottom: 15px;
                    font-weight: 700;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                
                .dest-card p.dest-desc {
                    color: #666;
                    font-size: 14px;
                    line-height: 1.7;
                    margin-bottom: 25px;
                }
                
                .dest-info-group {
                    margin-bottom: 15px;
                }
                
                .dest-info-group h4 {
                    font-size: 14px;
                    color: #157474;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-bottom: 8px;
                }
                
                .dest-info-group p, .dest-info-group ul {
                    color: #555;
                    font-size: 13.5px;
                    margin-left: 24px;
                }
                
                .dest-info-group ul {
                    list-style-type: none;
                    padding: 0;
                }
                
                .dest-info-group ul li {
                    margin-bottom: 5px;
                    position: relative;
                }
                
                .dest-info-group ul li::before {
                    content: '•';
                    color: #157474;
                    position: absolute;
                    left: -12px;
                    font-weight: bold;
                }
            `}</style>
            <div className="dest-card">
                <h3>Goa</h3>
                <p className="dest-desc">The unofficial party place of India, Goa is more than that. It has a great legacy, history and culture that are yet to be explored. But if beaches are what you are looking for, then the state has that too.</p>
                <div className="dest-info-group">
                    <h4><i className='bx bx-calendar'></i> Best time to visit</h4>
                    <p>November to February</p>
                </div>
                <div className="dest-info-group">
                    <h4><i className='bx bx-map-pin'></i> Best places to visit</h4>
                    <ul>
                        <li>Calangute</li>
                        <li>Baga & Anjuna</li>
                        <li>Miramar & Palolem</li>
                        <li>Panjim</li>
                    </ul>
                </div>
            </div>
            <div className="dest-card">
                <h3>Kerala</h3>
                <p className="dest-desc">God's own country, Kerala has been a popular tourist destination in India. You can explore it all with India tours to this marvellous destination. Discover scenic seaside destinations and hill stations.</p>
                <div className="dest-info-group">
                    <h4><i className='bx bx-calendar'></i> Best time to visit</h4>
                    <p>September to March</p>
                </div>
                <div className="dest-info-group">
                    <h4><i className='bx bx-map-pin'></i> Best places to visit</h4>
                    <ul>
                        <li>Sree Padmanabhaswamy Temple</li>
                        <li>Francis CSI Church</li>
                        <li>Paradesi Synagogue</li>
                        <li>Eravikulam National Park</li>
                        <li>Athirappilly Waterfalls</li>
                    </ul>
                </div>
            </div>
            <div className="dest-card">
                <h3>Kashmir</h3>
                <p className="dest-desc">For decades, the Kashmir valley has attracted tourists from all over the world. Discover lush green valleys, snow-covered peaks and gorgeous wildlife. Don't forget to buy world-famous Kashmiri shawls.</p>
                <div className="dest-info-group">
                    <h4><i className='bx bx-calendar'></i> Best time to visit</h4>
                    <p>March to August</p>
                </div>
                <div className="dest-info-group">
                    <h4><i className='bx bx-map-pin'></i> Best places to visit</h4>
                    <ul>
                        <li>Gulmarg & Sonamarg</li>
                        <li>Srinagar</li>
                        <li>Dal Lake</li>
                        <li>Indira Gandhi Tulip Garden</li>
                    </ul>
                </div>
            </div>
            <div className="dest-card">
                <h3>Sikkim</h3>
                <p className="dest-desc">If you are looking for an Indian destination that is fit for a world tour package, then look no further than Sikkim. It is home to the country's highest peak, Kanchenjunga, and beautiful mountain landscapes.</p>
                <div className="dest-info-group">
                    <h4><i className='bx bx-calendar'></i> Best time to visit</h4>
                    <p>March to May</p>
                </div>
                <div className="dest-info-group">
                    <h4><i className='bx bx-map-pin'></i> Best places to visit</h4>
                    <ul>
                        <li>Gangtok</li>
                        <li>Nathu La Pass</li>
                        <li>Tsomgo Lake</li>
                        <li>Rumtek Monastery</li>
                    </ul>
                </div>
            </div>
            <div className="dest-card">
                <h3>Shimla</h3>
                <p className="dest-desc">Shimla, the Queen of the Hills, is the stuff that dreamy India tours are made of! Shimla is a great destination with its pristine landscape, mountains, greenery, romantic weather, and delightful cafes.</p>
                <div className="dest-info-group">
                    <h4><i className='bx bx-calendar'></i> Best time to visit</h4>
                    <p>May to June & Dec to Jan</p>
                </div>
                <div className="dest-info-group">
                    <h4><i className='bx bx-map-pin'></i> Best places to visit</h4>
                    <ul>
                        <li>The Ridge</li>
                        <li>Green Valley</li>
                        <li>Mall Road</li>
                        <li>Jakhoo Hill</li>
                    </ul>
                </div>
            </div>
            <div className="dest-card">
                <h3>Uttarakhand</h3>
                <p className="dest-desc">The state is blessed with unmatched natural beauty. It offers the right mix of spirituality, trekking, adventure, beautiful mountain landscapes and welcoming locals. A perfect getaway.</p>
                <div className="dest-info-group">
                    <h4><i className='bx bx-calendar'></i> Best time to visit</h4>
                    <p>March to April & Sept to Oct</p>
                </div>
                <div className="dest-info-group">
                    <h4><i className='bx bx-map-pin'></i> Best places to visit</h4>
                    <ul>
                        <li>Dehradun</li>
                        <li>Mussoorie</li>
                        <li>Nainital & Auli</li>
                        <li>Rishikesh</li>
                    </ul>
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
            <div> <br  />
                <h1 className="faqh1">FAQs - Frequently Asked Questions</h1>
            </div>
            <div><br  />
            <h3> What kind of destinations can I choose for travelling?</h3> <br  />
            <p> You can choose any destination for travel as per your mood. For an action-packed holiday, you can choose
                wildlife, trekking and other adventurous destinations. For a romantic holiday with your special someone,
                you can choose from a range of couple-friendly destinations. You can also choose the kind of holiday you
                want based on the destination you like—whether hills, mountains, beaches, heritage or pilgrimage sites.
            </p><br  />
            <hr  />

            <br  />
            <h3> Can I opt for a budget-friendly holiday?</h3><br  />
            <p>
                Yes, you can. All you have to do is set an approximate expenditure amount in your mind before starting
                exploring the ideas here. You can search for a suitable destination for your travel in any range from
                Rs. 10,000 to Rs. 50,000. It is advisable to make all the bookings in advance in order to avoid change
                in prices.</p><br  />
            <hr  />

            <br  />
            <h3> Which time of the year is best suited for booking a holiday?</h3><br  />
            <p>x
                Holidays can be booked throughout the year. You only need to select the month in which you are planning
                to travel. Our curated list of ideas is designed in such a way that you will be able to see only those
                destinations which are most suitable for that particular month of the year. If you select a combination
                of filters defining your month, budget and purpose of travel, you will get the appropriate destination
                name and other details.</p><br  />
            <hr  />

            <br  />
            <h3>What all will I get in a holiday idea?</h3>
            <p>Once you choose a destination, it will give you complete details of all the unique things about that
                place that must not be missed, including most visited local sites, best places to stay and all the
                memorable experiences that you can indulge in. You will be given multiple options of hotels, resorts and
                guest houses to choose from depending on your budget. </p> <br  />
            <hr  />
            </div>
        </div>
    </section>
    {/* Newsletter */}

    <section className="newsletter">
        <div className="newstext">
            <h2>Newsletter</h2>
            <p>Subscribe to get offers and latest<br  />updates every week!</p>
        </div>
        <div className="send">
            <form onSubmit={handleSubscribe}>
                <input type="email" name="emailid" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-mail" required  />
                <input type="submit" value="Subscribe"  />
            </form>
        </div>
    </section>
    {/* Footer */}
      <Footer />
    </>
  );
};
export default Home;
