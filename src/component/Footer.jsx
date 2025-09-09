import "./Footer.css";
import { FaInstagram, FaFacebook, FaTwitter, FaWhatsapp } from "react-icons/fa";


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left Section */}
        <div className="footer-left">
          <h2>LERVIN</h2>
          <p>Your one-stop shop for premium products.</p>
          <p>© 2025 MyStore. All rights reserved.</p>
        </div>

        {/* Middle Section */}
        <div className="footer-middle">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/Home">Home</a></li>
            <li><a href="/Products">Products</a></li>
            <li><a href="/About">About Us</a></li>
            <li><a href="/Contact">Contact</a></li>
          </ul>
        </div>

        {/* Right Section (Social Media) */}
        <div className="footer-right">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebook /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"><FaTwitter /></a>
            <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
          </div>
          <p>Email: support@mystore.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
