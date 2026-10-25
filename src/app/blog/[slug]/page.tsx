import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, sortedPosts } from "@/assets/posts";
import Post from "@/components/Blog/Post";

type props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return sortedPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      images: post.image ? [{ url: post.image.src }] : undefined,
    },
  };
}

export default async function PostPage({ params }: props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return <Post post={post} />;
}
