import { PostType } from "./types";
import { ueberPraesenz } from "./ueber-praesenz";
import { ueberLiebe } from "./ueber-liebe";

export type { PostType };

// One file per post. To publish a new post, create a file next to this one
// and add it here. Newest posts are shown first, regardless of their order.
const posts: PostType[] = [ueberPraesenz, ueberLiebe];

export const sortedPosts = [...posts].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export const getPost = (slug: string) =>
  posts.find((post) => post.slug === slug);

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
