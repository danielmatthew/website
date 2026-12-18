import rss from "@astrojs/rss";
import { getPublishedPosts } from "../lib/collections";
import { feedContentHtml } from "../lib/feeds";
import { feedId } from "../lib/permalinks";

export async function GET(context) {
  const publishedPosts = await getPublishedPosts();
  const siteUrl = (
    context.site?.toString() || "https://danmatthew.co.uk"
  ).replace(/\/$/, "");

  const items = publishedPosts.map((post) => ({
    title: post.data.title,
    pubDate: post.data.publishedDate,
    link: `/notes/${post.id}/`,
    description: post.data.description || "",
    categories: [post.data.category, ...post.data.tags],
    content: feedContentHtml(siteUrl, post),
    // Replaces the default guid (the link) so IDs survive URL changes
    customData: `<guid isPermaLink="true">${feedId(siteUrl, post)}</guid>`,
  }));

  return rss({
    title: "Dan Matthew",
    description:
      "Notes and thoughts from Dan Matthew, an accessibility and design systems consultant",
    site: context.site || "https://danmatthew.co.uk",
    items,
  });
}
