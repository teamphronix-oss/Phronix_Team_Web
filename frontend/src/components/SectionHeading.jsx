// `label` names the topic when the title is a slogan that does not.
export default function SectionHeading({ label, title, description, as: Heading = "h2" }) {
  return (
    <div className="section-head">
      {label && <p className="section-label">{label}</p>}
      <Heading>{title}</Heading>
      {description && <p>{description}</p>}
    </div>
  );
}
