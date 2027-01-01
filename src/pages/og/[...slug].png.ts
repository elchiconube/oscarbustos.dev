import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { pages } from '@/data/pages';
import { renderOgImage, type OgImageOptions } from '@/lib/og';

export const getStaticPaths = (async () => {
  const posts = await getCollection('blog');

  return [
    {
      params: { slug: 'home' },
      props: { title: 'Oscar Bustos', description: 'Staff Frontend Developer' },
    },
    ...Object.entries(pages).map(([slug, props]) => ({ params: { slug }, props })),
    ...posts.map((post) => ({
      params: { slug: `blog/${post.id}` },
      props: { title: post.data.title },
    })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute<OgImageOptions> = async ({ props }) => {
  const png = await renderOgImage(props);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
