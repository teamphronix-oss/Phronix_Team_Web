import { Star, Quote } from "lucide-react";

import { sizedImage } from "../utils/images";

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="card testimonial-card">
      <Quote size={26} className="testimonial-card__quote" />
      <p className="testimonial-card__feedback">&ldquo;{testimonial.feedback}&rdquo;</p>
      {testimonial.rating && (
        <div className="testimonial-card__stars" aria-label={`${testimonial.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={14} fill={i < testimonial.rating ? "currentColor" : "none"} />
          ))}
        </div>
      )}
      <div className="testimonial-card__client">
        {testimonial.logo && (
          <img src={sizedImage(testimonial.logo, 160)} alt={`${testimonial.company} logo`} loading="lazy" />
        )}
        <div>
          <strong>{testimonial.clientName?.trim() || testimonial.company}</strong>
          <span>
            {[testimonial.clientName?.trim() && testimonial.company, testimonial.designation?.trim()]
              .filter(Boolean)
              .join(" · ")}
          </span>
        </div>
      </div>
    </div>
  );
}