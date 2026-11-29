import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPublishedNews } from '@/lib/news';
import { getPublishedReviews } from '@/lib/reviews';

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('RSS requires a configured site URL.');
  const articles = await getPublishedNews();
  const reviews = await getPublishedReviews();
  const items = [
    ...articles.map(({ id, data }) => ({
      title: data.title,
      description: data.summary,
      pubDate: data.date,
      link: `/news/${id}/`,
      categories: [data.category],
    })),
    ...reviews.map(({ id, data }) => ({
      title: `${data.title} review`,
      description: data.summary,
      pubDate: new Date(`${data.date}T00:00:00.000Z`),
      link: `/tools/${id}/`,
      categories: ['tool-review', data.category],
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
  return rss({
    site,
    title: 'TechGalley',
    description: 'Developer-focused news, tool reviews, and practical learning exercises.',
    items,
  });
};
