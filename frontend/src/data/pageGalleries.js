// Screenshots for "15+ essential pages" on Home. Each label says what its picture
// shows. Pages without a picture go in `more`.
const files = import.meta.glob("../assets/projects/{sweeter-joy,mahasahyadri}*.webp", {
  eager: true,
  import: "default",
});
const page = (name, file) => ({ name, image: files[`../assets/projects/${file}.webp`] });

const pageGalleries = [
  {
    id: "stores",
    title: "E-commerce and SaaS pages",
    project: { name: "Sweeter Joy", id: "sweeterjoy" },
    pages: [
      page("Home page", "sweeter-joy"),
      page("Products and catalog", "sweeter-joy3"),
      page("About and team", "sweeter-joy1"),
      page("Product highlights", "sweeter-joy5"),
      page("Customer reviews", "sweeter-joy6"),
      page("FAQ and help center", "sweeter-joy8"),
      page("Product gallery", "sweeter-joy7"),
      page("Brand video", "sweeter-joy4"),
      page("Contact", "sweeter-joy9"),
    ],
    more: [
      "pricing and plans",
      "blog and insights",
      "case studies",
      "careers",
      "support center",
      "newsletter signup",
      "live chat widget",
      "order tracking",
      "loyalty program",
    ],
  },
  {
    id: "news",
    title: "News and media portal modules",
    project: { name: "Mahasahyadri", id: "mahasahyadri" },
    pages: [
      page("All news", "mahasahyadri2"),
      page("Temple news", "mahasahyadri5"),
      page("Forts news", "mahasahyadri3"),
      page("Forest news", "mahasahyadri6"),
      page("Wildlife news", "mahasahyadri7"),
      page("My Trek news", "mahasahyadri8"),
      page("Breaking news", "mahasahyadri1"),
      page("Breaking news slider", "mahasahyadri4"),
      page("Feedback", "mahasahyadri10"),
      page("Comments", "mahasahyadri11"),
    ],
    more: [
      "notifications center",
      "privacy and security",
      "multi-language support",
      "admin analytics dashboard",
    ],
  },
];

export default pageGalleries;
