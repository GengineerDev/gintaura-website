import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('GINTAURA website')
    .items([
      S.documentTypeListItem('product').title('Products'),
      S.documentTypeListItem('pageMedia').title('Photos and videos on pages'),
      S.documentTypeListItem('pageText').title('Story and farm text'),
      S.documentTypeListItem('faq').title('FAQs'),
      S.divider(),
      S.listItem()
        .id('businessDetails')
        .title('Contact and social links')
        .child(S.document().schemaType('businessDetails').documentId('businessDetails')),
    ])
