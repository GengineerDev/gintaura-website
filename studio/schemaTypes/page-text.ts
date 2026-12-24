import { defineField, defineType } from 'sanity'
import { requiredSafeText, safeText } from './rules'

export const pageText = defineType({
  name: 'pageText',
  title: 'Story and farm text',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Where this appears', type: 'string', readOnly: true }),
    defineField({ name: 'heading', title: 'Heading', type: 'string', validation: requiredSafeText }),
    defineField({
      name: 'body',
      title: 'Text',
      description: 'Leave an empty line between paragraphs. With no text, the section stays hidden.',
      type: 'text',
      rows: 10,
      validation: safeText,
    }),
    defineField({
      name: 'visible',
      title: 'Show on the website',
      description: 'Turn on only after GINTAURA’s leadership has approved this text. Do not press Publish before then: published text can be read by others, even when hidden here.',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: 'name', visible: 'visible' },
    prepare: ({ title, visible }) => ({ title, subtitle: visible ? 'Shown' : 'Hidden' }),
  },
})
