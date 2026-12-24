import { defineArrayMember, defineField, defineType } from 'sanity'
import { altField, captionField, photoField, videoFields } from './media-fields'
import { requiredSafeText, safeText } from './rules'

export const productPhoto = defineType({
  name: 'productPhoto',
  title: 'Photo',
  type: 'object',
  fields: [photoField(), altField, captionField],
  preview: { select: { title: 'alt', media: 'image' } },
})

export const productVideo = defineType({
  name: 'productVideo',
  title: 'Video',
  type: 'object',
  fields: [...videoFields(), altField, captionField],
  preview: { select: { title: 'alt', media: 'poster' } },
})

const detail = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: 'text',
    rows: 4,
    group: 'details',
    validation: safeText,
  })

const statusTitles: Record<string, string> = {
  hidden: 'Hidden',
  comingSoon: 'Coming Soon',
  published: 'Full details',
}

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  groups: [
    { name: 'basics', title: 'Basics', default: true },
    { name: 'photos', title: 'Photos and videos' },
    { name: 'details', title: 'Price and details' },
  ],
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', group: 'basics', validation: requiredSafeText }),
    defineField({
      name: 'slug',
      title: 'Web address',
      description: 'The last part of the page address. Do not change it later: ads and shared links would stop working.',
      type: 'slug',
      group: 'basics',
      options: { source: 'name', maxLength: 60 },
      validation: (rule) =>
        rule.required().custom((value) =>
          !value?.current || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value.current)
            ? true
            : 'Use small letters, numbers and single hyphens only.',
        ),
    }),
    defineField({ name: 'category', title: 'Category', type: 'string', group: 'basics', validation: safeText }),
    defineField({
      name: 'shortDescription',
      title: 'Short description',
      description: 'One sentence, shown on product cards.',
      type: 'string',
      group: 'basics',
      validation: requiredSafeText,
    }),
    defineField({
      name: 'status',
      title: 'What visitors see',
      type: 'string',
      group: 'basics',
      options: {
        list: [
          { value: 'hidden', title: 'Hidden: not on the website' },
          { value: 'comingSoon', title: 'Coming Soon: name, short description and photos only' },
          { value: 'published', title: 'Full details: price, sizes and all information' },
        ],
        layout: 'radio',
      },
      initialValue: 'hidden',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'detailsApproved',
      title: 'The price, label, claims and regulatory details have been approved',
      description: 'Without this, "Full details" still shows as Coming Soon.',
      type: 'boolean',
      group: 'basics',
      initialValue: false,
      validation: (rule) =>
        rule.custom((value, { document }) =>
          document?.status !== 'published' || value === true
            ? true
            : 'Confirm approval before choosing "Full details".',
        ),
    }),
    defineField({
      name: 'order',
      title: 'Position',
      description: 'Lower numbers come first.',
      type: 'number',
      group: 'basics',
      initialValue: 100,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'gallery',
      title: 'Photos and videos',
      description: 'Square works best. The first one is the main photo. Upload final, approved packaging only.',
      type: 'array',
      group: 'photos',
      of: [defineArrayMember({ type: 'productPhoto' }), defineArrayMember({ type: 'productVideo' })],
    }),
    defineField({
      name: 'sizes',
      title: 'Sizes and prices',
      description: 'Do not press Publish with unconfirmed prices or details: published entries can be read by others, even while the product is Coming Soon.',
      type: 'array',
      group: 'details',
      of: [
        defineArrayMember({
          name: 'size',
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Size name', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'quantity', title: 'Number of pieces', type: 'string' }),
            defineField({ name: 'netWeight', title: 'Net weight', type: 'string' }),
            defineField({ name: 'packaging', title: 'Packaging', type: 'string' }),
            defineField({
              name: 'price',
              title: 'Price in pesos',
              description: 'Leave empty if not confirmed.',
              type: 'number',
              validation: (rule) => rule.positive().precision(2),
            }),
          ],
          preview: {
            select: { title: 'label', price: 'price' },
            prepare: ({ title, price }) => ({ title, subtitle: price ? `₱${price}` : 'No price yet' }),
          },
        }),
      ],
    }),
    defineField({
      name: 'availability',
      title: 'Availability',
      type: 'string',
      group: 'details',
      options: {
        list: [
          { value: 'inStock', title: 'Available' },
          { value: 'outOfStock', title: 'Out of stock' },
        ],
      },
    }),
    detail('description', 'Full description', 'Leave an empty line between paragraphs.'),
    detail('ingredients', 'Ingredients', 'One per line, exactly as on the label.'),
    detail('directions', 'Directions for use'),
    detail('storage', 'Storage'),
    // Safety and regulatory text may need medical words, so it is not checked for them.
    defineField({ name: 'precautions', title: 'Warnings and precautions', type: 'text', rows: 4, group: 'details' }),
    defineField({ name: 'regulatoryInformation', title: 'Regulatory information', type: 'text', rows: 4, group: 'details' }),
    detail('shippingInformation', 'Shipping information', 'Confirmed fees and delivery times only.'),
  ],
  orderings: [{ title: 'Position', name: 'position', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'name', status: 'status', media: 'gallery.0.image' },
    prepare: ({ title, status, media }) => ({ title, subtitle: statusTitles[status], media }),
  },
})
