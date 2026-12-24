import { defineField, defineType } from 'sanity'

const socialField = (name: string, title: string, hosts: string[], description?: string) =>
  defineField({
    name,
    title,
    description,
    type: 'url',
    group: 'social',
    validation: (rule) =>
      rule.uri({ scheme: ['https'] }).custom((value?: string) => {
        if (!value) return true
        try {
          const { hostname, pathname } = new URL(value)
          const host = hostname.replace(/^(www|m)\./, '')
          return hosts.includes(host) && pathname.length > 1
            ? true
            : `This must be the address of our page on ${title}.`
        } catch {
          return 'Please paste the full address, starting with https://'
        }
      }),
  })

export const businessDetails = defineType({
  name: 'businessDetails',
  title: 'Contact and social links',
  type: 'document',
  groups: [
    { name: 'social', title: 'Social media', default: true },
    { name: 'contact', title: 'Contact details' },
  ],
  fields: [
    socialField(
      'facebook',
      'Facebook',
      ['facebook.com', 'fb.com'],
      'Leave empty to hide the button. Only change this once the new address opens correctly.',
    ),
    socialField('instagram', 'Instagram', ['instagram.com'], 'Leave empty to hide the button.'),
    socialField(
      'tiktok',
      'TikTok',
      ['tiktok.com'],
      'Leave empty until the official account is open. The button stays hidden.',
    ),
    defineField({
      name: 'phone',
      title: 'Phone number',
      description: 'Leave empty to hide it. Contact details are public once published.',
      type: 'string',
      group: 'contact',
      validation: (rule) =>
        rule.regex(/^[+\d][\d\s()-]{6,20}$/, { name: 'phone number' }).error('Example: 0917 123 4567'),
    }),
    defineField({
      name: 'email',
      title: 'Email address',
      type: 'string',
      group: 'contact',
      validation: (rule) => rule.email().error('Please check the email address.'),
    }),
    defineField({ name: 'address', title: 'Address', type: 'string', group: 'contact' }),
  ],
  preview: { prepare: () => ({ title: 'Contact and social links' }) },
})
