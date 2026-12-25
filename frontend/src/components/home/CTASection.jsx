import StartProjectButton from "../StartProjectButton";
import siteConfig from "../../data/siteConfig";

export default function CTASection() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  return (
    <section className="section cta">
      <div className="container cta__inner">
        <div>
          <h2>Tell us what you need</h2>
          <p>Book a free 30-minute call, or message us on WhatsApp. We reply within one business day.</p>
        </div>
        <div className="cta__actions">
          <StartProjectButton>Book a call</StartProjectButton>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
            Message on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
