import type { BusinessDetails } from "@/features/content/types";

/** Contact details and social links. Leave anything unconfirmed as null. */
export const business: BusinessDetails = {
  tagline: "Nature’s Value, Everyday.",
  shortDescription: "Filipino Natural Products",
  socialHandle: "@gintaura.ph",
  social: {
    // The shorter facebook.com/gintaura.ph is planned but not active yet.
    facebook: "https://www.facebook.com/people/Gintaura/61597663545557/",
    instagram: "https://www.instagram.com/gintaura.ph",
    tiktok: null,
  },
  contact: {
    phone: null,
    // Change to hello@gintaura.com once that inbox works.
    email: "gintaura.ph@gmail.com",
    address: null,
  },
};
