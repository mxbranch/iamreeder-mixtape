// @ts-check
import { defineConfig, fontProviders } from 'astro/config'

import netlify from '@astrojs/netlify'

import svelte from '@astrojs/svelte'

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Captain Edward',
      cssVariable: '--font-serif',
      options: {
        variants: [
          {
            src: [
              './src/assets/fonts/regular.woff',
              './src/assets/fonts/regular.woff2',
            ],
            weight: 500,
            style: 'normal',
          },
          {
            src: [
              './src/assets/fonts/bold.woff',
              './src/assets/fonts/bold.woff2',
            ],
            weight: 700,
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Figtree',
      weights: ['100 900'],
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
