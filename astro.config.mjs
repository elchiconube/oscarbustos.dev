// astro.config.mjs
// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import path from 'path';
import react from '@astrojs/react';
import browserslist from 'browserslist';
import { browserslistToTargets } from 'lightningcss';

/* Safari/iOS < 18 necesitan prefijos (-webkit-backdrop-filter, -webkit-background-clip: text,
   -webkit-mask-image…) y Safari < 16.5 no entiende CSS nesting: Lightning CSS los genera. */
const cssTargets = browserslistToTargets(
  browserslist('defaults, safari >= 15, ios_saf >= 15')
);

// https://astro.build/config
export default defineConfig({
  output: 'static',

  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover'
  },

  /* 'always' hace que en dev rutas sin barra final (/workout) den 404; 'ignore' acepta ambas. */
  trailingSlash: 'ignore',
  site: 'https://oscarbustos.dev',

  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Nunito',
      cssVariable: '--nunito-font',
      weights: ['200 1000'],
      styles: ['normal'],
      fallbacks: ['sans-serif']
    },
    {
      provider: fontProviders.google(),
      name: 'Fraunces',
      cssVariable: '--fraunces-font',
      weights: ['100 900'],
      styles: ['normal', 'italic'],
      fallbacks: ['serif']
    }
  ],

  integrations: [
    mdx(),
    sitemap(),
    react()
  ],

  vite: {
    css: {
      transformer: 'lightningcss',
      lightningcss: {
        targets: cssTargets
      }
    },
    build: {
      cssMinify: 'lightningcss',
      /* El minificador usa este target (no css.lightningcss.targets): sin él elimina los prefijos -webkit- */
      cssTarget: ['safari15', 'ios15', 'chrome111', 'edge111', 'firefox114'],
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true
        }
      }
    },
    resolve: {
      alias: {
        '@': path.resolve('./src')
      },
      // Una sola copia de React (evita useContext/useState null con @phosphor-icons/react)
      dedupe: ['react', 'react-dom']
    },
    ssr: {
      noExternal: ['@phosphor-icons/react']
    }
  },

  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp'
    },
    domains: ['oscarbustos.dev']
  }
});