import { Check, MessageCircleQuestion } from "lucide-react";
import SectionHeading from "../SectionHeading";
import { aiPillars, inbox } from "../../data/home";
import { openChat } from "../../utils/openChat";

export default function AiSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="ai">
          <div>
            <SectionHeading
              label="AI, done practically"
              title="Same software. New AI layer."
              description="This isn’t a rebuild-from-scratch pitch. We add AI to what you already have, whether that’s a support inbox, an internal tool or a legacy dashboard, and measure it in hours saved and tickets resolved, not buzzwords."
            />
            <button type="button" className="text-link" onClick={openChat}>
              <MessageCircleQuestion size={18} aria-hidden="true" /> Try our own chat assistant
            </button>
          </div>

          <figure className="inbox">
            <div className="inbox__head" aria-hidden="true">
              <span>Manual inbox</span>
              <span>AI-handled</span>
            </div>
            <ul>
              {inbox.map((ticket) => (
                <li key={ticket.message}>
                  <p className="inbox__message">
                    {ticket.message} <span>Unread</span>
                  </p>
                  <p className="inbox__reply">
                    <Check size={18} aria-hidden="true" />
                    {ticket.reply} <span>Resolved in {ticket.time}</span>
                  </p>
                </li>
              ))}
            </ul>
            <figcaption>Example: a support inbox before and after an AI layer.</figcaption>
          </figure>
        </div>

        <ul className="pillars">
          {aiPillars.map((pillar) => (
            <li key={pillar.title}>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
