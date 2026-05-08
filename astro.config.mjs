import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

import react from '@astrojs/react';

export default defineConfig({
  output: 'server',

  adapter: cloudflare({
    //Allows to use wrangelr to acess KEY_BIINDINGS into Astro endpoint
    platformProxy: {
      enabled: true
    }
  }),

  integrations: [react()]
});