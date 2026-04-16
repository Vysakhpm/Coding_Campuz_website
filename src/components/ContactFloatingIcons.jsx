import { useLocation } from "react-router-dom";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function ContactFloatingIcons() {
  const location = useLocation();

  if (location.pathname !== "/contact") {
    return null;
  }

  return (
    <div className="contact-social-float" aria-label="Contact social links">
      <a
        href="https://wa.me/918129766988"
        className="contact-social-btn contact-social-btn--whatsapp"
        aria-label="Chat on WhatsApp"
        target="_blank"
        rel="noreferrer"
      >
        <FaWhatsapp aria-hidden="true" />
      </a>
      <a
        href="https://www.instagram.com/stechnologieskochi/?hl=en"
        className="contact-social-btn contact-social-btn--instagram"
        aria-label="Visit Instagram"
        target="_blank"
        rel="noreferrer"
      >
        <FaInstagram aria-hidden="true" />
      </a>
    </div>
  );
}
