import type { Metadata } from "next";
import PostList from "@/components/Blog/PostList";

export const metadata: Metadata = {
  title: "on paper",
  description:
    "Gedanken, Übungen und Impulse rund um Yoga, Coaching und ätherische Öle.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  return <PostList />;
}
