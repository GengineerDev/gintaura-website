import { defineField } from 'sanity'
import { requiredSafeText, safeText } from './rules'

const photoOptions = { accept: 'image/jpeg,image/png,image/webp' }

export const altField = defineField({
  name: 'alt',
  title: 'Describe what it shows',
  description: 'Read aloud to people who cannot see it. Example: "Rows of young malunggay trees".',
  type: 'string',
  validation: requiredSafeText,
})

export const captionField = defineField({
  name: 'caption',
  title: 'Caption (optional)',
  description: 'Shown under the photo or video.',
  type: 'string',
  validation: safeText,
})

type Hidden = (context: { parent?: { kind?: string } }) => boolean

export const photoField = (hidden?: Hidden) =>
  defineField({
    name: 'image',
    title: 'Photo',
    type: 'image',
    options: photoOptions,
    hidden,
    validation: (rule) =>
      rule.custom((value, { parent }) => {
        const isVideo = (parent as { kind?: string } | undefined)?.kind === 'video'
        return isVideo || value?.asset ? true : 'Please add a photo.'
      }),
  })

export const mobilePhotoField = defineField({
  name: 'mobileImage',
  title: 'Photo for phones (optional)',
  type: 'image',
  options: photoOptions,
  hidden: ({ document }) => document?.slot !== 'home.hero' || document?.kind === 'video',
})

/** Without `hidden`, the entry can only be a video. */
export const videoFields = (hidden?: Hidden) => {
  const isVideo = (parent: unknown) =>
    !hidden || (parent as { kind?: string } | undefined)?.kind === 'video'
  return [
    defineField({
      name: 'poster',
      title: 'Cover photo',
      description: 'Shown before the video plays. Use the same shape as the video.',
      type: 'image',
      options: photoOptions,
      hidden,
      validation: (rule) =>
        rule.custom((value, { parent }) =>
          !isVideo(parent) || value?.asset ? true : 'Please add a cover photo.',
        ),
    }),
    defineField({
      name: 'videoFile',
      title: 'Video file (MP4)',
      description: 'Best under 50 MB, so it plays well on mobile data.',
      type: 'file',
      options: { accept: 'video/mp4' },
      hidden,
      validation: (rule) =>
        rule.custom((value, { parent }) => {
          const link = (parent as { videoUrl?: string } | undefined)?.videoUrl
          return !isVideo(parent) || value?.asset || link
            ? true
            : 'Please add a video file, or a link below.'
        }),
    }),
    defineField({
      name: 'videoUrl',
      title: 'Or a direct link to an MP4 (optional)',
      description: 'A link to the video file itself. YouTube and Facebook links do not work here.',
      type: 'url',
      hidden,
      validation: (rule) => rule.uri({ scheme: ['https'] }),
    }),
    defineField({
      name: 'transcript',
      title: 'What is said in the video',
      description: 'Needed when anyone speaks. Visitors can open and read it.',
      type: 'text',
      rows: 5,
      hidden,
      validation: safeText,
    }),
  ]
}
