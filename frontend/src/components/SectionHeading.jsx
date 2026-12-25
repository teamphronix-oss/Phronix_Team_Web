export default function SectionHeading({ title, description, as: Heading = "h2" }) {
  return (
    <div className="section-head">
      <Heading>{title}</Heading>
      {description && <p>{description}</p>}
    </div>
  );
}
