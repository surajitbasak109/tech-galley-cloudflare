import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPublishedNews } from '@/lib/news';

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('RSS requires a configured site URL.');
  const articles = await getPublishedNews();
  return rss({
    site,
    title: 'TechGalley',
    description: 'Developer-focused news and insight.',
    items: articles.map(({ id, data }) => ({
      title: data.title,
      description: data.summary,
      pubDate: data.date,
      link: `/news/${id}/`,
    })),
  });
};
