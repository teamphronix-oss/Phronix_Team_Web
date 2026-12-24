import { Link } from "react-router-dom";
import { Github, Instagram, Youtube, Mail, MapPin, Linkedin, Phone ,Clock } from "lucide-react";
import siteConfig from "../data/siteConfig";
import { useAuth } from "../context/AuthContext";
import phronixLogo from "../assets/logo-mark.webp";

export default function Footer() {
  const { user } = useAuth();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="navbar__logo">
            <img src={phronixLogo} alt="" className="navbar__mark navbar__mark--img" />
            <span>{siteConfig.companyName}</span>
          </div>
          <p>{siteConfig.shortDescription}</p>
          <div className="footer__social">
            <a
              href={siteConfig.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-icon footer__social-icon--instagram"
              aria-label="Instagram"
            >
              <Instagram size={22} />
            </a>
            <a
              href={siteConfig.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-icon footer__social-icon--github"
              aria-label="GitHub"
            >
              <Github size={22} />
            </a>
            <a
              href={siteConfig.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-icon footer__social-icon--youtube"
              aria-label="YouTube"
            >
              <Youtube size={22} />
            </a>
            <a
              href={siteConfig.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-icon footer__social-icon--linkedin"
              aria-label="LinkedIn"
            >
              <Linkedin size={22} />
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/downloads">Projects</Link></li>
            <li><Link to="/team">Our Team</Link></li>
            <li><Link to="/ongoing-projects">Ongoing Projects</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms and Conditions</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/login">{user ? "Your Account" : "Sign In"}</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Services</h4>
          <ul>
            <li><Link to="/services#build">Websites & Software</Link></li>
            <li><Link to="/services#build">Logo Design & Video</Link></li>
            <li><Link to="/services#grow">Social Media & Marketing</Link></li>
            <li><Link to="/services#automate">AI Agents & Chatbots</Link></li>
            <li><Link to="/services">All Services</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Get in Touch</h4>
          <ul className="footer__contact">
            <li>
              <Mail size={16} />
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            {siteConfig.phone && (
              <li>
                <Phone size={16} />
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a>
              </li>
            )}
            <li>
              <MapPin size={16} />
              <span>{siteConfig.address.line1}, {siteConfig.address.line2}</span>
            </li>
            {siteConfig.businessHours && (
              <li>
                <Clock size={16} />
                <span>{siteConfig.businessHours.display}</span>
              </li>
            )}
            <li>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappDefaultMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__whatsapp"
              >
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>&copy; {year} {siteConfig.companyName}. All rights reserved.</p>
        <p className="footer__gst">GSTIN: {siteConfig.gstNumber}</p>
      </div>
    </footer>
  );
}