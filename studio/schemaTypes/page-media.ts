import { defineField, defineType } from 'sanity'
import { mediaSlots } from '../constants'
import { altField, captionField, mobilePhotoField, photoField, videoFields } from './media-fields'

export const pageMedia = defineType({
  name: 'pageMedia',
  title: 'Photo or video on a page',
  type: 'document',
  description:
    'Upload approved material only. Uploaded files can be opened by anyone with their address, even before you publish. Do not upload processing or production footage until it has been cleared.',
  fields: [
    defineField({
      name: 'slot',
      title: 'Where it appears',
      type: 'string',
      options: { list: mediaSlots },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'kind',
      title: 'Type',
      type: 'string',
      options: {
        list: [
          { value: 'photo', title: 'Photo' },
          { value: 'video', title: 'Video' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'photo',
      validation: (rule) => rule.required(),
    }),
    photoField(({ parent }) => parent?.kind === 'video'),
    mobilePhotoField,
    ...videoFields(({ parent }) => parent?.kind !== 'video'),
    altField,
    captionField,
    defineField({
      name: 'order',
      title: 'Position',
      description: 'Lower numbers come first. Most places show only the first item.',
      type: 'number',
      initialValue: 10,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: 'alt', slot: 'slot', image: 'image', poster: 'poster' },
    prepare: ({ title, slot, image, poster }) => ({
      title: title ?? 'New photo or video',
      subtitle: mediaSlots.find(({ value }) => value === slot)?.title,
      media: image ?? poster,
    }),
  },
})
