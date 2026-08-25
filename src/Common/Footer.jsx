import React from 'react';
import '../Styles/Footer.css';

function Footer() {
  return (
    <footer className="bloodlink-footer">
      <div className="row g-0 footer-row">
        <div className="footer-item">
          <div className="footer-column">
            <h3>Save Life</h3>
            <ul className="footer-links">
              <li><a href="#">Request Blood</a></li>
              <li><a href="#">Donate Blood</a></li>
              <li><a href="#">Find Blood Bank</a></li>
              <li><a href="#">Find Hospital</a></li>
              <li><a href="#">Find Blood Camp</a></li>
              <li><a href="#">Find Labs</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-item">
          <div className="footer-column">
            <h3>Register</h3>
            <ul className="footer-links">
              <li><a href="#">Donor Signup</a></li>
              <li><a href="#">Blood Bank Sign Up</a></li>
              <li><a href="#">Hospital Sign Up</a></li>
              <li><a href="#">Lab Sign Up</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-item">
          <div className="footer-column">
            <h3>Company</h3>
            <ul className="footer-links">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-item">
          <div className="footer-column">
            <img src="/Images/logo.png" alt="BloodLink Logo" />
            <p>Blood Links is a platform that helps to streamline blood donation and blood request which puts the power to save a life in the palm of your hand.</p>
            <div className="footer-social ">
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="#" aria-label="Dribbble"><i className="fab fa-dribbble"></i></a>
              <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright 2026.</p>
      </div>
    </footer>
  );
}

export default Footer;