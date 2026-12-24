import { defineField, defineType } from 'sanity'
import { requiredSafeText, safeText } from './rules'

export const faq = defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    defineField({ name: 'question', title: 'Question', type: 'string', validation: requiredSafeText }),
    defineField({
      name: 'answer',
      title: 'Answer',
      description: 'With no answer, the question stays hidden.',
      type: 'text',
      rows: 5,
      validation: safeText,
    }),
    defineField({ name: 'visible', title: 'Show on the website', type: 'boolean', initialValue: false }),
    defineField({
      name: 'order',
      title: 'Position',
      description: 'Lower numbers come first.',
      type: 'number',
      initialValue: 100,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: 'question', visible: 'visible' },
    prepare: ({ title, visible }) => ({ title, subtitle: visible ? 'Shown' : 'Hidden' }),
  },
})
