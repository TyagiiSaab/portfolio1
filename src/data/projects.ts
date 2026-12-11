/* ============================================================
   CENTRAL PROJECT DATA — the single place to edit projects.
   - status: "concept" | "demo" | "live"
     "live" ONLY when a verified public URL exists in liveUrl.
   - screenshots: real captures live in public/shots/ and are
     produced by `npm run shots` (see scripts/capture.mjs).
     src is a path relative to the site root, e.g.
     "shots/restaurant-home.webp" — the base URL is prepended
     when the image is rendered. Never invent screenshots.
   - features are split into working / visual / planned so the
     site never claims functionality that does not exist.
   ============================================================ */

export type ProjectStatus = "concept" | "demo" | "live";

export interface ProjectScreenshot {
  /** "placeholder" renders a clearly labelled placeholder panel. */
  kind: "placeholder" | "image";
  /**
   * Path relative to the site root, e.g. "shots/restaurant-home.webp".
   * The base URL is prepended at render time.
   */
  src?: string;
  alt: string;
  /** How the frame is presented. Defaults to a desktop viewport. */
  device?: "desktop" | "mobile";
}

export interface Project {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  objective: string;
  approach: string;
  features: {
    working: string[];
    visual: string[];
    planned: string[];
  };
  screenshots: ProjectScreenshot[];
  status: ProjectStatus;
  liveUrl?: string;
  repositoryUrl?: string;
  accentLetter: string;
}

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  concept: "Concept",
  demo: "Demo in progress",
  live: "Live demo",
};

function image(
  src: string,
  alt: string,
  device: "desktop" | "mobile" = "desktop",
): ProjectScreenshot {
  return { kind: "image", src, alt, device };
}

export const projects: Project[] = [
  {
    id: "aurelia-estates",
    name: "Aurelia Estates",
    category: "Real estate",
    tagline: "A quieter kind of luxury for a Mumbai property agency.",
    description:
      "A four-page demo for a fictional Mumbai real-estate agency built on a quiet-luxury direction: charcoal and cream, brass accents, an elegant serif display face and slow, restrained motion. Every listing is invented, and the site says so.",
    objective:
      "Make high-net-worth buyers, sellers and NRI investors feel the agency deals only in prime Mumbai addresses, then make starting a private conversation effortless.",
    approach:
      "A reserved palette and generous whitespace put the residences first. A filterable collection with guide prices and status badges does the selling, while enquiry and WhatsApp calls stay visible on every page.",
    features: {
      working: [
        "Four-page structure: home, residences, the house, contact",
        "Filterable collection of six residences with a live count",
        "Enquiry form with inline validation and a demo success state",
        "Responsive nav with a full-screen mobile menu and Escape to close",
        "WhatsApp, phone, email, Instagram and map links",
      ],
      visual: [
        "Cormorant Garamond and Inter type pairing",
        "Property photography under one unifying warm grade",
        "Scroll reveals with a reduced-motion fallback",
      ],
      planned: [
        "Connect the enquiry form to email or a CRM",
        "Individual residence detail pages",
        "Replace the stylised map with a live embed",
      ],
    },
    screenshots: [
      image("shots/aurelia-home.webp", "Aurelia Estates — home page"),
      image(
        "shots/aurelia-projects.webp",
        "Aurelia Estates — filterable residences collection",
      ),
      image("shots/aurelia-mobile.webp", "Aurelia Estates — mobile view", "mobile"),
    ],
    status: "live",
    liveUrl: "https://tyagiisaab.github.io/aurelia-estates/",
    accentLetter: "A",
  },
  {
    id: "basalt-athletic",
    name: "Basalt Athletic",
    category: "Fitness / Sport",
    tagline: "A members' strength club that sells coaching, not treadmills.",
    description:
      "A four-page demo for a fictional members' strength and conditioning club in Lower Parel. Editorial spacing, dense data rows and a single clay accent make it read like a ₹12,500-a-month room, not a gym chain.",
    objective:
      "Book trials from Mumbai professionals who train seriously and distrust hype, by making the coaching, the timetable and the price feel exact rather than aspirational.",
    approach:
      "Real numbers, a capped-membership story and a weekly timetable replace gym clichés. Every section — hero, programmes, timetable, contact — points at one action: book a trial.",
    features: {
      working: [
        "Four-page structure: home, training, the studio, contact",
        "Weekly timetable with seven keyboard-operable day tabs",
        "Five programme sections with session length and cap",
        "Trial form with inline validation and focus to the first error",
        "Fixed header that turns solid on scroll, plus a full-screen mobile menu",
      ],
      visual: [
        "Basalt, limestone and clay palette with Archivo and Instrument Serif",
        "Numbered editorial sections and thin rules",
        "Desaturated photography under one warm grade",
      ],
      planned: [
        "Connect the trial form to email or a booking system",
        "Membership payments online",
        "Replace the drawn map with a live embed",
      ],
    },
    screenshots: [
      image("shots/basalt-home.webp", "Basalt Athletic — home page"),
      image("shots/basalt-training.webp", "Basalt Athletic — training programme section"),
      image("shots/basalt-mobile.webp", "Basalt Athletic — mobile view", "mobile"),
    ],
    status: "live",
    liveUrl: "https://tyagiisaab.github.io/basalt-athletic/",
    accentLetter: "B",
  },
  {
    id: "restaurant",
    name: "Restaurant Website",
    category: "Restaurant / Hospitality",
    tagline: "Menu, story and reservations in one clear visit.",
    description:
      "A website concept for a restaurant that presents the menu, the story of the place and the essential visit details — hours, location and how to book a table.",
    objective:
      "Give diners everything they need to choose the restaurant: what food is served, what the place feels like, and how to visit — without digging through cluttered pages.",
    approach:
      "A small set of focused pages — home, menu, about and contact — with the menu easy to scan on a phone and the booking details always one tap away.",
    features: {
      working: [
        "Multi-page structure with clear navigation",
        "Menu organised into scannable sections",
        "Responsive layout for phones, tablets and desktops",
      ],
      visual: [
        "Dish photography areas and menu styling",
        "Opening-hours and location presentation",
      ],
      planned: ["Online table-booking integration"],
    },
    screenshots: [
      image("shots/restaurant-home.webp", "Restaurant website — home page"),
      image("shots/restaurant-menu.webp", "Restaurant website — menu section"),
      image(
        "shots/restaurant-mobile.webp",
        "Restaurant website — mobile view",
        "mobile",
      ),
    ],
    status: "live",
    liveUrl: "https://tyagiisaab.github.io/restaurant/",
    accentLetter: "R",
  },
  {
    id: "school",
    name: "School Website",
    category: "Education",
    tagline: "Admissions and information parents can actually find.",
    description:
      "A website concept for a school that organises admissions, academics, facilities and notices so parents and students can find information quickly.",
    objective:
      "Replace scattered notices and word-of-mouth with one organised place for everything a parent needs: admissions, programmes, staff and announcements.",
    approach:
      "A page-per-topic structure — admissions, academics, faculty, gallery and contact — with notices surfaced on the home page so updates are hard to miss.",
    features: {
      working: [
        "Multi-page structure with clear navigation",
        "Admissions and programme information pages",
        "Notices and announcements section",
        "Responsive layout for phones, tablets and desktops",
      ],
      visual: ["Campus gallery presentation", "Faculty and staff listing layout"],
      planned: ["Online admission enquiry form backend"],
    },
    screenshots: [
      image("shots/school-home.webp", "School website — home page"),
      image("shots/school-academics.webp", "School website — academics page"),
      image("shots/school-mobile.webp", "School website — mobile view", "mobile"),
    ],
    status: "live",
    liveUrl: "https://tyagiisaab.github.io/web/",
    accentLetter: "S",
  },
  {
    id: "salon",
    name: "Salon Website",
    category: "Beauty / Personal care",
    tagline: "Services, pricing and booking without the phone tag.",
    description:
      "A website concept for a salon that showcases services and pricing clearly and makes it simple for customers to request an appointment.",
    objective:
      "Turn casual browsers into bookings by presenting services, prices and stylist work clearly, with appointment requests that take seconds.",
    approach:
      "Service-first pages with transparent pricing, a visual gallery of work, and appointment details reachable from every section of the site.",
    features: {
      working: [
        "Services and pricing pages",
        "Gallery layout for showcasing work",
        "Appointment request details on every page",
        "Responsive layout for phones, tablets and desktops",
      ],
      visual: ["Before/after style gallery presentation", "Brand and colour styling"],
      planned: ["Online appointment booking integration"],
    },
    screenshots: [
      image("shots/salon-home.webp", "Salon website — home page"),
      image("shots/salon-services.webp", "Salon website — services section"),
      image("shots/salon-mobile.webp", "Salon website — mobile view", "mobile"),
    ],
    status: "live",
    liveUrl: "https://tyagiisaab.github.io/salon/",
    accentLetter: "S",
  },
  {
    id: "clinic",
    name: "Clinic Website",
    category: "Healthcare",
    tagline: "Trust, timings and directions for new patients.",
    description:
      "A website concept for a clinic that helps new patients understand the services offered, the doctor's timings and how to reach or contact the clinic.",
    objective:
      "Reduce uncertainty for first-time patients: who the doctor is, what is treated, when the clinic is open, and how to get there or get in touch.",
    approach:
      "Calm, readable pages — services, doctor profile, timings and contact — with the phone number and directions prominent on every screen.",
    features: {
      working: [
        "Services and specialisations pages",
        "Doctor profile and timings presentation",
        "Contact and directions section",
        "Responsive layout for phones, tablets and desktops",
      ],
      visual: ["Timings and schedule presentation", "Patient information layout"],
      planned: ["Online appointment request system"],
    },
    screenshots: [
      image("shots/clinic-home.webp", "Clinic website — home page"),
      image("shots/clinic-services.webp", "Clinic website — services page"),
      image("shots/clinic-mobile.webp", "Clinic website — mobile view", "mobile"),
    ],
    status: "live",
    liveUrl: "https://tyagiisaab.github.io/clinic/",
    accentLetter: "C",
  },
  {
    id: "handloom",
    name: "Handloom Industry Website",
    category: "Textiles / Manufacturing",
    tagline: "Craft and catalogue for a heritage business.",
    description:
      "A website concept for a handloom business that presents the craft, the product range and business contact details for buyers and partners.",
    objective:
      "Give a traditional craft business a credible online presence: show the products, tell the story of the craft, and make trade enquiries easy.",
    approach:
      "Product-range pages with clear categories, a story section for the craft heritage, and prominent trade-contact details for buyers.",
    features: {
      working: [
        "Product range organised by category",
        "Craft story and heritage section",
        "Trade enquiry contact details",
        "Responsive layout for phones, tablets and desktops",
      ],
      visual: ["Product catalogue presentation", "Craft photography areas"],
      planned: ["Product enquiry form backend"],
    },
    screenshots: [
      image("shots/handloom-home.webp", "Handloom website — home page"),
      image("shots/handloom-craft.webp", "Handloom website — craft section"),
      image("shots/handloom-mobile.webp", "Handloom website — mobile view", "mobile"),
    ],
    status: "live",
    liveUrl: "https://tyagiisaab.github.io/handloom/",
    accentLetter: "H",
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

/** The four projects featured on the home page. */
export const featuredIds = [
  "aurelia-estates",
  "basalt-athletic",
  "restaurant",
  "school",
];
