// Central site facts. Update these in one place.
export const site = {
  name: "Pourik",
  legalName: "POURIK",
  address: "Bangalore, India",
  locations: ["Bangalore, India", "London, UK"],
  upcomingLocations: ["USA"],
  email: "hello@pourik.com",
  url: "https://www.pourik.com",
  // Form submissions are delivered by FormSubmit (formsubmit.co) to this
  // endpoint. After activation, FormSubmit issues a random alias you can
  // swap in here to keep the email address out of the page source.
  formEndpoint: "https://formsubmit.co/ajax/hello@pourik.com",
  // Pourik has no social pages yet (no LinkedIn, Ranjan 20 Dec 2026).
  social: [] as { label: string; href: string }[],
};

// Shown in the footer on every page (Ranjan's wording, 21 Dec 2026).
export const brandThemeDisclaimer =
  "Pourik is a demonstration brand created by Yevorika to show how we build and present a brand across marketplaces. Pourik does not sell products and does not compete with any brand we work with. Product names, images and descriptions on this site are illustrative.";

