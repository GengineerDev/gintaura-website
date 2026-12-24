import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { dataset, projectId } from './project'
import { schemaTypes } from './schemaTypes'
import { structure } from './structure'

/** The website has a fixed place for each of these, so none can be added or removed. */
const fixedTypes = ['businessDetails', 'pageText']
const fixedActions = ['publish', 'discardChanges', 'restore']

export default defineConfig({
  name: 'default',
  title: 'GINTAURA',
  projectId,
  dataset,
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(({ schemaType }) => !fixedTypes.includes(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      fixedTypes.includes(schemaType)
        ? actions.filter(({ action }) => action && fixedActions.includes(action))
        : actions,
  },
})
