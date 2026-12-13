// @ts-check
import { defineConfig, fontProviders } from 'astro/config'

import netlify from '@astrojs/netlify'

import svelte from '@astrojs/svelte'

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Faculty Glyphic',
      weights: ['400'],
      cssVariable: '--font-serif',
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Funnel Sans',
      weights: ['300 800'],
      cssVariable: '--font-sans',
    },
  ],

  site: 'https://infinite.iamreeder.com',

  adapter: netlify({
    devFeatures: {
      environmentVariables: true,
      edgeFunctions: false,
      images: true,
    },
  }),

  trailingSlash: 'always',
  integrations: [svelte()],
})
