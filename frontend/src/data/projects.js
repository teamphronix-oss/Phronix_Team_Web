import sweeterJoy from "../assets/projects/sweeter-joy.webp";
import mahasahyadri from "../assets/projects/mahasahyadri2.webp";
import doctify from "../assets/projects/doctify.webp";
import oilgrid from "../assets/projects/oilgrid.webp";
import doctifyScreen from "../assets/projects/doctify-screen.webp";
import oilgridScreen from "../assets/projects/oilgrid-screen.webp";
import mahasahyadriScreen from "../assets/projects/mahasahyadri-screen.webp";
import factsnap from "../assets/projects/factsnap.webp";
import studyCompanion from "../assets/projects/studycompanion.webp";

// Real client and product work, shown on the Projects page and on Home.
//
// Only list things a visitor could check: no invented results, features or
// technologies. `demoUrl` can be a live site or a YouTube/Vimeo link, and the
// button label adapts. Leave out `technologies` if you are not sure.
// `summary` and `screen` are for the large tiles on Home. `screen` is a
// screenshot of the product, used instead of `image` wherever it exists.
export const projects = [
  {
    id: "sweeterjoy",
    name: "Sweeter Joy",
    category: "Websites",
    subhead: "Homemade chocolate brand website",
    image: sweeterJoy,
    summary: "Website for a homemade chocolate brand in Nashik",
    description:
      "A website for a homemade chocolate brand in Nashik, built to show off the range and make ordering simple.",
    technologies: ["React", "Vite"],
    demoUrl: "https://www.sweeterjoy.com/",
    features: [
      "Chocolate collection with a Place Order button",
      "Brand story, photo gallery and video sections",
      "FAQ, contact form and social links",
    ],
  },
  {
    id: "mahasahyadri",
    name: "Mahasahyadri",
    category: "Websites",
    subhead: "Sahyadri news and trekking portal",
    image: mahasahyadri,
    screen: mahasahyadriScreen,
    summary: "News portal for forts, temples and wildlife in the Sahyadri range",
    description:
      "A news portal covering forts, ghats, temples, forests and wildlife across the Sahyadri range.",
    technologies: ["Next.js", "React"],
    demoUrl: "https://mahasahyadri.com/",
    features: [
      "Breaking news ticker and featured story slider",
      "Categories for forts, temples, forest, wildlife and treks",
      "Language switcher, comments and reader feedback",
      "Admin and sub-admin panels for managing news",
    ],
  },
  {
    id: "doctify",
    name: "Doctify",
    category: "Business Software",
    subhead: "Clinic management software",
    image: doctify,
    screen: doctifyScreen,
    summary: "Clinic software that keeps every patient’s history in one place",
    description:
      "Clinic management software that keeps patient history in one place and cuts down on paperwork.",
    demoUrl: "https://www.youtube.com/watch?v=_TkGB1H2CUg",
    features: [
      "Complete patient history",
      "Medical certificates",
      "Prescriptions sent to patients as a WhatsApp PDF",
      "Support for multiple clinics",
    ],
  },
  {
    id: "oilgrid",
    name: "OilGrid",
    category: "Business Software",
    subhead: "Oil mill management software",
    image: oilgrid,
    screen: oilgridScreen,
    summary: "Oil mill software for daily production and accounts",
    description:
      "Oil mill management software that replaces the manual register for daily production and accounts.",
    features: [
      "Daily production tracking",
      "Accounts and daily reports",
      "Inventory management",
      "Access for owners and workers",
    ],
  },
  {
    id: "studycompanion",
    name: "Study Companion",
    category: "Education",
    subhead: "Exam preparation browser extension",
    image: studyCompanion,
    description:
      "A browser extension for people preparing for MPSC, UPSC and other government exams.",
    features: [
      "Save job openings and track last dates",
      "Make notes and summaries",
      "Take quizzes from the content you save",
    ],
  },
  {
    id: "factsnap",
    name: "FactSnap",
    category: "Education",
    subhead: "Learning app for children",
    image: factsnap,
    description:
      "A learning app that introduces children to facts, places and stories in short, easy pieces.",
    features: [
      "Facts, places and stories in one app",
      "Content written to be easy for children to follow",
    ],
  },
];

export const projectCategories = [
  "All",
  ...new Set(projects.map((p) => p.category)),
];

export default projects;
