import "./Footer.css";
import image_6 from "../assets/image_6.png";

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-logo-placeholder">
            <img src={image_6} alt="Footer Logo" className="image" />
          </div>
          <div className="footer-brand-copy">
            <p className="footer-contact-item">
              <span className="footer-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                  <path d="M4 4h16v16H4V4Z" fill="none" />
                  <path d="M4 6.5 12 12.5 20 6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              nxtgen@gmail.com
            </p>
            <p className="footer-contact-item">
              <span className="footer-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                  <path d="M12 21s7-4.5 7-10a7 7 0 1 0-14 0c0 5.5 7 10 7 10Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" fill="currentColor" />
                </svg>
              </span>
              Madison Avenue 21, New York, USA
            </p>
          </div>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li>About Us</li>
            <li>FAQs</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Our Services</h4>
          <ul>
            <li>Service 1</li>
            <li>Service 2</li>
            <li>Service 3</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Calculators</h4>
          <ul>
            <li>Loan Calculator</li>
            <li>Stamp Duty Calculator</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright @ 2026 | System Safety Solutions. All Rights Reserved.</p>
        <div className="footer-legal">
          <span>Terms of service</span>
          <span>Privacy Policy</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
