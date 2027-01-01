// Single place to edit the business details used across the whole website.
export const site = {
  name: "Sreenidhi Traders",
  shortName: "Sreenidhi Traders",
  tagline: "Known for Quality, Built on Trust.",
  established: 1989,
  phones: ["+91 9844471117", "+91 9986247399"], // replace with your 2nd number
  whatsapp: "919844471117", // digits only, with country code
  whatsappMessage: "Hello, I would like to know more about your products.",
  email: "sreenidhitraders@gmail.com",
  headOfficeAddress: {
    line1: "# 2/368 Bazar Road",
    line2: "Chikkaballapur, Karnataka 562101",
  },
  address: {
    line1: "Near ICICI Bank, B B Road, Chikkaballapur Rd",
    line2: "Chikkaballapur, Karnataka 562101",
  },
  hours: [
    { days: "Monday – Saturday", time: "8:30 AM – 7:00 PM" },
    { days: "Sunday", time: "9:00 AM – 11:00 AM" },
  ],
  headOfficeMapUrl:
    "https://www.google.com/maps/place/SREENIDHI+TRADERS/@13.4313552,77.7248601,17z/data=!3m1!4b1!4m6!3m5!1s0x3bb1eff41a3f2987:0x3b1e27a8137258e4!8m2!3d13.43135!4d77.727435!16s%2Fg%2F11h0c4nqj?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  mapEmbedQuery: "Near+ICICI+Bank,+B+B+Road,+Chikkaballapur,+Karnataka+562101",
} as const;

export const whatsappLink = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const inquiryWhatsAppLink = (details: {
  name: string;
  phone: string;
  email: string;
  message: string;
  productName?: string;
}) => {
  const topic = details.productName ? ` about ${details.productName}` : "";
  const lines = [
    `Hello ${site.name}, I have an enquiry${topic}.`,
    "",
    `Name: ${details.name.trim()}`,
    `Phone: ${details.phone.trim()}`,
    `Email: ${details.email.trim() || "Not provided"}`,
    `Requirement: ${details.message.trim()}`,
  ];

  return whatsappLink(lines.join("\n"));
};

export const telHref = (phone: string) =>
  `tel:${phone.replace(/[^+\d]/g, "")}`;

export const telLink = telHref(site.phones[0]);

export const productCategories = [
  "Cement",
  "Iron & Steel",
  "Paints & Coatings",
  "Plumbing",
  "Electricals",
  "Sanitaryware & Faucets",
  "Tile Adhesives",
  "Waterproofing",
  "White Cement",
  "Building Materials",
] as const;

export type ProductCategory = (typeof productCategories)[number];