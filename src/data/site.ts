/* Central site configuration. Edit values here — components read from this file. */

export const site = {
  name: "Vashu Tyagi",
  shortName: "VT",
  role: "Freelance Web Developer",
  email: "vashubhardwaj60@gmail.com",
  phoneDisplay: "+91 74000 00828",
  /** Set to false to hide the availability badge in the hero. */
  availableForProjects: true,
  availabilityLabel: "Available for freelance projects",
} as const;

export const whatsappMessage =
  "Hi Vashu, I came across your portfolio and would like to discuss a website project.";

export const whatsappUrl = `https://wa.me/917400000828?text=${encodeURIComponent(
  whatsappMessage,
)}`;

export const mailtoUrl = `mailto:${site.email}`;

/**
 * Gmail web composer — works in any browser without requiring
 * a registered desktop mail app (where mailto: silently does nothing).
 */
export function gmailCompose(subject = "", body = ""): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: site.email,
  });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export const websiteTypes = [
  "Restaurant website",
  "School website",
  "Salon website",
  "Clinic website",
  "Real estate website",
  "Gym / fitness website",
  "Handloom / Industry website",
  "Other business website",
  "Website redesign",
] as const;
