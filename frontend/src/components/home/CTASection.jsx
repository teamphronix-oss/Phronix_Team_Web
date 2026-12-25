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
          <h2>
            You’re building the company. <br />
            We’re building everything around&nbsp;it.
          </h2>
          <p>Design. Development. Shipped. Sound good?</p>
          <div className="cta__actions">
            <StartProjectButton className="btn cta__book">Start a project</StartProjectButton>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn cta__whatsapp">
              Chat on WhatsApp
            </a>
          </div>
          <p className="cta__note">It starts with a free 30-minute call. We reply within one business day.</p>
        </div>
      </div>
    </section>
  );
}
