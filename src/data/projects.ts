/* ============================================================
   CENTRAL PROJECT DATA — the single place to edit projects.
   - status: "concept" | "demo" | "live"
     "live" ONLY when a verified public URL exists in liveUrl.
   - screenshots: replace each `placeholder: true` entry with
     { src: "/shots/<file>.png", alt: "..." } when real
     screenshots are available. Never invent screenshots.
   - features are split into working / visual / planned so the
     site never claims functionality that does not exist.
   ============================================================ */

export type ProjectStatus = "concept" | "demo" | "live";

export interface ProjectScreenshot {
  /** "placeholder" renders a clearly labelled placeholder panel. */
  kind: "placeholder" | "image";
  src?: string;
  alt: string;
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

function shot(alt: string): ProjectScreenshot {
  return { kind: "placeholder", alt };
}

export const projects: Project[] = [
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
      shot("Restaurant website — home page screenshot placeholder"),
      shot("Restaurant website — menu page screenshot placeholder"),
      shot("Restaurant website — mobile view screenshot placeholder"),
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
      shot("School website — home page screenshot placeholder"),
      shot("School website — admissions page screenshot placeholder"),
      shot("School website — mobile view screenshot placeholder"),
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
      shot("Salon website — home page screenshot placeholder"),
      shot("Salon website — services page screenshot placeholder"),
      shot("Salon website — mobile view screenshot placeholder"),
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
      shot("Clinic website — home page screenshot placeholder"),
      shot("Clinic website — services page screenshot placeholder"),
      shot("Clinic website — mobile view screenshot placeholder"),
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
      shot("Handloom website — home page screenshot placeholder"),
      shot("Handloom website — products page screenshot placeholder"),
      shot("Handloom website — mobile view screenshot placeholder"),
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
export const featuredIds = ["restaurant", "school", "salon", "clinic"];
