import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../SectionHeading";
import TestimonialCard from "../TestimonialCard";
import useApiData from "../../hooks/useApiData";

const SHOWN = 6;

export default function ReviewsSection() {
  const reviews = useApiData("/testimonials")?.testimonials || [];

  if (reviews.length === 0) return null;

  // Reviews signed with a person's name come first, unless the admin panel sets an order.
  const sorted = [...reviews].sort(
    (a, b) => (a.order || 0) - (b.order || 0) || Boolean(b.name?.trim()) - Boolean(a.name?.trim())
  );

  return (
    <section className="section">
      <div className="container">
        <SectionHeading label="Client feedback" title="What clients say after launch" />

        <div className="reviews" role="region" aria-label="Client reviews" tabIndex={0}>
          {sorted.slice(0, SHOWN).map((review) => (
            <TestimonialCard
              key={review.id}
              testimonial={{
                ...review,
                feedback: review.message,
                logo: review.photo_url,
                company: review.company_name,
                clientName: review.name,
              }}
            />
          ))}
        </div>

        {reviews.length > SHOWN && (
          <Link to="/clients" className="text-link">
            Read all reviews <ArrowRight size={16} />
          </Link>
        )}
      </div>
    </section>
  );
}
