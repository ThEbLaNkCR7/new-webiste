import '@/index.css'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-custom-darkblue text-white px-4 lg:px-6 py-10">
        <div className="footer max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Social Links */}
            <nav>
                <header className="footer-title">Connect With Us</header>
                <a className="link link-hover">LinkedIn</a>
                <a className="link link-hover">Facebook</a>
                <a className="link link-hover">Instagram</a>
                <a className="link link-hover">X</a>
            </nav>

            {/* Contact Info and Navigation */}
            <nav>
                <header className="footer-title">Company</header>
                <Link to="/about" className="link link-hover mt-2">About us</Link>
                <Link to="/contact" className="link link-hover">Contact</Link>
                <div className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faPhone} />
                    <a href="tel:01-5384509" className="tracking-wide">01-5384509</a>
                </div>
                <div className="flex items-start gap-2 mt-2">
                    <FontAwesomeIcon icon={faEnvelope} />
                    <a
                        href="mailto:sheelwaterproofing1@gmail.com"
                        className=" block max-w-full"
                    >
                        sheelwaterproofing1@gmail.com
                    </a>
                </div>
                
            </nav>

            {/* Legal Links */}
            <nav>
                <header className="footer-title">Legal</header>
                <Link to="/terms" className="link link-hover">Terms of Use</Link>
                <Link to="/privacy-policy" className="link link-hover">Privacy policy</Link>
                <Link to="/cookie-policy" className="link link-hover">Cookie Policy</Link>
            </nav>

            {/* Partner Brand */}
            <nav className="w-full break-words max-w-full">
              <header className="footer-title">Our Product Partner</header>
              <figure className="mt-2 flex flex-col items-start sm:text-xs sm:py-0">
                <img
                  src="/images/Vista_logo.jpg"
                  className="partner-logo"
                           />
                <p className="mt-3 text-white break-words">Vista Chemtech</p>
              </figure>
            </nav>
        </div>
        </footer>    
    );
};

export default Footer;
