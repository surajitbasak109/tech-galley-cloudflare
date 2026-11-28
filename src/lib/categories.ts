export const CATEGORIES = ['ai', 'web', 'cloud', 'devtools', 'security'] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
  ai: 'AI',
  web: 'Web',
  cloud: 'Cloud',
  devtools: 'Dev tools',
  security: 'Security',
};
