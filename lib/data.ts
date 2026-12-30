/**
 * ============================================================
 *  EDIT ME — ALL WEBSITE CONTENT LIVES IN THIS ONE FILE
 * ============================================================
 *  Replace every "EDIT ME" placeholder below with your real
 *  details: contact info, social links, portfolio projects,
 *  testimonials and blog posts. Components read from here, so
 *  you never need to touch component code just to change text.
 *
 *  Portfolio projects and testimonials are clearly labelled
 *  placeholders — do not present them as real clients/results.
 */

export const site = {
  name: "Shree Ram Marketing Agency",
  shortName: "SRM Agency",
  tagline: "We turn creative ideas into brand growth.",
  description:
    "Shree Ram Marketing Agency helps small businesses, startups and established brands grow with bold social media, content, branding and advertising.",
  // EDIT ME: your real contact details
  email: "shreerammarketing.support@gmail.com", // EDIT ME
  phone: "+91 9165311055", // EDIT ME
  location: "Durg/Bhilai, India", // EDIT ME
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/srm_mediaworks?lqvp=NGpvNHVoZHpxNTd3&utm_source=qr" }, // EDIT ME: your handle
    { label: "LinkedIn", href: "https://linkedin.com/" }, // EDIT ME
    { label: "YouTube", href: "https://youtube.com/@srmagency-r8d?si=LJ9EPQSGZ5J6M1Z1" }, // EDIT ME
    { label: "WhatsApp", href: "https://wa.me/919165311055" }, // EDIT ME: your number
  ],
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    number: "01",
    title: "Social Media Management",
    description:
      "End-to-end handling of your Instagram, Facebook and LinkedIn — content calendars, posting, community replies and monthly growth reports.",
    tags: ["Instagram", "Facebook", "LinkedIn"],
  },
  {
    number: "02",
    title: "Digital Marketing",
    description:
      "Full-funnel campaigns across search and social that turn clicks into enquiries, bookings and sales — measured, not guessed.",
    tags: ["SEO", "Google Ads", "Funnels"],
  },
  {
    number: "03",
    title: "Branding & Identity",
    description:
      "Logos, colour systems and brand guidelines that make your business look established from day one — and stay consistent everywhere.",
    tags: ["Logo", "Guidelines", "Naming"],
  },
  {
    number: "04",
    title: "Content Creation",
    description:
      "Scroll-stopping graphics, carousels, product shoots and copy written in your brand's voice, planned a month at a time.",
    tags: ["Graphics", "Copy", "Shoots"],
  },
  {
    number: "05",
    title: "Video Editing & Reels",
    description:
      "Fast-cut reels, ad videos and YouTube edits with captions, hooks and pacing built for retention and shares.",
    tags: ["Reels", "Ads", "YouTube"],
  },
  {
    number: "06",
    title: "Advertising Campaigns",
    description:
      "Meta and Google ad campaigns with sharp creative, tight targeting and weekly optimisation so every rupee works harder.",
    tags: ["Meta Ads", "Google Ads", "Retargeting"],
  },
];

export type Project = {
  id: string;
  title: string;
  category: "Branding" | "Social Media" | "Advertising" | "Content";
  image: string;
  summary: string;
  services: string[];
  placeholder: true;
};

/** EDIT ME: replace with your real projects (and set placeholder notes aside). */
export const projects: Project[] = [
  {
    id: "placeholder-branding-1",
    title: "Placeholder Project — Café Brand Identity",
    category: "Branding",
    image: "/images/work-branding.svg",
    summary:
      "EDIT ME: describe the real project here — the client's problem, what you designed, and the outcome you can honestly claim.",
    services: ["Logo", "Packaging", "Guidelines"],
    placeholder: true,
  },
  {
    id: "placeholder-social-1",
    title: "Placeholder Project — Fashion Label Socials",
    category: "Social Media",
    image: "/images/work-social.svg",
    summary:
      "EDIT ME: describe the real project here — content pillars, posting rhythm, and real numbers only if you can prove them.",
    services: ["Reels", "Content Calendar", "Community"],
    placeholder: true,
  },
  {
    id: "placeholder-ads-1",
    title: "Placeholder Project — Local Gym Ad Campaign",
    category: "Advertising",
    image: "/images/work-ads.svg",
    summary:
      "EDIT ME: describe the real campaign here — offer, targeting, creative angle, and verified results.",
    services: ["Meta Ads", "Landing Page", "Retargeting"],
    placeholder: true,
  },
  {
    id: "placeholder-content-1",
    title: "Placeholder Project — Restaurant Content Shoot",
    category: "Content",
    image: "/images/work-content.svg",
    summary:
      "EDIT ME: describe the real shoot here — what was produced and how the client used it across channels.",
    services: ["Photo Shoot", "Reels", "Menu Design"],
    placeholder: true,
  },
  {
    id: "placeholder-branding-2",
    title: "Placeholder Project — Startup Rebrand",
    category: "Branding",
    image: "/images/work-branding.svg",
    summary:
      "EDIT ME: describe the real rebrand here — old identity, new direction, and where it rolled out.",
    services: ["Strategy", "Identity", "Social Kit"],
    placeholder: true,
  },
  {
    id: "placeholder-social-2",
    title: "Placeholder Project — Salon Launch Campaign",
    category: "Social Media",
    image: "/images/work-social.svg",
    summary:
      "EDIT ME: describe the real launch here — teaser plan, opening offer, and honest outcomes.",
    services: ["Launch Plan", "Reels", "Influencer Outreach"],
    placeholder: true,
  },
];

export const whyChooseUs = [
  {
    title: "Creative thinking",
    description:
      "Ideas built to stop the scroll, not copy-paste templates your competitors are already running.",
  },
  {
    title: "Strategic marketing",
    description:
      "Every post and ad ties back to a goal — enquiries, bookings or sales — agreed before we start.",
  },
  {
    title: "Professional execution",
    description:
      "Planned calendars, on-time delivery and polished design that makes your brand look established.",
  },
  {
    title: "Consistent communication",
    description:
      "One point of contact, clear weekly updates and monthly reports you can actually understand.",
  },
  {
    title: "Result-oriented approach",
    description:
      "We track what matters, cut what doesn't work and double down on what brings customers.",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description:
      "We learn your business, audience and competitors, and audit your current presence.",
  },
  {
    step: "02",
    title: "Strategize",
    description:
      "You get a clear plan: channels, content pillars, offers and the numbers we'll aim for.",
  },
  {
    step: "03",
    title: "Create",
    description:
      "Design, copy and video produced in batches, reviewed with you before anything goes live.",
  },
  {
    step: "04",
    title: "Grow",
    description:
      "We publish, advertise, measure and refine every month so growth compounds.",
  },
];

/** EDIT ME: replace with real client testimonials (with permission). */
export const testimonials = [
  {
    quote:
      "EDIT ME — placeholder testimonial. Replace this with a real client's words about working with your agency.",
    name: "Client Name (placeholder)",
    role: "Owner, Local Business (placeholder)",
  },
  {
    quote:
      "EDIT ME — placeholder testimonial. A good one mentions a specific change: more enquiries, better content, faster replies.",
    name: "Client Name (placeholder)",
    role: "Founder, Startup (placeholder)",
  },
  {
    quote:
      "EDIT ME — placeholder testimonial. Keep it short, specific and honest — future clients can spot fake praise instantly.",
    name: "Client Name (placeholder)",
    role: "Director, Established Brand (placeholder)",
  },
];

export type Post = {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  body: string[];
};

/** EDIT ME: replace/extend with your own articles. */
export const posts: Post[] = [
  {
    id: "instagram-growth-local-business",
    title: "How a local business can actually grow on Instagram in 2026",
    category: "Social Media",
    readTime: "4 min read",
    excerpt:
      "Forget viral hacks. Here is the boring, reliable system we use for local brands: profile clarity, content pillars and one strong offer.",
    body: [
      "Most local businesses don't have a content problem — they have a clarity problem. A visitor lands on the profile and can't tell in three seconds what you sell, where you are, or how to buy. Fix the bio, highlights and pinned posts before you post anything new.",
      "Next, pick three content pillars and rotate them: proof (results, reviews, before/after), process (how you work, behind the scenes) and personality (the people behind the brand). That mix builds trust far faster than only posting offers.",
      "Finally, give people one clear next step. One offer, one link, one call to action repeated consistently beats five different promotions. Growth comes from repetition, not novelty.",
    ],
  },
  {
    id: "branding-before-ads",
    title: "Why your branding should come before your ad budget",
    category: "Branding",
    readTime: "3 min read",
    excerpt:
      "Ads amplify whatever people find when they click. If the brand looks inconsistent, you're paying to send people to a page they won't trust.",
    body: [
      "Advertising is an amplifier. It makes a strong brand grow faster — and it makes a weak brand fail in public, at your expense. Before spending on ads, check the basics: a clean logo, two or three consistent colours, readable fonts and photos that look like one business.",
      "Consistency is what makes a small business look established. When your Instagram, packaging, signage and website all match, customers assume you're bigger and more reliable than you are — in a good way.",
      "You don't need a huge rebrand. A one-page brand sheet and disciplined templates will carry you through your first serious ad campaigns.",
    ],
  },
  {
    id: "reels-that-sell",
    title: "Reels that sell: hooks, proof and one clear offer",
    category: "Content",
    readTime: "4 min read",
    excerpt:
      "Views don't pay rent. The reels that bring enquiries share three ingredients — here is how to structure yours.",
    body: [
      "The first two seconds decide everything. Open with the result, the problem or a surprising statement — never with your logo or 'hey guys'. Say the most interesting thing first, then explain it.",
      "Middle of the reel is proof: show the product working, the customer reacting, the before and after. People believe what they see far more than what you claim.",
      "End with exactly one action: comment a keyword, tap the link, visit the shop. Reels with one clear offer consistently outperform reels that ask for everything.",
    ],
  },
];
