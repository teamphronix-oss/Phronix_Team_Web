// ─────────────────────────────────────────────────────────────
// Central, editable configuration for all Phronix contact points.
// Update these values — nothing else in the codebase needs to change.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  companyName: "Phronix",
  tagline: "Engineering Thought Into Software",
  shortDescription:
    "Phronix is a software development and digital marketing agency in Nashik that builds custom web apps, mobile apps, and AI automation, then scales them with SEO and paid ads. One team carries the work from first prototype to launch and growth.",

  email: "teamphronix@gmail.com",
  phone: "+91 92724 71332",

  whatsappNumber: "919272471332", // international format, no + or spaces
  whatsappDefaultMessage:
    "Hello Phronix, I would like to know more about your services.",

  address: {
    line1: "G-square 01",
    line2: "Nandur Naka Road, Nashik, Maharashtra 422003",
    country: "India",
  },

  businessHours: {
    days: "Mon – Sat",
    hours: "10:00 AM – 7:00 PM",
    timezone: "IST",
    display: "Mon – Sat, 10:00 AM – 7:00 PM IST",
  },

  gstNumber: "27JVJPK0687Q1ZI",

  apiBaseUrl: import.meta.env.VITE_API_URL || "http://localhost:5000/api",

  socialLinks: {
    instagram: "https://www.instagram.com/phronix.ai",
    github: "https://github.com/teamphronix-oss",
    youtube: "https://www.youtube.com/@Phronixx",
    linkedin: "https://www.linkedin.com/in/phronix-team-315156426",
  },
};

export default siteConfig;