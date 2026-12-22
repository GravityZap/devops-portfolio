import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-identity">
            <strong>Maciej Hofman</strong>
            <span>DevOps & IT Automation Engineer</span>
          </div>

          <a className="footer-elnivo" href="https://elnivo.pl/en/devops/">
            <strong>ELNIVO ↗</strong>
            <span>Technology services</span>
          </a>
        </div>

        <div className="footer-links">
          <a href="https://github.com/GravityZap">GitHub</a>
          <a href="https://www.linkedin.com/in/maciej-hofman-devops-engineer/">
            LinkedIn
          </a>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Maciej Hofman</span>
          <span>Poland · Remote collaboration</span>
        </div>
      </div>
    </footer>
  );
}
