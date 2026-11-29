import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.scss";
import {
  FaHome,
  FaTaxi,
  FaPrayingHands,
  FaPlaceOfWorship,FaWhatsapp, FaPhoneAlt ,FaHotel, FaInstagram 
} from "react-icons/fa";
import logo2 from "../../assets/images/logo2.png";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <>
      <nav className="navbar">
        <div className="navbar-content">

          <div
            className="nav-logo"
            onClick={() => navigate("/")}
          >
            <img src={logo2} alt="Logo 2" />
          </div>

          <div className= "nav-menu">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/cabs">Cabs</NavLink>
            <NavLink to="/pooja">Pooja</NavLink>
            <a
              href="https://ghumnafirna.com/hotels"
              target="_blank"
              rel="noopener noreferrer"
            >
              Hotels
            </a>
            <NavLink to="/darshan">Darshan</NavLink>
            <NavLink to="/about">About Us</NavLink>
          </div>

          <div className="nav-contact">

            <a
              href="https://wa.me/917804025072"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-whatsapp"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>

            <a
              href="tel:+917804025072"
              className="nav-call"
              aria-label="Call"
            >
              <FaPhoneAlt />
            </a>

            <a
              href="https://www.instagram.com/ujjaintirthyatra/"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-insta"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

          </div>
          
        </div>
      </nav>

      <div className="mobile-bottom-nav">
        <NavLink to="/">
          <FaHome />
          <span>Home</span>
        </NavLink>

        <NavLink to="/cabs">
          <FaTaxi />
          <span>Cabs</span>
        </NavLink>

        <NavLink to="/pooja">
          <FaPrayingHands />
          <span>Pooja</span>
        </NavLink>

        <NavLink to="/darshan">
          <FaPlaceOfWorship />
          <span>Darshan</span>
        </NavLink>

        <a
          href="https://ghumnafirna.com/hotels"
          rel="noopener noreferrer"
        >
          <FaHotel />
          <span>Hotels</span>
        </a>
      </div>
    </>
  );
};

export default Navbar;