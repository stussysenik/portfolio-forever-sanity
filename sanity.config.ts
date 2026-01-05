import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { codeInput } from '@sanity/code-input'
import { table } from '@sanity/table'
import { schemaTypes } from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'portfolio',

  projectId: 'py21y2h1',
  dataset: 'production',

  plugins: [structureTool(), visionTool(), codeInput(), table()],


  schema: {
    types: schemaTypes,
  },
})
