export interface PageMeta {
  title: string;
  description: string;
  /** Portada (ruta dentro de public/) que se dibuja sobre el orbe de la imagen para compartir. */
  cover?: string;
}

/**
 * Título y descripción de cada página, indexados por su ruta.
 * Alimentan las metaetiquetas (MainLayout) y la imagen para compartir (/og/<ruta>.png).
 */
export const pages: Record<string, PageMeta> = {
  about: {
    title: 'About',
    description: 'Training, mountains, family and the books on my shelf: life beyond the code.',
  },
  blog: {
    title: 'Blog',
    description: 'Articles on React, frontend architecture, performance and working with AI.',
  },
  books: {
    title: 'Claude Code: guía no oficial',
    description: 'Cómo dirigir a un agente de código sin perder el control (ni la cabeza).',
    cover: 'claude-code-cover.webp',
  },
  experience: {
    title: 'Experience',
    description: 'Over 14 years building frontend products, platforms and teams.',
  },
  projects: {
    title: 'Projects',
    description: 'Products, platforms and side projects I have designed and built.',
  },
  timeline: {
    title: 'Timeline',
    description: 'My professional career, year by year.',
  },
  'projects/abc': {
    title: 'ABC',
    description: "Digital products for some of Spain's leading media outlets at Vocento.",
  },
  'projects/badger': {
    title: 'Badger',
    description: 'White-label SEO reports for digital agencies and freelancers.',
  },
  'projects/bento': {
    title: 'Bento',
    description: 'An open-source React component library for consistent interfaces.',
  },
  'projects/bts': {
    title: 'BTS',
    description: 'A knowledge management platform to organize and find critical information.',
  },
  'projects/cinera': {
    title: 'Ciñera',
    description: 'A live camera feed of my village, with zero ongoing infrastructure costs.',
  },
  'projects/faedodigital': {
    title: 'Faedo Digital',
    description: 'A small digital agency helping rural businesses grow online.',
  },
  'projects/fcm': {
    title: 'FCM',
    description: 'A corporate travel management platform trusted by global brands.',
  },
  'projects/fitsnacks': {
    title: 'FitSnacks',
    description: 'A native mobile app built with React Native and Expo, ready to work offline.',
  },
  'projects/mdi': {
    title: 'mDI',
    description: 'marketgoo Domain Intelligence: domain data extracted and analyzed at scale.',
  },
  'projects/palabruki': {
    title: 'Palabruki',
    description: 'A free daily word game for the whole family, in Spanish and English.',
  },
  'projects/pulse': {
    title: 'Pulse',
    description: 'Data and tools to evaluate real estate investment opportunities.',
  },
  'projects/robotstxt': {
    title: 'Robots.txt',
    description: 'An open-source generator to control how crawlers and AI bots use your site.',
  },
  'projects/sprint-meme-awards': {
    title: 'Sprint Meme Awards',
    description: 'Meme competitions with real-time voting to gamify engineering sprints.',
  },
  'projects/topdelmes': {
    title: 'Topdelmes',
    description: 'Automated daily rankings of the most popular series and movies on streaming.',
  },
};

/** Clave de `pages` para una ruta: sin barras en los extremos ni número de paginación (/blog/2/ → blog). */
export const pageKey = (pathname: string) => pathname.replace(/^\/|\/$/g, '').replace(/\/\d+$/, '');
