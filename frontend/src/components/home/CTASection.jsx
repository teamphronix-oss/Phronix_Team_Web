import StartProjectButton from "../StartProjectButton";
import siteConfig from "../../data/siteConfig";

export default function CTASection() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  return (
    <section className="cta">
      <div className="container">
        <div className="cta__panel">
          <span className="phoenix-mark cta__mark" aria-hidden="true" />
          <h2>Tell us what you need</h2>
          <p>Book a free 30-minute call. We reply within one business day.</p>
          <div className="cta__actions">
            <StartProjectButton className="btn cta__book">Book a free call</StartProjectButton>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn cta__whatsapp">
              Message on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
