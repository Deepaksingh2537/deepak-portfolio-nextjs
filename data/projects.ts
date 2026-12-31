// Saare projects ka content yahin badlo. Naya project = ek naya { ... } block.
export type Project = {
  title: string;
  intro: string;
  image: string;
  link: string;
  year: string;
  client: string;
  category: string;
  tech: string[];
  role?: string; // aapka role (khali ho to nahi dikhega)
  contribution?: string[]; // aapne khud kya banaya
};

const img = (f: string) => `/assets/images/${f}`;
const t = (s: string) => s.split(", ");

export const projects: Project[] = [
  { title: "Furniture & Home Decor E-commerce", intro: "Online furniture and home decor store with search, filters, wishlist, cart and checkout.", image: img("wayfair.png"), link: "https://www.wayfair.com/", year: "2026", client: "Wayfair", category: "E-commerce", tech: t("React.js, Next.js, TypeScript, Redux Toolkit, Tailwind CSS, REST APIs") },
  { title: "Office Supplies E-commerce", intro: "Multi-category store for office, school and technology products.", image: img("staples.png"), link: "https://www.staples.com/", year: "2026", client: "Staples", category: "E-commerce", tech: t("React.js, TypeScript, Redux, Tailwind CSS, Bootstrap, REST APIs") },
  { title: "Luxury Yacht Charter", intro: "Private yacht and gulet charters across Turkey, Greece and Croatia.", image: img("work-8.png"), link: "https://www.bluemoreyachting.com/", year: "2024", client: "Blue More Yachting", category: "Travel", tech: t("React.js, Next.js, TypeScript, Tailwind CSS, REST APIs, SEO") },
  { title: "Multi-category Retail", intro: "Online shopping for everyday essentials with delivery and store pickup.", image: img("target_corporation.png"), link: "https://www.target.com/", year: "2025", client: "Target Corporation", category: "Retail", tech: t("React.js, Next.js, TypeScript, Tailwind CSS, CMS, SEO") },
  { title: "Scandinavian Furniture Store", intro: "Furniture, lighting and home accessories from multiple brands.", image: img("Works_1.png"), link: "https://skanvi.com/", year: "2026", client: "Skanvi", category: "Furniture", tech: t("React, Next.js, TypeScript, REST APIs") },
  { title: "House Wine Store", intro: "Online wine store with a curated collection.", image: img("work-3.png"), link: "https://housewine.nl/", year: "2025–2026", client: "House Wine", category: "Wine E-commerce", tech: t("React.js, Next.js, TypeScript, Tailwind CSS, Redux Toolkit, GSAP") },
  { title: "Custom Signs & Printing", intro: "Design and order custom signs, banners, decals and posters online.", image: img("works_2.png"), link: "https://www.squaresigns.com/", year: "2026", client: "Square Signs", category: "Custom Printing", tech: t("React.js, Next.js, TypeScript, Tailwind CSS, Node.js") },
  { title: "Luxury Pilates Studio", intro: "Boutique Pilates studio offering personalised small-group classes.", image: img("work-1.png"), link: "https://coreatelierpilates.com/", year: "2025", client: "Core Atelier Pilates", category: "Wellness", tech: t("React, Next.js, Tailwind CSS, TypeScript, CMS") },
  { title: "Residential Property Developer", intro: "New homes across Yorkshire and Lancashire with property search and enquiries.", image: img("work-4.png"), link: "https://www.verityandcohomes.com/", year: "2025–2026", client: "Verity & Co Homes", category: "Real Estate", tech: t("React.js, Next.js, Bootstrap, Node.js, Google Maps API") },
  { title: "Coffee Roasting Equipment", intro: "Catalogue of specialty, commercial and industrial coffee roasters.", image: img("work-5.png"), link: "https://www.coffee-tech.com/", year: "2024", client: "Coffee-Tech Engineering", category: "Manufacturing", tech: t("React.js, Next.js, Bootstrap, REST APIs, SEO") },
  { title: "Local Services Marketplace", intro: "Post a task, receive offers and hire local service providers.", image: img("works_3.png"), link: "https://www.airtasker.com/", year: "2025", client: "Airtasker", category: "Marketplace", tech: t("React.js, Next.js, TypeScript, Redux, Node.js") },
  { title: "Sales Training Platform", intro: "Sales training, coaching and an online academy.", image: img("work-7.png"), link: "https://beyreuther.com/", year: "2024", client: "Beyreuther Training", category: "Education", tech: t("React.js, Next.js, TypeScript, Tailwind CSS, CMS") },
  { title: "Ski Retail & Rental", intro: "Austrian sports retail and ski rental e-commerce platform.", image: img("work-2.png"), link: "https://shop.sport-fleiss.at/", year: "2025", client: "Sport Fleiss GmbH", category: "Sports Retail", tech: t("React, Next.js, JavaScript, Tailwind CSS") },
];
