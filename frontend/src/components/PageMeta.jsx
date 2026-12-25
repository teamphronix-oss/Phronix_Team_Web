import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.phronix.in";
const HOME = {
  title: "Phronix | Websites, Apps, Branding and Marketing in Nashik",
  description:
    "Phronix builds websites, apps, business software and AI automation, and handles branding, video, social media and marketing. Based in Nashik, India.",
};

const PAGES = {
  "/": HOME,
  "/services": {
    title: "Our Services | Phronix",
    description: "Websites, mobile apps, logo design, social media, video, product listing and AI chatbots, all from one team in Nashik.",
  },
  "/downloads": {
    title: "Our Work | Phronix",
    description: "Websites, clinic and oil mill software, and learning tools built by Phronix for real clients.",
  },
  "/projects": {
    title: "Student Projects and Videos | Phronix",
    description: "Request student project downloads and watch videos from the Phronix channel.",
  },
  "/ongoing-projects": {
    title: "Ongoing Projects | Phronix",
    description: "A look at what the Phronix team is building right now.",
  },
  "/clients": {
    title: "Client Reviews | Phronix",
    description: "What clients say about working with Phronix.",
  },
  "/team": { title: "Our Team | Phronix", description: "Meet the people behind Phronix." },
  "/careers": {
    title: "Careers | Phronix",
    description: "Open roles at Phronix in Nashik. Apply online with your resume.",
  },
  "/contact": {
    title: "Contact Us | Phronix",
    description: "Tell us about your project. We reply within one business day.",
  },
  "/privacy-policy": { title: "Privacy Policy | Phronix", description: "How Phronix collects, uses and protects your information." },
  "/terms": { title: "Terms and Conditions | Phronix", description: "The terms for using the Phronix website and services." },
  "/login": { title: "Sign In | Phronix", description: "Sign in to request project downloads.", noindex: true },
  "/activate-download": { title: "Activate Your Download | Phronix", description: "Activate your one-time download link.", noindex: true },
};

function setTag(selector, create, attribute, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(create.tag);
    el.setAttribute(create.key, create.name);
    document.head.appendChild(el);
  }
  el.setAttribute(attribute, value);
}

const setMeta = (key, name, content) =>
  setTag(`meta[${key}="${name}"]`, { tag: "meta", key, name }, "content", content);

// Gives every page its own browser tab title and search description.
export default function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const page = PAGES[path] || {
      title: "Page Not Found | Phronix",
      description: HOME.description,
      noindex: true,
    };
    const url = `${SITE_URL}${path}`;

    document.title = page.title;
    setMeta("name", "description", page.description);
    setMeta("name", "robots", page.noindex ? "noindex" : "index, follow");
    setMeta("property", "og:title", page.title);
    setMeta("property", "og:description", page.description);
    setMeta("property", "og:url", url);
    setTag('link[rel="canonical"]', { tag: "link", key: "rel", name: "canonical" }, "href", url);
  }, [pathname]);

  return null;
}
