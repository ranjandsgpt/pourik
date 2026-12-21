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

// Shown in the footer and on the home page (Ranjan, 21 Dec 2026).
export const brandThemeDisclaimer =
  "Pourik is a brand theme created by Yevorika to help the brands we work with understand what we do. Products and pictures on this site are for illustration.";

// What Pourik makes. Only list product lines Ranjan has confirmed.
// No product names, prices or reviews until products go on sale.
export const collections = [
  {
    name: "Tumblers",
    line: "Custom tumblers with handle, lid and straw.",
    img: "/media/tumbler.jpg",
    alt: "Lilac Pourik tumbler with a handle and straw beside a plant",
  },
  {
    name: "Bottles",
    line: "Bottles for the trail, the gym and the commute.",
    img: "/media/bottle.jpg",
    alt: "Black Pourik bottle on a rock above a mountain lake",
  },
  {
    name: "Home decor",
    line: "Candles and coasters for a calm shelf.",
    img: "/media/decor.jpg",
    alt: "Pourik candle and coasters on a wooden shelf next to a vase",
  },
  {
    name: "Gifts",
    line: "Pourik pieces, boxed and ready to give.",
    img: "/media/gifts.jpg",
    alt: "Pourik gift box with a tumbler, bottle and candle",
  },
];
