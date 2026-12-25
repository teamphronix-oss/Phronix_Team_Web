import siteConfig from "../data/siteConfig";

const { email, phone, address, businessHours, whatsappNumber } = siteConfig;

const LINKS = {
  contact: { to: "/contact", label: "Contact form" },
  services: { to: "/services", label: "Our services" },
  work: { to: "/downloads", label: "See our work" },
  whatsapp: { href: `https://wa.me/${whatsappNumber}`, label: "WhatsApp" },
  email: { href: `mailto:${email}`, label: "Email us" },
};

export const GREETING = {
  text: "Hi, I'm the Phronix assistant. Ask me about our services, our work, or how to reach the team.",
  links: [LINKS.services, LINKS.work, LINKS.contact],
};

// First match wins, so specific questions (contact details, jobs, prices) come
// before broad topics. Every pattern matches whole words: without that, "email"
// would match "ai".
const TOPICS = [
  {
    match: /\b(jobs?|careers?|hiring|vacanc(y|ies)|internships?|interns?|resume|cv)\b/,
    text: "Open roles are on our careers page, and you can apply there with your resume.",
    links: [{ to: "/careers", label: "Careers" }],
  },
  {
    match: /\b(students?|college|final year|downloads?|extension)\b/,
    text: "Student projects are on their own page. Send a request there and the team will confirm the details with you on WhatsApp.",
    links: [{ to: "/projects", label: "Student projects" }],
  },
  {
    match: /\b(where|address|location|located|office|city)\b/,
    text: `We're in Nashik: ${address.line1}, ${address.line2}.`,
    links: [LINKS.contact],
  },
  {
    match: /\b(hours?|timings?|open|closed|sunday|weekend)\b/,
    text: `The team is available ${businessHours.display}. Messages sent outside those hours are answered on the next working day.`,
    links: [LINKS.whatsapp, LINKS.contact],
  },
  {
    match: /\b(prices?|pricing|costs?|budget|rates?|quotes?|quotation|charges?|fees?|how much|packages?)\b/,
    text: "Every project is quoted on its own, because it depends on what you need. Tell the team a little about it and they'll send you a free quote.",
    links: [LINKS.contact, LINKS.whatsapp],
  },
  {
    match: /\b(contact|talk|call|e-?mails?|mail|reach|phone|number|whatsapp|human|person|meeting|appointment)\b/,
    text: `You can email ${email} or call ${phone} (${businessHours.display}). The contact form works too, and we reply within one business day.`,
    links: [LINKS.whatsapp, LINKS.email, LINKS.contact],
  },
  {
    match: /\b(portfolio|case stud(y|ies)|past work|your work|examples?|clients?|projects?|demos?|built)\b/,
    text: "We've built websites like Sweeter Joy and Mahasahyadri, clinic software (Doctify), oil mill software (OilGrid) and learning tools.",
    links: [LINKS.work, { to: "/clients", label: "Client reviews" }],
  },
  {
    match: /\b(ai|a\.i\.|chat ?bots?|bots?|automations?|automated?|agents?|gpt|claude|llms?|voice)\b/,
    text: "We build AI agents and chatbots trained on your business data, and can add AI to software you already use.",
    links: [{ to: "/services#automate", label: "AI services" }, LINKS.contact],
  },
  {
    match: /\b(marketing|seo|ads?|advertis\w*|campaigns?|social|instagram|brand\w*|content|traffic|amazon|flipkart|meesho|listings?)\b/,
    text: "We handle social media, content, SEO, ads and product listing on marketplaces like Amazon and Flipkart.",
    links: [{ to: "/services#grow", label: "Growth services" }, LINKS.contact],
  },
  {
    match: /\b(web|websites?|sites?|apps?|mobile|android|ios|software|build|develop\w*|logos?|design\w*|videos?|stores?|e-?commerce)\b/,
    text: "Yes, we do that. We build websites, mobile apps and business software, and design logos and videos.",
    links: [{ to: "/services#build", label: "Build services" }, LINKS.contact],
  },
  {
    match: /\b(services?|offer|provide|what do you do|help)\b/,
    text: "We build websites, apps and AI tools, and help businesses grow with social media, SEO and ads.",
    links: [LINKS.services, LINKS.contact],
  },
  {
    match: /\b(thanks?|thank you|great|ok(ay)?|bye)\b/,
    text: "Happy to help. If you'd like to talk to the team, they're one message away.",
    links: [LINKS.whatsapp],
  },
  {
    match: /\b(hi+|hello|hey|namaste|greetings|good (morning|afternoon|evening))\b/,
    text: "Hello! What can I help you with: our services, our work, or getting in touch?",
    links: [LINKS.services, LINKS.contact],
  },
];

const FALLBACK = {
  text: "I don't have an answer for that one, but the team will. They reply within one business day.",
  links: [LINKS.whatsapp, LINKS.contact],
};

export function getReply(input) {
  const text = input.toLowerCase();
  return TOPICS.find((topic) => topic.match.test(text)) || FALLBACK;
}
