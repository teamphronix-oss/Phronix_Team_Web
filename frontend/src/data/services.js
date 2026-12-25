// Shown until the /services API responds, and if it is ever unavailable.
// Mirrors what is published in the admin panel, without prices: those are not
// shown on the site.
// pillar: "build" | "grow" | "automate"
export const services = [
  {
    "id": "product-listing",
    "name": "Product Listing",
    "pillar": "grow",
    "icon": "Package",
    "description": "We handle everything to get your products live on Amazon, Flipkart, Meesho, Myntra, Ajio, and more—including multi-angle image creation, SEO descriptions, and full listing.",
    "features": [
      "CorelDRAW",
      "Lightroom",
      "Shopify"
    ]
  },
  {
    "id": "video-creation",
    "name": "Video creation",
    "pillar": "build",
    "icon": "Film",
    "description": "We specialize in transforming collections of still images—like family archives or story visuals—into smooth, animated motion videos, paired with professional voiceovers to keep your audience hooked.",
    "features": [
      "Canva",
      "VN",
      "Capcut",
      "Adobe Premiere",
      "After Effects",
      "Adobe Express"
    ]
  },
  {
    "id": "social-media-content-creation",
    "name": "Social Media & Content Creation",
    "pillar": "grow",
    "icon": "Clapperboard",
    "description": "End-to-end social media management paired with custom graphic design, reels, and video production tailored to grow your brand and engage your audience.",
    "features": [
      "Adobe Premiere Pro",
      "After Effects",
      "CapCut",
      "Photoshop",
      "Illustrator",
      "Canva",
      "Meta Business Suite",
      "Buffer",
      "Hootsuite",
      "YouTube Studio"
    ]
  },
  {
    "id": "logo-designing",
    "name": "Logo Designing",
    "pillar": "build",
    "icon": "pen-tool",
    "description": "Professional logo design made simple. Get 2–3 custom concept sketches tailored to your brand, followed by fully editable vector source files and high-resolution JPG/PNG exports—all delivered with fast turnaround times.",
    "features": [
      "Adobe Illustrator",
      "CorelDRAW Inkscape",
      "Adobe Photoshop",
      "Figma",
      "Lucide Icons",
      "Vector Graphics",
      "SVG"
    ]
  },
  {
    "id": "ai-agent-bot-development",
    "name": "AI Agent & Bot Development",
    "pillar": "automate",
    "icon": "BotMessageSquare",
    "description": "Custom AI agents and intelligent chatbots trained on your business data to automate customer support, qualify leads, and streamline workflows 24/7.",
    "features": [
      "OpenAI API",
      "Anthropic Claude",
      "LangChain",
      "Python",
      "Node.js",
      "Vector Databases",
      "Pinecone",
      "WhatsApp Business API",
      "Next.js",
      "Webhook Integrations"
    ]
  },
  {
    "id": "website-development",
    "name": "Website Development",
    "pillar": "build",
    "icon": "Globe",
    "description": "Full-stack web development covering modern UI/UX design, custom coding, e-commerce integration, and ongoing maintenance.",
    "features": [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Tailwind CSS",
      "PostgreSQL",
      "MongoDB",
      "GraphQL",
      "Docker",
      "AWS",
      "HTML5",
      "CSS3",
      "JavaScript",
      "WordPress",
      "Shopify",
      "Webflow",
      "PHP",
      "MySQL",
      "Vercel"
    ]
  },
  {
    "id": "mobile-app-development",
    "name": "Mobile App Development",
    "pillar": "build",
    "icon": "Smartphone",
    "description": "Native-feel iOS and Android apps from a single React Native codebase.",
    "features": [
      "React Native",
      "Expo",
      "Firebase"
    ]
  }
];

export default services;
