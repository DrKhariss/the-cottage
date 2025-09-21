import { IoCloseSharp } from "react-icons/io5";
import { useState, useEffect, useRef } from "react";
import { FaFacebook, FaInstagram } from "react-icons/fa";

// Custom hook to handle clicks outside a DOM node
const useClickOutside = (handler) => {
  const domNodeRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (domNodeRef.current && !domNodeRef.current.contains(event.target)) {
        handler();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handler]);

  return domNodeRef;
};

const NavHeader = ({ onClose }) => (
  <div className="titletext">
    <div>
      <h4>THE COTTAGE</h4>
      <h6>ACCOMMODATION</h6>
    </div>
    <IoCloseSharp aria-label="Close navigation" onClick={onClose} />
  </div>
);

const NavLinks = () => (
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/">The Cottage</a></li>
    <li><a href="/">Availability and Pricing</a></li>
    <li><a href="/">Nearby</a></li>
    <li><a href="/">About Us</a></li>
    <li><a href="/">Contact Us</a></li>
  </ul>
);

const NavFooter = () => (
  <div className="foot">
    <div>
      <FaFacebook />
      <FaInstagram />
    </div>
    <button>BOOK NOW</button>
  </div>
);

const Navbar = () => {
  const [showNav, setShowNav] = useState(true);
  const domNodeRef = useClickOutside(() => setShowNav(false));

  if (!showNav) return null;

  return (
    <div ref={domNodeRef} className="sidenav">
      <NavHeader onClose={() => setShowNav(false)} />
      <NavLinks />
      <NavFooter />
    </div>
  );
};

export default Navbar;

