/**
 * Everything the website reads from Sanity, in one request. Policies, tracking,
 * the contact form and ordering are left out on purpose: editors cannot change
 * them, because the website never asks Sanity about them.
 */
const image = `{
  "url": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height
}`;

const media = `
  alt,
  caption,
  transcript,
  videoUrl,
  "image": image${image},
  "mobileImage": mobileImage${image},
  "poster": poster${image},
  "videoFile": videoFile.asset->url
`;

export const contentQuery = `{
  "business": *[_type == "businessDetails" && _id == "businessDetails"][0]{
    phone, email, address, facebook, instagram, tiktok
  },
  "pageText": *[_type == "pageText"]{ _id, heading, body, visible },
  "faqs": *[_type == "faq"] | order(order asc, _id asc){ question, answer, visible },
  "products": *[_type == "product"] | order(order asc, _id asc){
    _id, _createdAt, name, "slug": slug.current, category, shortDescription, status,
    detailsApproved, availability, description, ingredients, directions, storage,
    precautions, regulatoryInformation, shippingInformation,
    "sizes": sizes[]{ _key, label, quantity, netWeight, packaging, price },
    "gallery": gallery[]{ _key, _type, ${media} }
  },
  "media": *[_type == "pageMedia"] | order(order asc, _id asc){
    _id, _createdAt, slot, kind, ${media}
  }
}`;
