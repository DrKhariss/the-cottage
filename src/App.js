import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import FAQComponent from './faq';
import Testimonials from './Testimonials';
import './index.css';

// Icons
import { GiHamburgerMenu, GiSittingDog, GiMartini } from "react-icons/gi";
import { MdNavigateNext, MdOutlineLocationOn } from "react-icons/md";
import { FaWifi, FaCar, FaCcMastercard, FaFacebook, FaInstagram, FaGifts } from "react-icons/fa";
import { FaLocationDot, FaPeopleGroup } from "react-icons/fa6";
import { IoBedSharp } from "react-icons/io5";
import { TbBrandAirbnb } from "react-icons/tb";
import { LuLaptopMinimalCheck } from "react-icons/lu";
import { BsTelephone } from "react-icons/bs";
import { CiMail } from "react-icons/ci";

function App() {
  const [showNav, setShowNav] = useState(false);
  const [color, setColor] = useState(false);

  useEffect(() => {
    const changeColor = () => setColor(window.scrollY >= 80);
    window.addEventListener('scroll', changeColor);
    return () => window.removeEventListener('scroll', changeColor);
  }, []);

  return (
    <>
      {/* Header */}
      <div className='header'>
        <nav className={color ? 'nav nav-bg' : 'nav'}>
          <GiHamburgerMenu onClick={() => setShowNav(!showNav)} />
          <div className="headtext">
            <h4>THE COTTAGE</h4>
            <h6>ACCOMMODATION</h6>
          </div>
          <button className='button'>BOOK NOW</button>
          {showNav && <Navbar />}
        </nav>

        <div className='headertext'>
          <h2>Best price guaranteed</h2>
          <h4>Luxury at the Beach</h4>
        </div>
      </div>

      {/* Content 1 - Intro */}
      <section className='content-1'>
        <div className='heading'>
          <h1>Downderry Seaside Cottage</h1>
          <hr />
        </div>
        <div className='paragraph'>
          <p>Welcome to ‘The Cottage Downderry,’ a charming seaside cottage in Cornwall.</p>
          <p>
            There is nothing dreamier than waking up and smelling the sea. Relax in the heart of the village & immerse yourself in Cornish life.
            Enjoy country living with sea views. 2 mins from the pub and beach. Panoramic coastal walks in every direction.
          </p>
          <p>
            Just a two-minute stroll to the beach and close to Cornwall’s top attractions. Fully equipped and immaculately clean.
          </p>
          <p>
            Ideal for couples, families, or business travelers—your relaxing home-from-home.
          </p>
          <p>
            Enjoy the privacy of your own seaside break with the reassurance that we’re nearby if needed.
          </p>
        </div>
        <div className='foottext'>
          <h2>Kerry Lake</h2>
        </div>
      </section>

      {/* Content 2 - Property */}
      <section className='content-2'>
        <div>
          <h6>HOME FROM HOME</h6>
          <h4>Our Property</h4>
        </div>
        <div className='content-2-1'>
          <div className='pic'></div>
          <div className='content-2-text'>
            <h2>Best Holiday Cottage with Sea Views</h2>
            <p>This large cottage is the perfect place to relax and unwind in Cornish life.</p>
            <a href='more'>More<MdNavigateNext /></a>
          </div>
        </div>
      </section>

      {/* Content 3 - Highlights */}
      <section className='content-3'>
        <div>
          <h6>HOME FROM HOME</h6>
          <h4>Property Highlights</h4>
        </div>
        <div className='icons'>
          {[ 
            { Icon: IoBedSharp, label: '3 BEDROOMS' },
            { Icon: FaPeopleGroup, label: '6 GUESTS' },
            { Icon: FaLocationDot, label: 'GREAT LOCATION' },
            { Icon: FaCar, label: 'FREE PARKING\nINCL GARAGE' },
            { Icon: GiSittingDog, label: 'DOGS WELCOME' },
            { Icon: FaWifi, label: 'FREE WIFI' },
          ].map(({ Icon, label }, i) => (
            <div className='icon-content' key={i}>
              <Icon />
              <h2>{label}</h2>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className='content-3'>
        <div>
          <h6>SERVICES</h6>
          <h4>What We Offer</h4>
        </div>
        <div className='card'>
          {[
            { className: 'pic1', title: 'Fully Equipped Home', desc: 'Furnished with all comforts including kitchen, linens, towels, TV, and free WiFi.' },
            { className: 'pic2', title: 'Book & Save', desc: 'No surcharges for WiFi, towels or linen. Book direct for best rates.' },
            { className: 'pic3', title: 'Relaxation', desc: 'Quiet escape in Downderry. Sea view. 3-minute walk to the beach.' }
          ].map(({ className, title, desc }, i) => (
            <div className='card-content' key={i}>
              <div className={className}></div>
              <div className='card-text'>
                <h2>{title}</h2>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className='save'>
        <div className='save-1'>
          <p>TO RECEIVE NEWS ABOUT OUR OFFERS & DISCOUNTS</p>
          <h2>Sign up to our VIP List</h2>
        </div>
      </section>

      {/* Testimonials */}
      <section className='content-3'>
        <div>
          <h6>REAL RECENT REVIEW</h6>
          <h4>Hear From Our Happy Guests</h4>
        </div>
      </section>
      <div className='testimonial-1'>
        <div className='companies'>
          <button><h6>All Reviews</h6><p>4.9</p></button>
          <button><TbBrandAirbnb /><h6>Airbnb</h6><p>4.9</p></button>
          <button><h6>Vrbo</h6><p>5.0</p></button>
          <button><h6>Tripadvisor</h6></button>
        </div>
      </div>
      <div className='testimonial-2'>
        <div className='overall'>
          <div className='stars'>
            {'★★★★★'.split('').map((star, i) => <span key={i} className='star'>{star}</span>)}
          </div>
          <div>
          <h1>Overall Rating - 4.9</h1>
          </div>
        </div>
      </div>
      <Testimonials />

      {/* Booking Direct */}
      <section className='content-3'>
        <div>
          <h6>BOOK DIRECT</h6>
          <h4>Benefits Of Booking Direct</h4>
        </div>
        <div className='icons'>
          {[
            { Icon: FaCcMastercard, label: 'BEST RATES' },
            { Icon: GiMartini, label: 'WELCOME DRINK' },
            { Icon: FaGifts, label: 'WELCOME HAMPER' },
            { Icon: LuLaptopMinimalCheck, label: 'CONTACTLESS CHECK IN' },
          ].map(({ Icon, label }, i) => (
            <div className='icon-content' key={i}>
              <Icon />
              <h2>{label}</h2>
            </div>
          ))}
        </div>
      </section>

      <section className='book'>
        <div className='save-1'>
          <p>BOOK DIRECT</p>
          <h2>Ready To Book?</h2>
          <button>BOOK NOW</button>
        </div>
      </section>

      {/* FAQ */}
      <section className='content-3'>
        <div>
          <h6>FAQ</h6>
          <h4>Frequently Asked Questions</h4>
        </div>
      </section>
      <FAQComponent />

      {/* Footer */}
      <footer className='ending'>
        <div className='content-3'>
          <h4>The Cottage Downderry</h4>
          <h6>LUXURY AT THE BEACH</h6>
        </div>
        <div className='ending-2'>
          <p><MdOutlineLocationOn /> Lagos, Nigeria</p>
          <p><BsTelephone /> (+234) 811 081 7599</p>
          <p><CiMail /> chukwuebukankemena@gmail.com</p>
        </div>
        <div className='foot'>
          <FaFacebook />
          <FaInstagram />
        </div>
        <div className='footer'>
          <p>© 2021 The Cottage Downderry. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;