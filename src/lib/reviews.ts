import { getCollection, type CollectionEntry } from "astro:content";

export async function getPublishedReviews() {
  const reviews = await getCollection("reviews", ({ data }) => !data.draft);
  return reviews.sort(
    (a, b) =>
      b.data.date.localeCompare(a.data.date) ||
      a.data.title.localeCompare(b.data.title),
  );
}

export function formatReviewCategory(category: CollectionEntry<"reviews">["data"]["category"]) {
  if (category === "e-commerce") return "E-commerce";

  return category
    .split("-")
    .map((word) => /^(ai|crm|erp|hr)$/.test(word) ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
