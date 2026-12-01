import { defineConfig } from 'orval'

export default defineConfig({
  mathup: {
    input: {
      // Mu.Api must be running (Development profile) when you run `pnpm api:generate`
      target: 'http://localhost:5123/openapi/v1.json',
    },
    output: {
      mode: 'tags-split',
      target: 'src/api/generated',
      schemas: 'src/api/generated/model',
      client: 'react-query',
      httpClient: 'fetch',
      clean: true,
    },
  },
})
