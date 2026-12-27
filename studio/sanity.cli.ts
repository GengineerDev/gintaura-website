import { defineCliConfig } from 'sanity/cli'
import { dataset, projectId } from './project'

export default defineCliConfig({
  api: { projectId, dataset },
  // Keeps every deployment at https://gintaura.sanity.studio
  deployment: { appId: 'i5fyyj7uga4e2m2v6a334laj' },
})
