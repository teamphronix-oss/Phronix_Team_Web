import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../SectionHeading";
import TestimonialCard from "../TestimonialCard";
import siteConfig from "../../data/siteConfig";

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch(`${siteConfig.apiBaseUrl}/testimonials`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load testimonials: ${res.status}`);
        return res.json();
      })
      .then((data) =>
        setReviews(
          (data.testimonials || []).slice(0, 3).map((t) => ({
            ...t,
            feedback: t.message,
            logo: t.photo_url,
            company: t.company_name,
            clientName: t.name,
          }))
        )
      )
      .catch((err) => console.error(err));
  }, []);

  if (reviews.length === 0) return null;

  return (
    <section className="section section--soft">
      <div className="container">
        <SectionHeading title="Clients, in their words" />

        <div className="grid grid--3">
          {reviews.map((review) => (
            <TestimonialCard key={review.id} testimonial={review} />
          ))}
        </div>

        <Link to="/clients" className="text-link">
          Read all reviews <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
