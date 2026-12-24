import type { SchemaTypeDefinition } from 'sanity'
import { businessDetails } from './business-details'
import { faq } from './faq'
import { pageMedia } from './page-media'
import { pageText } from './page-text'
import { product, productPhoto, productVideo } from './product'

export const schemaTypes: SchemaTypeDefinition[] = [
  product,
  productPhoto,
  productVideo,
  pageMedia,
  pageText,
  faq,
  businessDetails,
]
