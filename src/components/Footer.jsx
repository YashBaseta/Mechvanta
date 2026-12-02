import { BrandLogo } from './Navbar';
import { contactConfig, isEmailConfigured } from '../config/contactConfig';
import { NAV_LINKS } from '../data/mechvantaData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const year = CURRENT_YEAR;
  const emailReady = isEmailConfigured();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <BrandLogo />
            <p
              style={{
                marginTop: 16,
                maxWidth: 360,
                color: '#475569',
                fontSize: '0.9rem',
                lineHeight: 1.65,
              }}
            >
              When OEM support is unavailable, MECHVANTA helps industrial and engineering
              teams move forward with reverse engineering, 3D CAD design, and custom CAD
              automation.
            </p>
          </div>

          <div className="footer-col">
            <h4>NAVIGATION</h4>
            <ul className="footer-links">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#contact">Contact &amp; Enquiry</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>CONTACT DETAILS</h4>
            <ul className="footer-links">
              <li>{contactConfig.location}</li>
              <li>
                {emailReady ? (
                  <a href={`mailto:${contactConfig.enquiryEmail}`}>
                    {contactConfig.enquiryEmail}
                  </a>
                ) : (
                  <span style={{ color: '#64748B' }}>
                    Email placeholder: YOUR-EMAIL@example.com
                  </span>
                )}
              </li>
              <li>
                {contactConfig.phoneDisplay ? (
                  <span>{contactConfig.phoneDisplay}</span>
                ) : (
                  <span style={{ color: '#64748B' }}>
                    Phone / WhatsApp: Configure in contactConfig.js
                  </span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} MECHVANTA. All rights reserved.</span>
          <span>INDUSTRIAL ENGINEERING · REVERSE ENGINEERING · CAD AUTOMATION</span>
        </div>
      </div>
    </footer>
  );
}
