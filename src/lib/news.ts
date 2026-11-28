import { getCollection } from 'astro:content';

export async function getPublishedNews() {
  const articles = await getCollection('news', ({ data }) => !data.draft);
  return articles.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
