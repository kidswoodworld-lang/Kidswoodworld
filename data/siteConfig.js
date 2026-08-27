// data/siteConfig.js
// --- MODEL: single source of truth for company/site info ---
// Edit this file to update contact details, nav links, and SEO defaults
// across the whole site. Nothing below is fetched from a database;
// it's a plain JS "model" the pages/components read from.

export const siteConfig = {
  name: "Kids Wood World",
  parentCompany: "Najmat Al Sajaa Carpentry",
  tagline: "Custom-made furniture for your child's world",
  description:
    "Kids Wood World is the UAE's dedicated children's furniture manufacturer. Every bed, wardrobe and study unit is custom built by hand in our Sharjah workshop, using imported materials from Italy, Spain and Malaysia, backed by a 5-year warranty.",
  url: "https://www.kidswoodworld.com",
  location: {
    line1: "Najmat Al Sajaa Carpentry",
    line2: "Al Sajaa Industrial Area, Al Dhaid Road",
    line3: "Sharjah, United Arab Emirates",
    mapsQuery: "Najmat Al Sajaa Carpentry, Al Dhaid Road, Sharjah",
  },
  contact: {
    whatsapp: "971554822249",
    whatsappDisplay: "+971 55 482 2249",
    email: "kidswoodworld@gmail.com",
  },
  social: {
    facebook: "https://www.facebook.com/kidwoodworld/",
    instagram: "",
  },
  nav: [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Delivered Projects" },
    { href: "/materials", label: "Materials" },
    { href: "/about", label: "Our Workshop" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Start a Project" },
  ],
  trustPoints: [
    {
      title: "Handcrafted, not assembled",
      body: "Every piece is built to order in our Sharjah workshop, not pulled off a warehouse shelf.",
    },
    {
      title: "Imported materials",
      body: "Wood, laminate and fittings sourced from Italy, Spain and Malaysia — never local off-cuts.",
    },
    {
      title: "5-year warranty",
      body: "We stand behind our joinery long after delivery day.",
    },
    {
      title: "Built around your room",
      body: "Free site visits so every bunk bed and wardrobe fits the space you actually have.",
    },
  ],
};
