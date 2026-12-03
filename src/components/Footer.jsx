import { BrandLogo } from './Navbar';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <BrandLogo light />
          <p>
            Independent engineering support for industrial teams.
            <br />
            Ahmedabad, Gujarat, India.
          </p>
        </div>

        <div className="footlinks">
          <a href="#services">Capabilities</a>
          <a href="#digital">ERP &amp; Data</a>
          <a href="#method">Approach</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="mono" style={{ color: '#aeb4a3' }}>
          © {CURRENT_YEAR} MECHVANTA
        </div>
      </div>
    </footer>
  );
}
