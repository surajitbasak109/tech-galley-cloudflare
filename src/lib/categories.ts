export const CATEGORIES = [
  "ai",
  "apps",
  "computing",
  "mobile",
  "social-media",
  "evs-transportation",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
  ai: "AI",
  apps: "Apps",
  computing: "Computing",
  mobile: "Mobile",
  "social-media": "Social Media",
  "evs-transportation": "EVs & Transportation",
};
