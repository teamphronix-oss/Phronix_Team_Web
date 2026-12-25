// Text and lists shown on the Home page. The rest (About, Why Phronix, services,
// reviews and the featured work heading) is edited in the admin panel.

export const stats = [
  { value: "50+", label: "projects delivered" },
  { value: "30+", label: "happy clients" },
  { value: "60+", label: "campaigns launched" },
  { value: "25+", label: "brands positioned" },
];

const logo = (file) => `${import.meta.env.BASE_URL}assets/logos/${file}.webp`;

export const clients = [
  { name: "Sweeter Joy", logo: logo("SweeterJoy") },
  { name: "Gavran Danka", logo: logo("GavranDanka") },
  { name: "Mahasahyadri", logo: logo("Mahasahyadri") },
  { name: "Smiley+", logo: logo("Smiley") },
  { name: "Doctify", logo: logo("Doctify") },
  { name: "FactSnap", logo: logo("FactSnap") },
  { name: "Study Companion", logo: logo("StudyCompanion") },
];

export const areas = [
  {
    verb: "Build",
    tagline: "Web, mobile, cloud and backend",
    groups: [
      {
        title: "Digital products",
        text: "Powerful digital products built for performance and scale.",
        items: ["Websites and web apps", "Landing pages", "Mobile apps", "Dashboards and platforms"],
      },
      {
        title: "Brand and creative",
        text: "Memorable brands and creative that make your business stand out.",
        items: ["Brand identity", "UI/UX design", "Creative and motion", "Pitch decks and presentations"],
      },
    ],
  },
  {
    verb: "Automate",
    tagline: "AI chatbots, workflow AI and retrofits",
    groups: [
      {
        title: "AI and automation",
        text: "Intelligent systems that work so you can focus on growth.",
        items: ["AI agents and assistants", "Workflow automation", "Chatbots and voice AI", "Internal tools"],
      },
      {
        title: "Data and intelligence",
        text: "Turn your data into valuable insights and smarter decisions.",
        items: ["Analytics and reporting", "Business dashboards", "Predictive insights", "Data automation"],
      },
    ],
  },
  {
    verb: "Grow",
    tagline: "SEO, paid ads, brand and content",
    groups: [
      {
        title: "Marketing and growth",
        text: "Data-driven marketing strategies that bring leads and scale revenue.",
        items: ["SEO and visibility", "Paid campaigns", "Lead generation", "Analytics and optimization"],
      },
      {
        title: "Social and content",
        text: "Engage your audience with content that converts and builds trust.",
        items: ["Social media management", "Content strategy", "Reels and short-form content", "Community growth"],
      },
    ],
  },
];

export const servicePromises = [
  "Full source code ownership",
  "Free support post-launch",
  "Senior engineers on every project",
];

export const inbox = [
  { message: "Order #4471: “Where’s my package?”", reply: "Tracking link sent", time: "4s" },
  { message: "Refund request, 3 days old", reply: "Refund routed to policy flow", time: "9s" },
  { message: "“Do you ship internationally?”", reply: "Shipping FAQ answered", time: "2s" },
  { message: "Order #4498: sizing question", reply: "Sizing chart linked", time: "3s" },
];

export const aiPillars = [
  {
    title: "AI chatbots and copilots",
    text: "Trained on your product and docs. Live on your site, handling support and sales conversations.",
  },
  {
    title: "AI in existing software",
    text: "We don’t require a rebuild. AI features get layered onto the system you already run.",
  },
  {
    title: "Workflow automation",
    text: "The manual, repetitive parts of your process: automated, monitored, and handed off documented.",
  },
];

export const marketingPillars = [
  {
    title: "SEO and organic growth",
    text: "Technical SEO, on-page structure, and content that compounds. Built to rank, not just to launch.",
  },
  {
    title: "Paid and performance",
    text: "Search and social campaigns built around conversion tracking and measurable return, not vanity impressions.",
  },
  {
    title: "Brand and positioning",
    text: "Messaging, identity, and a story that holds together across every page, ad, and pitch deck.",
  },
  {
    title: "Content and social",
    text: "Editorial calendars and social systems that keep a brand visible and consistent, week after week.",
  },
];

// Example numbers for the sample report. They are not client results.
export const sampleReport = {
  clicks: [92, 114, 109, 149, 137, 172, 157, 200, 189, 223, 212, 252, 235, 272],
  stats: [
    { value: "128K+", label: "Impressions a month" },
    { value: "4.2%", label: "Average click-through rate" },
    { value: "3.1K+", label: "Conversions tracked" },
    { value: "4.8x", label: "Average return on ad spend" },
  ],
};

export const toolkit = [
  {
    id: "ai",
    name: "AI capabilities",
    intro: "Intelligent solutions we build into your product.",
    lists: [
      {
        items: [
          { name: "AI chatbots", text: "Smart conversational experiences that engage." },
          { name: "AI assistants", text: "Intelligent assistants that help users get things done." },
          { name: "AI agents", text: "Autonomous agents that think, plan and act." },
          { name: "AI automation", text: "Automate repetitive tasks and business processes." },
          { name: "Generative AI", text: "Generate text, images, code and more." },
          { name: "Voice AI", text: "Voice interactions and speech understanding." },
          { name: "Document intelligence", text: "Extract, analyze and understand data from documents." },
          { name: "Computer vision", text: "Analyze images and videos with AI-powered vision." },
          { name: "AI workflows", text: "Build intelligent workflows that connect everything." },
          { name: "AI data analysis", text: "Turn raw data into meaningful insights and reports." },
          { name: "Predictive analytics", text: "Predict trends and outcomes to make better decisions." },
          { name: "AI personalization", text: "Personalized experiences that adapt to every user." },
        ],
      },
    ],
  },
  {
    id: "website",
    name: "Website tools",
    intro: "Modern web infrastructure, from the first screen to the server.",
    lists: [
      {
        items: [
          "E-commerce stores",
          "Payment gateways (Razorpay, Stripe)",
          "Logins and role-based access",
          "Custom CMS and site settings",
          "Content editor with layouts and headings",
          "Video and media",
          "Carousels",
          "Live chat",
          "Notifications",
          "Site search",
          "React and Next.js",
          "Node.js and Python",
          "REST and GraphQL APIs",
          "Real-time WebSockets",
          "Cloud hosting (AWS)",
          "Technical SEO schema",
          "Core Web Vitals optimization",
          "Website and app maintenance",
        ],
      },
    ],
  },
  {
    id: "marketing",
    name: "Marketing tools",
    intro: "More ways to reach an audience, and to keep it.",
    lists: [
      {
        items: [
          "Google and Meta ads management",
          "Ad targeting and retargeting",
          "Audience research",
          "Growth campaigns",
          "Lead generation",
          "Technical SEO",
          "Local SEO and Google Business Profile",
          "SEO content marketing",
          "Social media management",
          "Influencer campaigns",
          "Branding and positioning",
          "WhatsApp Business automation",
          "Email and SMS automation",
          "CRM setup and sales automation (HubSpot, Zoho)",
          "Sales enablement",
          "Landing pages and conversion rate optimization",
          "GA4 and conversion tracking",
          "Analytics",
        ],
      },
    ],
  },
];

export const included = [
  {
    icon: "Headphones",
    title: "24x7 support",
    text: "Message our bot or WhatsApp anytime, or call during office hours. Help is always one message away.",
  },
  {
    icon: "BotMessageSquare",
    title: "AI-first thinking",
    text: "Smart automation baked into the build, so your product works smarter from day one.",
  },
  {
    icon: "Star",
    title: "Social review optimization",
    text: "Built to earn trust, and optimized to collect and showcase great reviews.",
  },
  {
    icon: "Search",
    title: "SEO optimized and scalable",
    text: "Built to rank better, load faster, and grow with your business.",
  },
  {
    icon: "ShieldCheck",
    title: "Secure, high-speed performance",
    text: "Locked-down, optimized code that stays fast without cutting corners.",
  },
  {
    icon: "Palette",
    title: "Fully customized design",
    text: "Colors, fonts, and layout, shaped to match your brand exactly.",
  },
];
